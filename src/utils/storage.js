/**
 * 本地存储工具
 * 用于保存和读取游戏状态到 localStorage
 */

const STORAGE_KEY = 'my-adventure-game-state';

/**
 * 保存游戏状态到 localStorage
 * @param {Object} gameState - 游戏状态对象
 * @param {Object} gameState.character - 角色信息
 * @param {string} gameState.phase - 游戏阶段
 * @param {Array} gameState.messages - 对话历史
 * @returns {boolean} 保存是否成功
 */
export function saveGameState(gameState) {
  try {
    const stateToSave = {
      character: gameState.character,
      phase: gameState.phase,
      messages: gameState.messages,
      savedAt: Date.now()
    };
    
    const serialized = JSON.stringify(stateToSave);
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch (error) {
    console.error('保存游戏状态失败:', error);
    return false;
  }
}

/**
 * 从 localStorage 读取游戏状态
 * @returns {Object|null} 游戏状态对象，如果不存在或解析失败则返回 null
 */
export function loadGameState() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    
    if (!serialized) {
      return null;
    }
    
    const state = JSON.parse(serialized);
    
    // 验证状态结构
    if (!state || typeof state !== 'object') {
      return null;
    }
    
    return {
      character: state.character || null,
      phase: state.phase || 'character-creation',
      messages: Array.isArray(state.messages) ? state.messages : [],
      savedAt: state.savedAt || null
    };
  } catch (error) {
    console.error('读取游戏状态失败:', error);
    return null;
  }
}

/**
 * 清除 localStorage 中的游戏状态
 * @returns {boolean} 清除是否成功
 */
export function clearGameState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('清除游戏状态失败:', error);
    return false;
  }
}

/**
 * 检查是否存在保存的游戏状态
 * @returns {boolean} 是否存在保存的状态
 */
export function hasGameState() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch (error) {
    console.error('检查游戏状态失败:', error);
    return false;
  }
}
