<template>
  <div class="character-creation">
    <div class="creation-container">
      <div class="header-section">
        <h1 class="title">创建你的冒险角色</h1>
        <p class="subtitle">选择你的时代背景、性别和性取向，开始你的文字冒险之旅</p>
      </div>

      <!-- 时代背景选择 -->
      <div class="form-section">
        <label class="section-label">时代背景</label>
        <div class="option-group">
          <button
            v-for="era in eraOptions"
            :key="era.value"
            :class="['option-button', { active: formData.era === era.value }]"
            @click="selectEra(era.value)"
          >
            <span class="option-icon">{{ era.icon }}</span>
            <span class="option-label">{{ era.label }}</span>
            <span class="option-desc">{{ era.description }}</span>
          </button>
        </div>
      </div>

      <!-- 性别选择 -->
      <div class="form-section">
        <label class="section-label">性别</label>
        <div class="option-group gender-group">
          <button
            v-for="gender in genderOptions"
            :key="gender.value"
            :class="['option-button', 'gender-button', { active: formData.gender === gender.value }]"
            @click="selectGender(gender.value)"
          >
            <span class="option-icon">{{ gender.icon }}</span>
            <span class="option-label">{{ gender.label }}</span>
          </button>
        </div>
      </div>

      <!-- 性取向输入 -->
      <div class="form-section">
        <label class="section-label" for="orientation">性取向</label>
        <input
          id="orientation"
          v-model="formData.orientation"
          type="text"
          class="text-input"
          placeholder="例如：异性恋、同性恋、双性恋等"
          maxlength="50"
          @input="validateOrientation"
        />
        <p v-if="orientationError" class="error-message">{{ orientationError }}</p>
      </div>

      <!-- 开始冒险按钮 -->
      <button
        :class="['start-button', { disabled: !isFormValid }]"
        :disabled="!isFormValid"
        @click="startAdventure"
      >
        <span class="button-icon">🎮</span>
        <span>开始冒险</span>
      </button>

      <!-- 表单提示 -->
      <p v-if="!isFormValid" class="form-hint">
        请完成所有选项后开始冒险
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// 定义事件
const emit = defineEmits(['character-created']);

// 表单数据
const formData = ref({
  era: '',
  gender: '',
  orientation: ''
});

// 性取向验证错误
const orientationError = ref('');

// 时代背景选项
const eraOptions = [
  {
    value: 'medieval',
    label: '中世纪奇幻',
    icon: '⚔️',
    description: '魔法、骑士与神秘生物'
  },
  {
    value: 'modern',
    label: '现代都市',
    icon: '🏙️',
    description: '现实与超自然交织'
  },
  {
    value: 'cyberpunk',
    label: '赛博朋克',
    icon: '🤖',
    description: '高科技与低生活'
  }
];

// 性别选项
const genderOptions = [
  { value: 'male', label: '男性', icon: '♂️' },
  { value: 'female', label: '女性', icon: '♀️' },
  { value: 'agender', label: '无性别', icon: '⚪' },
  { value: 'bigender', label: '双性', icon: '⚧️' }
];

/**
 * 选择时代背景
 */
function selectEra(value) {
  formData.value.era = value;
}

/**
 * 选择性别
 */
function selectGender(value) {
  formData.value.gender = value;
}

/**
 * 验证性取向输入
 */
function validateOrientation() {
  const orientation = formData.value.orientation.trim();
  
  if (orientation.length === 0) {
    orientationError.value = '';
    return;
  }
  
  if (orientation.length < 2) {
    orientationError.value = '性取向至少需要2个字符';
    return;
  }
  
  if (orientation.length > 50) {
    orientationError.value = '性取向不能超过50个字符';
    return;
  }
  
  orientationError.value = '';
}

/**
 * 表单是否有效
 */
const isFormValid = computed(() => {
  return (
    formData.value.era !== '' &&
    formData.value.gender !== '' &&
    formData.value.orientation.trim().length >= 2 &&
    orientationError.value === ''
  );
});

/**
 * 开始冒险
 */
function startAdventure() {
  if (!isFormValid.value) {
    return;
  }
  
  // 发射角色创建完成事件
  emit('character-created', {
    era: formData.value.era,
    gender: formData.value.gender,
    orientation: formData.value.orientation.trim()
  });
}
</script>

<style scoped>
.character-creation {
  min-height: 100vh;
  background: #ffffff;
  overflow-y: auto;
  padding: 2rem 1rem;
}

.creation-container {
  max-width: 1200px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease-out;
}

.header-section {
  text-align: center;
  margin-bottom: 3rem;
  padding: 0 1rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #2d3748;
  margin: 0 0 1rem 0;
}

.subtitle {
  font-size: 1.125rem;
  color: #718096;
  margin: 0;
  line-height: 1.6;
}

.form-section {
  margin-bottom: 3rem;
  padding: 0 1rem;
}

.section-label {
  display: block;
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 1.5rem;
  text-align: center;
}

.option-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  max-width: 1000px;
  margin: 0 auto;
}

.option-button {
  background: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.option-button:hover {
  border-color: #4a90e2;
  background: #edf2f7;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.15);
}

.option-button.active {
  border-color: #4a90e2;
  background: #e3f2fd;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
}

.option-icon {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.option-label {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
}

.option-desc {
  font-size: 0.875rem;
  color: #718096;
}

.gender-group {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  max-width: 900px;
}

.gender-button {
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
}

.gender-button .option-icon {
  font-size: 1.25rem;
  margin-bottom: 0;
}

.text-input {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  display: block;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.text-input:focus {
  outline: none;
  border-color: #4a90e2;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
}

.error-message {
  color: #e53e3e;
  font-size: 0.875rem;
  margin-top: 0.5rem;
  margin-bottom: 0;
}

.start-button {
  width: 100%;
  max-width: 400px;
  margin: 2rem auto 0;
  display: flex;
  padding: 1.25rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: white;
  background: #4a90e2;
  border: none;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 2px 8px rgba(74, 144, 226, 0.3);
}

.start-button:hover:not(.disabled) {
  background: #3a7bc8;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(74, 144, 226, 0.4);
}

.start-button:active:not(.disabled) {
  transform: translateY(0);
}

.start-button.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

.button-icon {
  font-size: 1.25rem;
}

.form-hint {
  text-align: center;
  color: #718096;
  font-size: 0.875rem;
  margin-top: 1rem;
  margin-bottom: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .character-creation {
    padding: 1.5rem 0.75rem;
  }

  .header-section {
    margin-bottom: 2rem;
  }

  .title {
    font-size: 1.75rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .section-label {
    font-size: 1.125rem;
  }

  .option-group {
    grid-template-columns: 1fr;
  }

  .gender-group {
    grid-template-columns: repeat(2, 1fr);
  }

  .form-section {
    margin-bottom: 2rem;
  }
}

@media (max-width: 480px) {
  .gender-group {
    grid-template-columns: 1fr;
  }
}
</style>
