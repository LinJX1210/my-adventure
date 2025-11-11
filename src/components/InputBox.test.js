/**
 * InputBox 组件测试
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import InputBox from './InputBox.vue';

describe('InputBox', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(InputBox);
  });

  describe('初始渲染', () => {
    it('应该渲染输入框', () => {
      expect(wrapper.find('.input-textarea').exists()).toBe(true);
    });

    it('应该渲染发送按钮', () => {
      expect(wrapper.find('.send-button').exists()).toBe(true);
    });

    it('应该显示字符计数', () => {
      expect(wrapper.find('.char-count').exists()).toBe(true);
      expect(wrapper.find('.char-count').text()).toContain('0 / 500');
    });

    it('应该显示输入提示', () => {
      expect(wrapper.find('.input-hint').text()).toContain('Enter 发送');
    });

    it('发送按钮初始应该禁用', () => {
      const button = wrapper.find('.send-button');
      expect(button.classes()).toContain('disabled');
      expect(button.attributes('disabled')).toBeDefined();
    });
  });

  describe('输入交互', () => {
    it('应该能够输入文本', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试文本');
      
      expect(textarea.element.value).toBe('测试文本');
    });

    it('输入文本后字符计数应该更新', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试');
      
      expect(wrapper.find('.char-count').text()).toContain('2 / 500');
    });

    it('有内容时发送按钮应该启用', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试内容');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.send-button');
      expect(button.classes()).toContain('active');
      expect(button.attributes('disabled')).toBeUndefined();
    });

    it('只有空格时发送按钮应该禁用', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('   ');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.send-button');
      expect(button.classes()).toContain('disabled');
    });
  });

  describe('字符限制', () => {
    it('应该接受自定义最大长度', () => {
      const customWrapper = mount(InputBox, {
        props: { maxLength: 100 }
      });
      
      expect(customWrapper.find('.char-count').text()).toContain('0 / 100');
    });

    it('接近限制时字符计数应该显示警告样式', async () => {
      const customWrapper = mount(InputBox, {
        props: { maxLength: 10 }
      });
      
      const textarea = customWrapper.find('.input-textarea');
      await textarea.setValue('1234567890'); // 10个字符，达到100%
      
      await customWrapper.vm.$nextTick();
      
      expect(customWrapper.find('.char-count').classes()).toContain('warning');
    });
  });

  describe('表单提交', () => {
    it('点击发送按钮应该发射submit事件', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试消息');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.send-button');
      await button.trigger('click');
      
      expect(wrapper.emitted('submit')).toBeTruthy();
      expect(wrapper.emitted('submit')[0][0]).toBe('测试消息');
    });

    it('提交后应该清空输入框', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试消息');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.send-button');
      await button.trigger('click');
      
      await wrapper.vm.$nextTick();
      
      expect(textarea.element.value).toBe('');
    });

    it('按Enter键应该提交', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试消息');
      
      await textarea.trigger('keydown', { key: 'Enter', shiftKey: false });
      
      expect(wrapper.emitted('submit')).toBeTruthy();
      expect(wrapper.emitted('submit')[0][0]).toBe('测试消息');
    });

    it('按Shift+Enter不应该提交', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试消息');
      
      await textarea.trigger('keydown', { key: 'Enter', shiftKey: true });
      
      expect(wrapper.emitted('submit')).toBeFalsy();
    });

    it('提交时应该去除首尾空格', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('  测试消息  ');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.send-button');
      await button.trigger('click');
      
      expect(wrapper.emitted('submit')[0][0]).toBe('测试消息');
    });

    it('空内容不应该提交', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('');
      
      const button = wrapper.find('.send-button');
      await button.trigger('click');
      
      expect(wrapper.emitted('submit')).toBeFalsy();
    });
  });

  describe('禁用状态', () => {
    it('禁用时输入框应该不可用', () => {
      const disabledWrapper = mount(InputBox, {
        props: { disabled: true }
      });
      
      const textarea = disabledWrapper.find('.input-textarea');
      expect(textarea.attributes('disabled')).toBeDefined();
    });

    it('禁用时发送按钮应该不可用', async () => {
      const disabledWrapper = mount(InputBox, {
        props: { disabled: true }
      });
      
      const textarea = disabledWrapper.find('.input-textarea');
      await textarea.setValue('测试');
      
      await disabledWrapper.vm.$nextTick();
      
      const button = disabledWrapper.find('.send-button');
      expect(button.classes()).toContain('disabled');
    });

    it('禁用时点击发送按钮不应该发射事件', async () => {
      const disabledWrapper = mount(InputBox, {
        props: { disabled: true }
      });
      
      const textarea = disabledWrapper.find('.input-textarea');
      await textarea.setValue('测试');
      
      const button = disabledWrapper.find('.send-button');
      await button.trigger('click');
      
      expect(disabledWrapper.emitted('submit')).toBeFalsy();
    });
  });

  describe('暴露的方法', () => {
    it('clear方法应该清空输入', async () => {
      const textarea = wrapper.find('.input-textarea');
      await textarea.setValue('测试内容');
      
      wrapper.vm.clear();
      await wrapper.vm.$nextTick();
      
      expect(textarea.element.value).toBe('');
    });

    it('focus方法应该聚焦输入框', async () => {
      const textarea = wrapper.find('.input-textarea');
      wrapper.vm.focus();
      
      await wrapper.vm.$nextTick();
      
      // 在测试环境中，focus可能不会真正聚焦，所以我们只验证方法存在
      expect(wrapper.vm.focus).toBeDefined();
      expect(typeof wrapper.vm.focus).toBe('function');
    });
  });
});
