/**
 * 游戏状态管理 Composable
 * 使用 Vue 3 Composition API 管理游戏状态和持久化
 */

import { ref, watch } from 'vue';
import { saveGameState, loadGameState, clearGameState } from '../utils/storage.js';

/**
 * 游戏阶段枚举
 */
export const GamePhase = {
  CHARACTER_CREATION: 'character-creation',
  PLAYING: 'playing'
};

/**
 * 消息角色枚举
 */
export const MessageRole = {
  USER: 'user',
  ASSISTANT: 'assistant',
  SYSTEM: 'system'
};

/**
 * 游戏状态管理
 */
export function useGameState() {
  // 角色数据
  const character = ref(null);
  
  // 游戏阶段
  const phase = ref(GamePhase.CHARACTER_CREATION);
  
  // 对话消息列表
  const messages = ref([]);
  
  // 加载状态
  const isLoading = ref(false);
  
  // 错误信息
  const error = ref(null);

  /**
   * 设置角色数据
   * @param {Object} characterData - 角色数据对象
   */
  function setCharacter(characterData) {
    character.value = characterData;
    saveState();
  }

  /**
   * 设置游戏阶段
   * @param {string} newPhase - 新的游戏阶段
   */
  function setPhase(newPhase) {
    phase.value = newPhase;
    saveState();
  }

  /**
   * 添加消息到对话列表
   * @param {string} role - 消息角色 (user/assistant/system)
   * @param {string} content - 消息内容
   */
  function addMessage(role, content) {
    const message = {
      role,
      content,
      timestamp: Date.now()
    };
    messages.value.push(message);
    saveState();
  }

  /**
   * 设置加载状态
   * @param {boolean} loading - 是否正在加载
   */
  function setLoading(loading) {
    isLoading.value = loading;
  }

  /**
   * 设置错误信息
   * @param {string|null} errorMessage - 错误消息
   */
  function setError(errorMessage) {
    error.value = errorMessage;
  }

  /**
   * 清除错误信息
   */
  function clearError() {
    error.value = null;
  }

  /**
   * 保存当前状态到本地存储
   */
  function saveState() {
    const state = {
      character: character.value,
      phase: phase.value,
      messages: messages.value
    };
    saveGameState(state);
  }

  /**
   * 从本地存储恢复状态
   * @returns {boolean} 是否成功恢复状态
   */
  function restoreState() {
    const savedState = loadGameState();
    
    if (savedState) {
      character.value = savedState.character || null;
      phase.value = savedState.phase || GamePhase.CHARACTER_CREATION;
      messages.value = savedState.messages || [];
      return true;
    }
    
    return false;
  }

  /**
   * 重置游戏状态
   * 清除所有数据并返回到角色创建阶段
   */
  function resetGame() {
    character.value = null;
    phase.value = GamePhase.CHARACTER_CREATION;
    messages.value = [];
    isLoading.value = false;
    error.value = null;
    clearGameState();
  }

  /**
   * 获取格式化的消息历史（用于API调用）
   * @returns {Array} 格式化的消息数组
   */
  function getFormattedMessages() {
    return messages.value.map(msg => ({
      role: msg.role,
      content: msg.content
    }));
  }

  return {
    // 状态
    character,
    phase,
    messages,
    isLoading,
    error,
    
    // 方法
    setCharacter,
    setPhase,
    addMessage,
    setLoading,
    setError,
    clearError,
    saveState,
    restoreState,
    resetGame,
    getFormattedMessages,
    
    // 枚举
    GamePhase,
    MessageRole
  };
}
