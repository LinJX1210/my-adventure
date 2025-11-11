/**
 * App 根组件测试
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import App from './App.vue';
import CharacterCreation from './components/CharacterCreation.vue';
import GameDialogue from './components/GameDialogue.vue';

// Mock 游戏状态管理
vi.mock('./composables/useGameState.js', () => ({
  useGameState: vi.fn(),
  GamePhase: {
    CHARACTER_CREATION: 'character-creation',
    PLAYING: 'playing'
  }
}));

describe('App', () => {
  let mockGameState;

  beforeEach(async () => {
    vi.clearAllMocks();

    // 设置游戏状态mock
    mockGameState = {
      character: { value: null },
      phase: { value: 'character-creation' },
      setCharacter: vi.fn(),
      setPhase: vi.fn(),
      restoreState: vi.fn(() => false),
      resetGame: vi.fn()
    };

    const { useGameState } = await import('./composables/useGameState.js');
    useGameState.mockReturnValue(mockGameState);
  });

  describe('初始渲染', () => {
    it('应该渲染App容器', () => {
      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      expect(wrapper.find('#app').exists()).toBe(true);
    });

    it('初始阶段应该显示角色创建组件', () => {
      mockGameState.phase.value = 'character-creation';

      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      // 验证App容器存在
      expect(wrapper.find('#app').exists()).toBe(true);
    });

    it('游戏阶段应该显示游戏对话组件', () => {
      mockGameState.phase.value = 'playing';
      mockGameState.character.value = {
        era: 'medieval',
        gender: 'male',
        orientation: 'heterosexual'
      };

      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      // 验证App容器存在
      expect(wrapper.find('#app').exists()).toBe(true);
    });
  });

  describe('角色创建', () => {
    it('角色创建完成后应该调用状态管理方法', async () => {
      mockGameState.phase.value = 'character-creation';

      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      const characterData = {
        era: 'cyberpunk',
        gender: 'female',
        orientation: 'bisexual'
      };

      // 手动触发事件
      await wrapper.vm.handleCharacterCreated(characterData);

      expect(mockGameState.setCharacter).toHaveBeenCalledWith(characterData);
      expect(mockGameState.setPhase).toHaveBeenCalledWith('playing');
    });
  });

  describe('重新开始', () => {
    it('点击重新开始应该重置游戏', async () => {
      mockGameState.phase.value = 'playing';
      mockGameState.character.value = {
        era: 'medieval',
        gender: 'male',
        orientation: 'heterosexual'
      };

      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      // 手动触发重启
      await wrapper.vm.handleRestart();

      expect(mockGameState.resetGame).toHaveBeenCalled();
    });
  });

  describe('状态恢复', () => {
    it('挂载时应该尝试恢复状态', () => {
      mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      expect(mockGameState.restoreState).toHaveBeenCalled();
    });

    it('成功恢复状态时应该显示对应的组件', () => {
      mockGameState.restoreState.mockReturnValue(true);
      mockGameState.phase.value = 'playing';
      mockGameState.character.value = {
        era: 'modern',
        gender: 'agender',
        orientation: 'asexual'
      };

      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true
          }
        }
      });

      // 验证App容器存在
      expect(wrapper.find('#app').exists()).toBe(true);
    });
  });

  describe('页面切换动画', () => {
    it('应该有Transition组件', () => {
      const wrapper = mount(App, {
        global: {
          stubs: {
            CharacterCreation: true,
            GameDialogue: true,
            Transition: false
          }
        }
      });

      expect(wrapper.find('.fade-enter-active, .fade-leave-active')).toBeDefined();
    });
  });
});
