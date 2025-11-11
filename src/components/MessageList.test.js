/**
 * MessageList 组件测试
 */

import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import MessageList from './MessageList.vue';
import MessageItem from './MessageItem.vue';

describe('MessageList', () => {
  it('消息列表为空时应该显示空状态', () => {
    const wrapper = mount(MessageList, {
      props: { messages: [] }
    });

    expect(wrapper.find('.empty-state').exists()).toBe(true);
    expect(wrapper.find('.empty-text').text()).toBe('开始你的冒险吧！');
  });

  it('应该渲染所有消息', () => {
    const messages = [
      { role: 'user', content: '消息1', timestamp: Date.now() },
      { role: 'assistant', content: '消息2', timestamp: Date.now() },
      { role: 'user', content: '消息3', timestamp: Date.now() }
    ];

    const wrapper = mount(MessageList, {
      props: { messages },
      global: {
        components: { MessageItem }
      }
    });

    const messageItems = wrapper.findAllComponents(MessageItem);
    expect(messageItems).toHaveLength(3);
  });

  it('加载中时应该显示加载指示器', () => {
    const wrapper = mount(MessageList, {
      props: {
        messages: [],
        isLoading: true
      }
    });

    expect(wrapper.find('.loading-indicator').exists()).toBe(true);
    expect(wrapper.find('.loading-text').text()).toBe('冒险助手正在思考...');
  });

  it('不加载时不应该显示加载指示器', () => {
    const wrapper = mount(MessageList, {
      props: {
        messages: [],
        isLoading: false
      }
    });

    expect(wrapper.find('.loading-indicator').exists()).toBe(false);
  });

  it('应该有消息列表容器', () => {
    const wrapper = mount(MessageList, {
      props: { messages: [] }
    });

    expect(wrapper.find('.message-list').exists()).toBe(true);
  });

  it('应该正确传递消息数据到MessageItem', () => {
    const messages = [
      { role: 'user', content: '测试消息', timestamp: 1234567890 }
    ];

    const wrapper = mount(MessageList, {
      props: { messages },
      global: {
        components: { MessageItem }
      }
    });

    const messageItem = wrapper.findComponent(MessageItem);
    expect(messageItem.props('message')).toEqual(messages[0]);
  });
});
