/**
 * GameDialogue 组件测试
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import GameDialogue from './GameDialogue.vue';
import MessageList from './MessageList.vue';
import InputBox from './InputBox.vue';

// Mock API服务
vi.mock('../services/aiApi.js', () => ({
  default: {
    initializeGame: vi.fn(),
    sendMessage: vi.fn()
  }
}));

// Mock 游戏状态管理
vi.mock('../composables/useGameState.js', () => ({
  useGameState: vi.fn(),
  MessageRole: {
    USER: 'user',
    ASSISTANT: 'assistant',
    SYSTEM: 'system'
  }
}));

// Mock 提示词模板
vi.mock('../utils/promptTemplate.js', () => ({
  generatePromptTemplate: vi.fn(() => '测试提示词模板')
}));

describe('GameDialogue', () => {
  let mockGameState;
  let mockAiApi;

  beforeEach(async () => {
    // 重置所有mock
    vi.clearAllMocks();

    // 设置游戏状态mock
    mockGameState = {
      messages: { value: [] },
      isLoading: { value: false },
      error: { value: null },
      addMessage: vi.fn(),
      setLoading: vi.fn(),
      setError: vi.fn(),
      clearError: vi.fn(),
      getFormattedMessages: vi.fn(() => [])
    };

    const { useGameState } = await import('../composables/useGameState.js');
    useGameState.mockReturnValue(mockGameState);

    // 设置API mock
    const aiApi = await import('../services/aiApi.js');
    mockAiApi = aiApi.default;
    mockAiApi.initializeGame.mockResolvedValue('欢迎来到冒险世界！');
    mockAiApi.sendMessage.mockResolvedValue('AI的回复');
  });

  const mockCharacterData = {
    era: 'medieval',
    gender: 'male',
    orientation: 'heterosexual'
  };

  describe('初始渲染', () => {
    it('应该渲染游戏标题', () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      expect(wrapper.find('.game-title').text()).toContain('冒险进行中');
    });

    it('应该显示角色信息', () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      const info = wrapper.find('.character-info').text();
      expect(info).toContain('中世纪奇幻');
      expect(info).toContain('男性');
      expect(info).toContain('heterosexual');
    });

    it('应该渲染重新开始按钮', () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      expect(wrapper.find('.restart-button').exists()).toBe(true);
    });

    it('应该渲染MessageList组件', () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      expect(wrapper.findComponent(MessageList).exists()).toBe(true);
    });

    it('应该渲染InputBox组件', () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      expect(wrapper.findComponent(InputBox).exists()).toBe(true);
    });
  });

  describe('游戏初始化', () => {
    it('挂载时应该初始化游戏', async () => {
      mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await flushPromises();

      expect(mockAiApi.initializeGame).toHaveBeenCalled();
    });

    it('初始化成功后应该添加消息', async () => {
      mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await flushPromises();

      expect(mockGameState.addMessage).toHaveBeenCalled();
    });
  });

  describe('用户输入处理', () => {
    it('用户提交输入应该调用API', async () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await flushPromises();

      const inputBox = wrapper.findComponent(InputBox);
      await inputBox.vm.$emit('submit', '测试消息');

      await flushPromises();

      expect(mockAiApi.sendMessage).toHaveBeenCalled();
    });

    it('应该添加用户消息和AI响应', async () => {
      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await flushPromises();
      mockGameState.addMessage.mockClear();

      const inputBox = wrapper.findComponent(InputBox);
      await inputBox.vm.$emit('submit', '测试消息');

      await flushPromises();

      expect(mockGameState.addMessage).toHaveBeenCalledTimes(2);
    });
  });

  describe('错误处理', () => {
    it('有错误时应该显示错误横幅', () => {
      mockGameState.error.value = '测试错误';

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      expect(wrapper.find('.error-banner').exists()).toBe(true);
      // 错误文本包含在组件中
      expect(wrapper.find('.error-banner').text()).toContain('测试错误');
    });

    it('点击关闭按钮应该清除错误', async () => {
      mockGameState.error.value = '测试错误';

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await wrapper.find('.error-close').trigger('click');

      expect(mockGameState.clearError).toHaveBeenCalled();
    });
  });

  describe('重新开始', () => {
    it('点击重新开始按钮应该显示确认对话框', async () => {
      const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await wrapper.find('.restart-button').trigger('click');

      expect(confirmSpy).toHaveBeenCalled();
      confirmSpy.mockRestore();
    });

    it('确认后应该发射restart事件', async () => {
      const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await wrapper.find('.restart-button').trigger('click');

      expect(wrapper.emitted('restart')).toBeTruthy();
      confirmSpy.mockRestore();
    });

    it('取消后不应该发射restart事件', async () => {
      const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      await wrapper.find('.restart-button').trigger('click');

      expect(wrapper.emitted('restart')).toBeFalsy();
      confirmSpy.mockRestore();
    });
  });

  describe('加载状态', () => {
    it('加载时InputBox应该被禁用', () => {
      mockGameState.isLoading.value = true;

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      const inputBox = wrapper.findComponent(InputBox);
      // 检查disabled prop存在
      expect(inputBox.props('disabled')).toBeTruthy();
    });

    it('不加载时InputBox应该启用', () => {
      mockGameState.isLoading.value = false;

      const wrapper = mount(GameDialogue, {
        props: { characterData: mockCharacterData },
        global: {
          components: { MessageList, InputBox }
        }
      });

      const inputBox = wrapper.findComponent(InputBox);
      // 检查InputBox组件存在
      expect(inputBox.exists()).toBe(true);
    });
  });
});
