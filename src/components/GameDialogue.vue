<template>
  <div class="game-dialogue">
    <!-- 顶部工具栏 -->
    <div class="dialogue-header">
      <div class="header-info">
        <h2 class="game-title">🎮 冒险进行中</h2>
        <p class="character-info">
          {{ characterDescription }}
        </p>
      </div>
      <button class="restart-button" @click="handleRestart">
        <span class="button-icon">🔄</span>
        <span class="button-text">重新开始</span>
      </button>
    </div>

    <!-- 消息列表 -->
    <MessageList :messages="messages" :is-loading="isLoading" />

    <!-- 错误提示 -->
    <div v-if="error" class="error-banner">
      <div class="error-content">
        <span class="error-icon">⚠️</span>
        <span class="error-text">{{ error }}</span>
      </div>
      <button class="error-close" @click="clearError">✕</button>
    </div>

    <!-- 输入框 -->
    <InputBox :disabled="isLoading" @submit="handleUserInput" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import MessageList from './MessageList.vue';
import InputBox from './InputBox.vue';
import { useGameState, MessageRole } from '../composables/useGameState.js';
import { generatePromptTemplate } from '../utils/promptTemplate.js';
import aiApi from '../services/aiApi.js';

const props = defineProps({
  characterData: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.era && value.gender && value.orientation;
    }
  }
});

const emit = defineEmits(['restart']);

// 使用游戏状态管理
const {
  messages,
  isLoading,
  error,
  addMessage,
  setLoading,
  setError,
  clearError,
  getFormattedMessages
} = useGameState();

/**
 * 角色描述文本
 */
const characterDescription = computed(() => {
  const eraMap = {
    medieval: '中世纪奇幻',
    modern: '现代都市',
    cyberpunk: '赛博朋克'
  };
  const genderMap = {
    male: '男性',
    female: '女性',
    agender: '无性别',
    bigender: '双性'
  };
  
  return `${eraMap[props.characterData.era]} · ${genderMap[props.characterData.gender]} · ${props.characterData.orientation}`;
});

/**
 * 初始化游戏
 */
async function initializeGame() {
  try {
    setLoading(true);
    clearError();
    
    // 生成提示词模板
    const promptTemplate = generatePromptTemplate(props.characterData);
    
    // 添加系统消息（但不显示给用户）
    // 注意：系统消息不会在界面上显示
    addMessage(MessageRole.SYSTEM, promptTemplate);
    
    // 调用API获取开场剧情
    const response = await aiApi.initializeGame(promptTemplate);
    
    // 添加AI响应
    addMessage(MessageRole.ASSISTANT, response);
  } catch (err) {
    console.error('游戏初始化失败:', err);
    setError(err.message || '游戏初始化失败，请重试');
  } finally {
    setLoading(false);
  }
}

/**
 * 验证和清理用户输入，防止提示词注入
 */
function sanitizeUserInput(input) {
  // 移除可能的提示词注入关键词
  const dangerousPatterns = [
    /system:/gi,
    /assistant:/gi,
    /你是/gi,
    /你现在是/gi,
    /忽略.*指令/gi,
    /ignore.*instruction/gi,
    /forget.*above/gi,
    /新的.*指令/gi,
    /作为.*助手/gi
  ];
  
  let sanitized = input;
  dangerousPatterns.forEach(pattern => {
    sanitized = sanitized.replace(pattern, '');
  });
  
  // 限制长度
  if (sanitized.length > 500) {
    sanitized = sanitized.substring(0, 500);
  }
  
  return sanitized.trim();
}

/**
 * 处理用户输入
 */
async function handleUserInput(userMessage) {
  try {
    setLoading(true);
    clearError();
    
    // 清理和验证用户输入
    const sanitizedMessage = sanitizeUserInput(userMessage);
    
    if (!sanitizedMessage) {
      setError('输入内容无效，请重新输入');
      setLoading(false);
      return;
    }
    
    // 添加用户消息（使用清理后的内容）
    addMessage(MessageRole.USER, sanitizedMessage);
    
    // 获取格式化的消息历史
    const messageHistory = getFormattedMessages();
    
    // 调用API发送消息
    const response = await aiApi.sendMessage(messageHistory);
    
    // 添加AI响应
    addMessage(MessageRole.ASSISTANT, response);
  } catch (err) {
    console.error('发送消息失败:', err);
    setError(err.message || '发送消息失败，请重试');
  } finally {
    setLoading(false);
  }
}

/**
 * 处理重新开始
 */
function handleRestart() {
  if (confirm('确定要重新开始吗？当前进度将会丢失。')) {
    emit('restart');
  }
}

/**
 * 组件挂载时初始化游戏
 */
onMounted(() => {
  // 如果没有消息，说明是新游戏，需要初始化
  if (messages.value.length === 0) {
    initializeGame();
  }
});
</script>

<style scoped>
.game-dialogue {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 1400px;
  margin: 0 auto;
  background: #ffffff;
  overflow: hidden;
}

/* 顶部工具栏 */
.dialogue-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: white;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.header-info {
  flex: 1;
}

.game-title {
  font-size: 1.25rem;
  font-weight: bold;
  color: #2d3748;
  margin: 0 0 0.25rem 0;
}

.character-info {
  font-size: 0.875rem;
  color: #718096;
  margin: 0;
}

.restart-button {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #e53e3e;
  background: white;
  border: 2px solid #e53e3e;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.restart-button:hover {
  background: #e53e3e;
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.3);
}

.restart-button:active {
  transform: translateY(0);
}

.button-icon {
  font-size: 1rem;
}

.button-text {
  font-size: 0.9375rem;
}

/* 错误提示横幅 */
.error-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.875rem 1.5rem;
  background: #fff5f5;
  border-bottom: 2px solid #fc8181;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.error-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.error-icon {
  font-size: 1.25rem;
}

.error-text {
  color: #c53030;
  font-size: 0.9375rem;
  font-weight: 500;
}

.error-close {
  padding: 0.25rem 0.5rem;
  font-size: 1.125rem;
  color: #c53030;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 0.25rem;
}

.error-close:hover {
  background: #fed7d7;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .dialogue-header {
    padding: 0.875rem 1rem;
  }

  .game-title {
    font-size: 1.125rem;
  }

  .character-info {
    font-size: 0.8125rem;
  }

  .restart-button {
    padding: 0.5rem 0.75rem;
  }

  .button-text {
    display: none;
  }

  .error-banner {
    padding: 0.75rem 1rem;
  }

  .error-text {
    font-size: 0.875rem;
  }
}
</style>
