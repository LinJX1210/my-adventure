<template>
  <div ref="messageListRef" class="message-list">
    <div v-if="messages.length === 0" class="empty-state">
      <div class="empty-icon">💬</div>
      <p class="empty-text">开始你的冒险吧！</p>
    </div>
    
    <MessageItem
      v-for="(message, index) in messages"
      v-show="message.role !== 'system'"
      :key="index"
      :message="message"
    />
    
    <div v-if="isLoading" class="loading-indicator">
      <div class="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p class="loading-text">冒险助手正在思考...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';
import MessageItem from './MessageItem.vue';

const props = defineProps({
  messages: {
    type: Array,
    required: true,
    default: () => []
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

const messageListRef = ref(null);

/**
 * 滚动到底部
 */
function scrollToBottom() {
  if (messageListRef.value) {
    nextTick(() => {
      messageListRef.value.scrollTop = messageListRef.value.scrollHeight;
    });
  }
}

/**
 * 监听消息变化，自动滚动到底部
 */
watch(
  () => props.messages.length,
  () => {
    scrollToBottom();
  }
);

/**
 * 监听加载状态变化，自动滚动到底部
 */
watch(
  () => props.isLoading,
  () => {
    scrollToBottom();
  }
);
</script>

<style scoped>
.message-list {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1.5rem;
  background: white;
  scroll-behavior: smooth;
  min-height: 0;
}

/* 自定义滚动条 */
.message-list::-webkit-scrollbar {
  width: 8px;
}

.message-list::-webkit-scrollbar-track {
  background: #f7fafc;
  border-radius: 4px;
}

.message-list::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 4px;
}

.message-list::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #a0aec0;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-text {
  font-size: 1.125rem;
  margin: 0;
}

/* 加载指示器 */
.loading-indicator {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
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

.loading-dots {
  display: flex;
  gap: 0.5rem;
  padding: 0.875rem 1.125rem;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  border-bottom-left-radius: 0.25rem;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  background: #a0aec0;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out both;
}

.loading-dots span:nth-child(1) {
  animation-delay: -0.32s;
}

.loading-dots span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.loading-text {
  font-size: 0.875rem;
  color: #718096;
  margin: 0.5rem 0 0 1.125rem;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .message-list {
    padding: 1rem;
  }

  .empty-icon {
    font-size: 3rem;
  }

  .empty-text {
    font-size: 1rem;
  }
}
</style>
