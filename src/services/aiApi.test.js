/**
 * AI API服务测试
 * 测试API服务的错误处理逻辑
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';

// Mock axios模块
vi.mock('axios', () => {
  return {
    default: {
      create: vi.fn()
    }
  };
});

describe('AI API服务错误处理', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
  });
  
  describe('网络错误场景', () => {
    it('应该在网络错误时返回友好的错误消息', async () => {
      // Mock网络错误
      const networkError = new Error('Network Error');
      const mockPost = vi.fn().mockRejectedValue(networkError);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const messages = [{ role: 'user', content: '测试' }];
      
      try {
        await service.sendMessage(messages);
        expect.fail('应该抛出错误');
      } catch (error) {
        expect(error.message).toBe('网络连接失败，请检查网络后重试');
        expect(error.isRetryable).toBe(true);
        // 验证重试了3次（初始请求 + 3次重试 = 4次调用）
        expect(mockPost).toHaveBeenCalledTimes(4);
      }
    }, 10000); // 增加超时时间以允许重试完成
  });
  
  describe('API错误响应处理', () => {
    it('应该处理401未授权错误', async () => {
      const mockError = {
        response: {
          status: 401,
          data: { error: { message: 'Unauthorized' } }
        }
      };
      
      const mockPost = vi.fn().mockRejectedValue(mockError);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const messages = [{ role: 'user', content: '测试' }];
      
      try {
        await service.sendMessage(messages);
        expect.fail('应该抛出错误');
      } catch (error) {
        expect(error.message).toBe('API密钥无效或已过期');
        expect(error.isRetryable).toBe(false);
      }
    });
    
    it('应该处理429限流错误', async () => {
      const mockError = {
        response: {
          status: 429,
          data: { error: { message: 'Too Many Requests' } }
        }
      };
      
      const mockPost = vi.fn().mockRejectedValue(mockError);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const messages = [{ role: 'user', content: '测试' }];
      
      try {
        await service.sendMessage(messages);
        expect.fail('应该抛出错误');
      } catch (error) {
        expect(error.message).toBe('请求过于频繁，请稍后再试');
        expect(error.isRetryable).toBe(true);
        // 验证重试了3次
        expect(mockPost).toHaveBeenCalledTimes(4);
      }
    }, 10000);
    
    it('应该处理500服务器错误', async () => {
      const mockError = {
        response: {
          status: 500,
          data: { error: { message: 'Internal Server Error' } }
        }
      };
      
      const mockPost = vi.fn().mockRejectedValue(mockError);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const messages = [{ role: 'user', content: '测试' }];
      
      try {
        await service.sendMessage(messages);
        expect.fail('应该抛出错误');
      } catch (error) {
        expect(error.message).toBe('服务器错误，请稍后重试');
        expect(error.isRetryable).toBe(true);
        // 验证重试了3次
        expect(mockPost).toHaveBeenCalledTimes(4);
      }
    }, 10000);
  });
  
  describe('超时处理', () => {
    it('应该在请求超时时返回网络错误', async () => {
      const timeoutError = new Error('timeout of 30000ms exceeded');
      timeoutError.code = 'ECONNABORTED';
      
      const mockPost = vi.fn().mockRejectedValue(timeoutError);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const messages = [{ role: 'user', content: '测试' }];
      
      try {
        await service.sendMessage(messages);
        expect.fail('应该抛出错误');
      } catch (error) {
        expect(error.message).toBe('网络连接失败，请检查网络后重试');
        expect(error.isRetryable).toBe(true);
        // 验证重试了3次
        expect(mockPost).toHaveBeenCalledTimes(4);
      }
    }, 10000);
  });
  
  describe('成功场景', () => {
    it('应该成功返回AI响应内容', async () => {
      const mockResponse = {
        data: {
          choices: [
            {
              message: {
                content: '这是AI的响应'
              }
            }
          ]
        }
      };
      
      const mockPost = vi.fn().mockResolvedValue(mockResponse);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const messages = [{ role: 'user', content: '测试' }];
      const result = await service.sendMessage(messages);
      
      expect(result).toBe('这是AI的响应');
      expect(mockPost).toHaveBeenCalledWith('/chat/completions', expect.objectContaining({
        messages: messages
      }));
    });
    
    it('应该成功初始化游戏', async () => {
      const mockResponse = {
        data: {
          choices: [
            {
              message: {
                content: '欢迎来到冒险世界！'
              }
            }
          ]
        }
      };
      
      const mockPost = vi.fn().mockResolvedValue(mockResponse);
      axios.create.mockReturnValue({ post: mockPost });
      
      const module = await import('./aiApi.js?t=' + Date.now());
      const service = module.default;
      
      const promptTemplate = '你是一位冒险游戏主持人...';
      const result = await service.initializeGame(promptTemplate);
      
      expect(result).toBe('欢迎来到冒险世界！');
      expect(mockPost).toHaveBeenCalledWith('/chat/completions', expect.objectContaining({
        messages: expect.arrayContaining([
          expect.objectContaining({ role: 'system', content: promptTemplate }),
          expect.objectContaining({ role: 'user', content: '开始冒险' })
        ])
      }));
    });
  });
});
