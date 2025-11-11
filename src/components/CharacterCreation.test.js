/**
 * 角色创建组件测试
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import CharacterCreation from './CharacterCreation.vue';

describe('CharacterCreation', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(CharacterCreation);
  });

  describe('初始渲染', () => {
    it('应该渲染标题和副标题', () => {
      expect(wrapper.find('.title').text()).toBe('创建你的冒险角色');
      expect(wrapper.find('.subtitle').exists()).toBe(true);
    });

    it('应该渲染三个时代背景选项', () => {
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      expect(eraButtons).toHaveLength(3);
    });

    it('应该渲染四个性别选项', () => {
      const genderButtons = wrapper.findAll('.gender-group .option-button');
      expect(genderButtons).toHaveLength(4);
    });

    it('应该渲染性取向输入框', () => {
      const input = wrapper.find('#orientation');
      expect(input.exists()).toBe(true);
    });

    it('开始冒险按钮应该初始禁用', () => {
      const button = wrapper.find('.start-button');
      expect(button.classes()).toContain('disabled');
      expect(button.attributes('disabled')).toBeDefined();
    });
  });

  describe('表单交互', () => {
    it('应该能够选择时代背景', async () => {
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      await eraButtons[0].trigger('click');
      
      expect(eraButtons[0].classes()).toContain('active');
    });

    it('应该能够选择性别', async () => {
      const genderButtons = wrapper.findAll('.gender-group .option-button');
      await genderButtons[0].trigger('click');
      
      expect(genderButtons[0].classes()).toContain('active');
    });

    it('应该能够输入性取向', async () => {
      const input = wrapper.find('#orientation');
      await input.setValue('异性恋');
      
      expect(input.element.value).toBe('异性恋');
    });

    it('应该在切换时代背景时更新选中状态', async () => {
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      
      await eraButtons[0].trigger('click');
      expect(eraButtons[0].classes()).toContain('active');
      
      await eraButtons[1].trigger('click');
      expect(eraButtons[0].classes()).not.toContain('active');
      expect(eraButtons[1].classes()).toContain('active');
    });
  });

  describe('表单验证', () => {
    it('性取向少于2个字符时应该显示错误', async () => {
      const input = wrapper.find('#orientation');
      await input.setValue('a');
      await input.trigger('input');
      
      const error = wrapper.find('.error-message');
      expect(error.exists()).toBe(true);
      expect(error.text()).toContain('至少需要2个字符');
    });

    it('性取向超过50个字符时应该显示错误', async () => {
      const input = wrapper.find('#orientation');
      const longText = 'a'.repeat(51);
      await input.setValue(longText);
      await input.trigger('input');
      
      const error = wrapper.find('.error-message');
      expect(error.exists()).toBe(true);
      expect(error.text()).toContain('不能超过50个字符');
    });

    it('所有字段填写正确后按钮应该启用', async () => {
      // 选择时代背景
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      await eraButtons[0].trigger('click');
      
      // 选择性别
      const genderButtons = wrapper.findAll('.gender-group .option-button');
      await genderButtons[0].trigger('click');
      
      // 输入性取向
      const input = wrapper.find('#orientation');
      await input.setValue('异性恋');
      await input.trigger('input');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.start-button');
      expect(button.classes()).not.toContain('disabled');
      expect(button.attributes('disabled')).toBeUndefined();
    });

    it('任何字段未填写时按钮应该禁用', async () => {
      // 只选择时代背景
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      await eraButtons[0].trigger('click');
      
      await wrapper.vm.$nextTick();
      
      const button = wrapper.find('.start-button');
      expect(button.classes()).toContain('disabled');
    });
  });

  describe('事件发射', () => {
    it('点击开始冒险按钮应该发射character-created事件', async () => {
      // 填写完整表单
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      await eraButtons[0].trigger('click');
      
      const genderButtons = wrapper.findAll('.gender-group .option-button');
      await genderButtons[0].trigger('click');
      
      const input = wrapper.find('#orientation');
      await input.setValue('异性恋');
      await input.trigger('input');
      
      await wrapper.vm.$nextTick();
      
      // 点击开始冒险
      const button = wrapper.find('.start-button');
      await button.trigger('click');
      
      // 验证事件
      expect(wrapper.emitted('character-created')).toBeTruthy();
      expect(wrapper.emitted('character-created')).toHaveLength(1);
    });

    it('发射的事件应该包含正确的角色数据', async () => {
      // 填写完整表单
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      await eraButtons[1].trigger('click'); // modern
      
      const genderButtons = wrapper.findAll('.gender-group .option-button');
      await genderButtons[1].trigger('click'); // female
      
      const input = wrapper.find('#orientation');
      await input.setValue('双性恋');
      await input.trigger('input');
      
      await wrapper.vm.$nextTick();
      
      // 点击开始冒险
      const button = wrapper.find('.start-button');
      await button.trigger('click');
      
      // 验证事件数据
      const emittedData = wrapper.emitted('character-created')[0][0];
      expect(emittedData).toEqual({
        era: 'modern',
        gender: 'female',
        orientation: '双性恋'
      });
    });

    it('表单无效时点击按钮不应该发射事件', async () => {
      // 只填写部分表单
      const eraButtons = wrapper.findAll('.option-group:not(.gender-group) .option-button');
      await eraButtons[0].trigger('click');
      
      await wrapper.vm.$nextTick();
      
      // 尝试点击按钮
      const button = wrapper.find('.start-button');
      await button.trigger('click');
      
      // 不应该发射事件
      expect(wrapper.emitted('character-created')).toBeFalsy();
    });
  });
});
