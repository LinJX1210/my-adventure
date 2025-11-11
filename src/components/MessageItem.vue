<template>
  <!-- 不显示系统消息 -->
  <div v-if="message.role !== 'system'" :class="['message-item', `message-${message.role}`]">
    <div class="message-bubble">
      <div class="message-content">{{ message.content }}</div>
      <div class="message-time">{{ formattedTime }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  message: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.role && value.content && value.timestamp;
    }
  }
});

/**
 * 格式化时间戳为可读格式
 */
const formattedTime = computed(() => {
  const date = new Date(props.message.timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
});
</script>

<style scoped>
.message-item {
  display: flex;
  margin-bottom: 1rem;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* AI消息靠左 */
.message-assistant {
  justify-content: flex-start;
}

/* 用户消息靠右 */
.message-user {
  justify-content: flex-end;
}

/* 系统消息居中 */
.message-system {
  justify-content: center;
}

.message-bubble {
  max-width: 70%;
  padding: 0.875rem 1.125rem;
  border-radius: 1rem;
  word-wrap: break-word;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* AI消息样式 */
.message-assistant .message-bubble {
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-bottom-left-radius: 0.25rem;
}

/* 用户消息样式 */
.message-user .message-bubble {
  background: #4a90e2;
  color: white;
  border-bottom-right-radius: 0.25rem;
}

/* 系统消息样式 */
.message-system .message-bubble {
  background: #edf2f7;
  border: 1px solid #cbd5e0;
  color: #4a5568;
  font-size: 0.875rem;
  text-align: center;
  max-width: 80%;
}

.message-content {
  font-size: 1rem;
  line-height: 1.6;
  white-space: pre-wrap;
  margin-bottom: 0.25rem;
}

.message-time {
  font-size: 0.75rem;
  opacity: 0.7;
  text-align: right;
}

.message-assistant .message-time {
  color: #718096;
}

.message-user .message-time {
  color: rgba(255, 255, 255, 0.9);
}

.message-system .message-time {
  color: #718096;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .message-bubble {
    max-width: 85%;
  }

  .message-content {
    font-size: 0.9375rem;
  }
}
</style>
