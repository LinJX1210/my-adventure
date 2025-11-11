/**
 * 提示词模板系统单元测试
 */
import { describe, it, expect } from 'vitest';
import { getEraText, getGenderText, generatePromptTemplate } from './promptTemplate.js';

describe('提示词模板系统', () => {
  describe('getEraText', () => {
    it('应该返回中世纪的正确描述', () => {
      const result = getEraText('medieval');
      expect(result).toBe('中世纪奇幻世界，充满魔法、骑士和神秘生物');
    });

    it('应该返回现代的正确描述', () => {
      const result = getEraText('modern');
      expect(result).toBe('现代都市，现实与超自然交织的世界');
    });

    it('应该返回赛博朋克的正确描述', () => {
      const result = getEraText('cyberpunk');
      expect(result).toBe('赛博朋克未来，高科技与低生活并存的霓虹都市');
    });

    it('应该处理未知时代背景', () => {
      const result = getEraText('unknown');
      expect(result).toBe('未知时代');
    });
  });

  describe('getGenderText', () => {
    it('应该返回男性的正确描述', () => {
      const result = getGenderText('male');
      expect(result).toBe('男性');
    });

    it('应该返回女性的正确描述', () => {
      const result = getGenderText('female');
      expect(result).toBe('女性');
    });

    it('应该返回无性别的正确描述', () => {
      const result = getGenderText('agender');
      expect(result).toBe('无性别');
    });

    it('应该返回双性的正确描述', () => {
      const result = getGenderText('bigender');
      expect(result).toBe('双性');
    });

    it('应该处理未指定性别', () => {
      const result = getGenderText('unknown');
      expect(result).toBe('未指定');
    });
  });

  describe('generatePromptTemplate', () => {
    it('应该生成包含所有角色信息的完整模板', () => {
      const character = {
        era: 'medieval',
        gender: 'male',
        orientation: '异性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      expect(result).toContain('你是一位经验丰富的冒险游戏主持人');
      expect(result).toContain('中世纪奇幻世界，充满魔法、骑士和神秘生物');
      expect(result).toContain('男性');
      expect(result).toContain('异性恋');
      expect(result).toContain('【游戏设定】');
      expect(result).toContain('【你的职责】');
      expect(result).toContain('【游戏规则】');
    });

    it('应该正确处理现代背景和女性角色', () => {
      const character = {
        era: 'modern',
        gender: 'female',
        orientation: '同性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      expect(result).toContain('现代都市，现实与超自然交织的世界');
      expect(result).toContain('女性');
      expect(result).toContain('同性恋');
    });

    it('应该正确处理赛博朋克背景和无性别角色', () => {
      const character = {
        era: 'cyberpunk',
        gender: 'agender',
        orientation: '泛性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      expect(result).toContain('赛博朋克未来，高科技与低生活并存的霓虹都市');
      expect(result).toContain('无性别');
      expect(result).toContain('泛性恋');
    });

    it('应该正确处理双性角色', () => {
      const character = {
        era: 'medieval',
        gender: 'bigender',
        orientation: '双性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      expect(result).toContain('双性');
      expect(result).toContain('双性恋');
    });

    it('应该在角色数据不完整时抛出错误', () => {
      expect(() => {
        generatePromptTemplate({});
      }).toThrow('角色数据不完整，无法生成提示词模板');
    });

    it('应该在缺少时代背景时抛出错误', () => {
      expect(() => {
        generatePromptTemplate({
          gender: 'male',
          orientation: '异性恋'
        });
      }).toThrow('角色数据不完整，无法生成提示词模板');
    });

    it('应该在缺少性别时抛出错误', () => {
      expect(() => {
        generatePromptTemplate({
          era: 'medieval',
          orientation: '异性恋'
        });
      }).toThrow('角色数据不完整，无法生成提示词模板');
    });

    it('应该在缺少性取向时抛出错误', () => {
      expect(() => {
        generatePromptTemplate({
          era: 'medieval',
          gender: 'male'
        });
      }).toThrow('角色数据不完整，无法生成提示词模板');
    });

    it('应该验证模板包含KP角色定位', () => {
      const character = {
        era: 'medieval',
        gender: 'male',
        orientation: '异性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      expect(result).toContain('类似跑团游戏中的KP');
      expect(result).toContain('冒险游戏主持人');
    });

    it('应该验证模板包含游戏规则', () => {
      const character = {
        era: 'medieval',
        gender: 'male',
        orientation: '异性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      expect(result).toContain('使用第二人称叙述');
      expect(result).toContain('描述要生动具体');
      expect(result).toContain('在需要玩家决策时，明确提示玩家输入行动');
      expect(result).toContain('尊重玩家的选择');
    });

    it('应该验证模板格式正确性', () => {
      const character = {
        era: 'medieval',
        gender: 'male',
        orientation: '异性恋'
      };
      
      const result = generatePromptTemplate(character);
      
      // 验证模板是字符串
      expect(typeof result).toBe('string');
      
      // 验证模板不为空
      expect(result.length).toBeGreaterThan(0);
      
      // 验证模板包含必要的结构
      expect(result).toMatch(/【游戏设定】/);
      expect(result).toMatch(/【你的职责】/);
      expect(result).toMatch(/【游戏规则】/);
      
      // 验证模板包含开场提示
      expect(result).toContain('现在，请开始这场冒险');
    });
  });
});
