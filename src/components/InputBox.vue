<template>
  <div class="input-box">
    <div class="input-container">
      <textarea
        ref="textareaRef"
        v-model="inputText"
        class="input-textarea"
        placeholder="输入你的行动..."
        :disabled="disabled"
        :maxlength="maxLength"
        @keydown="handleKeyDown"
        @input="adjustHeight"
      />
      <div class="input-footer">
        <span class="char-count" :class="{ warning: isNearLimit }">
          {{ inputText.length }} / {{ maxLength }}
        </span>
        <button
          :class="['send-button', { active: canSend, disabled: !canSend }]"
          :disabled="!canSend"
          @click="handleSubmit"
        >
          <span class="button-icon">📤</span>
          <span class="button-text">发送</span>
        </button>
      </div>
    </div>
    <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
    <p class="input-hint">按 Enter 发送，Shift + Enter 换行</p>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch } from 'vue';

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  },
  maxLength: {
    type: Number,
    default: 500
  }
});

const emit = defineEmits(['submit']);

const inputText = ref('');
const errorMessage = ref('');
const textareaRef = ref(null);

/**
 * 是否可以发送
 */
const canSend = computed(() => {
  const trimmed = inputText.value.trim();
  return trimmed.length > 0 && trimmed.length <= props.maxLength && !props.disabled;
});

/**
 * 是否接近字符限制
 */
const isNearLimit = computed(() => {
  return inputText.value.length > props.maxLength * 0.9;
});

/**
 * 处理键盘事件
 */
function handleKeyDown(event) {
  // Enter键发送（不按Shift）
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    handleSubmit();
  }
  // Shift + Enter 换行（默认行为，不需要处理）
}

/**
 * 处理提交
 */
function handleSubmit() {
  const trimmed = inputText.value.trim();
  
  // 验证输入
  if (trimmed.length === 0) {
    errorMessage.value = '请输入内容';
    return;
  }
  
  if (trimmed.length > props.maxLength) {
    errorMessage.value = `内容不能超过${props.maxLength}个字符`;
    return;
  }
  
  if (props.disabled) {
    return;
  }
  
  // 清除错误
  errorMessage.value = '';
  
  // 发射提交事件
  emit('submit', trimmed);
  
  // 清空输入框
  inputText.value = '';
  
  // 重置高度
  nextTick(() => {
    adjustHeight();
  });
}

/**
 * 自动调整textarea高度
 */
function adjustHeight() {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto';
    textareaRef.value.style.height = textareaRef.value.scrollHeight + 'px';
  }
}

/**
 * 监听disabled状态变化，清除错误消息
 */
watch(() => props.disabled, (newVal) => {
  if (!newVal) {
    errorMessage.value = '';
  }
});

/**
 * 清空输入（暴露给父组件）
 */
function clear() {
  inputText.value = '';
  errorMessage.value = '';
  nextTick(() => {
    adjustHeight();
  });
}

/**
 * 聚焦输入框（暴露给父组件）
 */
function focus() {
  if (textareaRef.value) {
    textareaRef.value.focus();
  }
}

// 暴露方法给父组件
defineExpose({
  clear,
  focus
});
</script>

<style scoped>
.input-box {
  padding: 1rem;
  background: white;
  border-top: 1px solid #e2e8f0;
}

.input-container {
  background: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 0.75rem;
  transition: all 0.2s ease;
}

.input-container:focus-within {
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.input-textarea {
  width: 100%;
  min-height: 60px;
  max-height: 200px;
  padding: 0.5rem;
  font-size: 1rem;
  line-height: 1.5;
  border: none;
  background: transparent;
  resize: none;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
}

.input-textarea::placeholder {
  color: #a0aec0;
}

.input-textarea:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #e2e8f0;
}

.char-count {
  font-size: 0.875rem;
  color: #718096;
  transition: color 0.2s ease;
}

.char-count.warning {
  color: #e53e3e;
  font-weight: 600;
}

.send-button {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: white;
  background: #a0aec0;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.send-button.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.send-button.active:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.send-button.active:active {
  transform: translateY(0);
}

.send-button.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button-icon {
  font-size: 1rem;
}

.button-text {
  font-size: 0.9375rem;
}

.error-message {
  color: #e53e3e;
  font-size: 0.875rem;
  margin: 0.5rem 0 0 0;
}

.input-hint {
  font-size: 0.75rem;
  color: #a0aec0;
  margin: 0.5rem 0 0 0;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .input-box {
    padding: 0.75rem;
  }

  .input-textarea {
    font-size: 0.9375rem;
  }

  .button-text {
    display: none;
  }

  .send-button {
    padding: 0.5rem 0.75rem;
  }

  .input-hint {
    font-size: 0.6875rem;
  }
}
</style>
