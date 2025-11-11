/**
 * AI API服务层
 * 负责与外部AI API通信，处理游戏对话和初始化
 */

import axios from 'axios';

// API配置
// 优先使用便携版配置文件，其次使用环境变量
const getConfig = () => {
  // 检查是否有便携版配置
  if (typeof window !== 'undefined' && window.GAME_CONFIG) {
    return {
      baseURL: window.GAME_CONFIG.apiBaseUrl,
      apiKey: window.GAME_CONFIG.apiKey,
      timeout: 30000,
      maxRetries: 3,
      retryDelay: 1000
    };
  }
  
  // 使用环境变量配置
  return {
    baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.moonshot.cn/v1',
    apiKey: import.meta.env.VITE_API_KEY || 'sk-rIHx40eOxXCRapAP2I9SwwmLyEtudJUKprURoFWjKCEBLRBq',
    timeout: 30000,
    maxRetries: 3,
    retryDelay: 1000
  };
};

const API_CONFIG = getConfig();

/**
 * 创建axios实例
 */
const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_CONFIG.apiKey}`
  }
});

/**
 * 延迟函数（用于重试逻辑）
 * @param {number} ms - 延迟毫秒数
 * @returns {Promise}
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 判断错误是否可重试
 * @param {Error} error - 错误对象
 * @returns {boolean}
 */
function isRetryableError(error) {
  if (!error.response) {
    // 网络错误，可重试
    return true;
  }
  
  const status = error.response.status;
  // 5xx服务器错误和429限流错误可重试
  return status >= 500 || status === 429;
}

/**
 * 格式化错误消息
 * @param {Error} error - 错误对象
 * @returns {string} 友好的错误消息
 */
function formatErrorMessage(error) {
  if (!error.response) {
    return '网络连接失败，请检查网络后重试';
  }
  
  const status = error.response.status;
  
  switch (status) {
    case 401:
    case 403:
      return 'API密钥无效或已过期';
    case 429:
      return '请求过于频繁，请稍后再试';
    case 500:
    case 502:
    case 503:
      return '服务器错误，请稍后重试';
    default:
      return error.response.data?.error?.message || '请求失败，请重试';
  }
}

/**
 * AI服务类
 */
class AIService {
  /**
   * 发送消息到AI API（带重试逻辑）
   * @param {Array} messages - 消息历史数组
   * @param {number} retryCount - 当前重试次数
   * @returns {Promise<string>} AI响应内容
   */
  async sendMessage(messages, retryCount = 0) {
    try {
      console.log('API配置:', {
        baseURL: API_CONFIG.baseURL,
        apiKey: API_CONFIG.apiKey.substring(0, 10) + '...',
        model: 'moonshot-v1-8k'
      });
      
      const response = await apiClient.post('/chat/completions', {
        model: 'moonshot-v1-8k',
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000
      });
      
      // 提取AI响应内容
      const content = response.data?.choices?.[0]?.message?.content;
      
      if (!content) {
        throw new Error('API响应格式错误：未找到内容');
      }
      
      return content;
    } catch (error) {
      console.error('API调用错误:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message
      });
      
      // 判断是否可以重试
      if (retryCount < API_CONFIG.maxRetries && isRetryableError(error)) {
        console.log(`重试 ${retryCount + 1}/${API_CONFIG.maxRetries}...`);
        // 等待后重试
        await delay(API_CONFIG.retryDelay * (retryCount + 1));
        return this.sendMessage(messages, retryCount + 1);
      }
      
      // 抛出格式化的错误
      const errorMessage = formatErrorMessage(error);
      const formattedError = new Error(errorMessage);
      formattedError.originalError = error;
      formattedError.isRetryable = isRetryableError(error);
      throw formattedError;
    }
  }
  
  /**
   * 初始化游戏，发送系统提示词并获取开场剧情
   * @param {string} promptTemplate - 提示词模板
   * @returns {Promise<string>} 开场剧情内容
   */
  async initializeGame(promptTemplate) {
    if (!promptTemplate || typeof promptTemplate !== 'string') {
      throw new Error('提示词模板不能为空');
    }
    
    // 构建初始消息数组
    const messages = [
      {
        role: 'system',
        content: promptTemplate
      },
      {
        role: 'user',
        content: '开始冒险'
      }
    ];
    
    return this.sendMessage(messages);
  }
}

// 导出单例实例
export default new AIService();
