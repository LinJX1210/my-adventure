/**
 * MessageItem 组件测试
 */

import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import MessageItem from './MessageItem.vue';

describe('MessageItem', () => {
  const mockMessage = {
    role: 'user',
    content: '你好，世界！',
    timestamp: Date.now()
  };

  it('应该渲染消息内容', () => {
    const wrapper = mount(MessageItem, {
      props: { message: mockMessage }
    });

    expect(wrapper.find('.message-content').text()).toBe('你好，世界！');
  });

  it('应该显示格式化的时间', () => {
    const wrapper = mount(MessageItem, {
      props: { message: mockMessage }
    });

    const timeText = wrapper.find('.message-time').text();
    expect(timeText).toMatch(/^\d{2}:\d{2}$/);
  });

  it('用户消息应该有正确的样式类', () => {
    const wrapper = mount(MessageItem, {
      props: { message: { ...mockMessage, role: 'user' } }
    });

    expect(wrapper.find('.message-item').classes()).toContain('message-user');
  });

  it('AI消息应该有正确的样式类', () => {
    const wrapper = mount(MessageItem, {
      props: { message: { ...mockMessage, role: 'assistant' } }
    });

    expect(wrapper.find('.message-item').classes()).toContain('message-assistant');
  });

  it('系统消息应该有正确的样式类', () => {
    const wrapper = mount(MessageItem, {
      props: { message: { ...mockMessage, role: 'system' } }
    });

    expect(wrapper.find('.message-item').classes()).toContain('message-system');
  });

  it('应该正确处理多行文本', () => {
    const multilineMessage = {
      ...mockMessage,
      content: '第一行\n第二行\n第三行'
    };

    const wrapper = mount(MessageItem, {
      props: { message: multilineMessage }
    });

    expect(wrapper.find('.message-content').text()).toBe('第一行\n第二行\n第三行');
  });
});
