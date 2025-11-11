/**
 * 游戏状态管理测试
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useGameState, GamePhase, MessageRole } from './useGameState.js';
import * as storage from '../utils/storage.js';

// Mock storage模块
vi.mock('../utils/storage.js', () => ({
  saveGameState: vi.fn(),
  loadGameState: vi.fn(),
  clearGameState: vi.fn()
}));

describe('useGameState', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('应该初始化默认状态', () => {
    const { character, phase, messages, isLoading, error } = useGameState();
    
    expect(character.value).toBeNull();
    expect(phase.value).toBe(GamePhase.CHARACTER_CREATION);
    expect(messages.value).toEqual([]);
    expect(isLoading.value).toBe(false);
    expect(error.value).toBeNull();
  });

  it('应该能够设置角色数据', () => {
    const { character, setCharacter } = useGameState();
    
    const characterData = {
      era: 'medieval',
      gender: 'male',
      orientation: 'heterosexual'
    };
    
    setCharacter(characterData);
    
    expect(character.value).toEqual(characterData);
    expect(storage.saveGameState).toHaveBeenCalled();
  });

  it('应该能够设置游戏阶段', () => {
    const { phase, setPhase } = useGameState();
    
    setPhase(GamePhase.PLAYING);
    
    expect(phase.value).toBe(GamePhase.PLAYING);
    expect(storage.saveGameState).toHaveBeenCalled();
  });

  it('应该能够添加消息', () => {
    const { messages, addMessage } = useGameState();
    
    addMessage(MessageRole.USER, '你好');
    
    expect(messages.value).toHaveLength(1);
    expect(messages.value[0].role).toBe(MessageRole.USER);
    expect(messages.value[0].content).toBe('你好');
    expect(messages.value[0].timestamp).toBeDefined();
    expect(storage.saveGameState).toHaveBeenCalled();
  });

  it('应该能够设置加载状态', () => {
    const { isLoading, setLoading } = useGameState();
    
    setLoading(true);
    expect(isLoading.value).toBe(true);
    
    setLoading(false);
    expect(isLoading.value).toBe(false);
  });

  it('应该能够设置和清除错误', () => {
    const { error, setError, clearError } = useGameState();
    
    setError('测试错误');
    expect(error.value).toBe('测试错误');
    
    clearError();
    expect(error.value).toBeNull();
  });

  it('应该能够恢复保存的状态', () => {
    const savedState = {
      character: { era: 'cyberpunk', gender: 'female', orientation: 'bisexual' },
      phase: GamePhase.PLAYING,
      messages: [
        { role: MessageRole.ASSISTANT, content: '欢迎', timestamp: 123456 }
      ]
    };
    
    storage.loadGameState.mockReturnValue(savedState);
    
    const { character, phase, messages, restoreState } = useGameState();
    
    const restored = restoreState();
    
    expect(restored).toBe(true);
    expect(character.value).toEqual(savedState.character);
    expect(phase.value).toBe(savedState.phase);
    expect(messages.value).toEqual(savedState.messages);
  });

  it('应该在没有保存状态时返回false', () => {
    storage.loadGameState.mockReturnValue(null);
    
    const { restoreState } = useGameState();
    
    const restored = restoreState();
    
    expect(restored).toBe(false);
  });

  it('应该能够重置游戏', () => {
    const { character, phase, messages, setCharacter, setPhase, addMessage, resetGame } = useGameState();
    
    // 设置一些状态
    setCharacter({ era: 'modern', gender: 'male', orientation: 'heterosexual' });
    setPhase(GamePhase.PLAYING);
    addMessage(MessageRole.USER, '测试消息');
    
    // 重置
    resetGame();
    
    expect(character.value).toBeNull();
    expect(phase.value).toBe(GamePhase.CHARACTER_CREATION);
    expect(messages.value).toEqual([]);
    expect(storage.clearGameState).toHaveBeenCalled();
  });

  it('应该能够获取格式化的消息', () => {
    const { addMessage, getFormattedMessages } = useGameState();
    
    addMessage(MessageRole.USER, '消息1');
    addMessage(MessageRole.ASSISTANT, '消息2');
    
    const formatted = getFormattedMessages();
    
    expect(formatted).toHaveLength(2);
    expect(formatted[0]).toEqual({ role: MessageRole.USER, content: '消息1' });
    expect(formatted[1]).toEqual({ role: MessageRole.ASSISTANT, content: '消息2' });
    // 确保timestamp被移除
    expect(formatted[0].timestamp).toBeUndefined();
  });
});
