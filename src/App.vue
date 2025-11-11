<template>
  <div id="app">
    <Transition name="fade" mode="out-in">
      <!-- 角色创建阶段 -->
      <CharacterCreation
        v-if="phase === GamePhase.CHARACTER_CREATION"
        :key="'character-creation'"
        @character-created="handleCharacterCreated"
      />
      
      <!-- 游戏进行阶段 -->
      <GameDialogue
        v-else-if="phase === GamePhase.PLAYING && character"
        :key="'game-dialogue'"
        :character-data="character"
        @restart="handleRestart"
      />
    </Transition>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import CharacterCreation from './components/CharacterCreation.vue';
import GameDialogue from './components/GameDialogue.vue';
import { useGameState, GamePhase } from './composables/useGameState.js';

// 使用游戏状态管理
const {
  character,
  phase,
  setCharacter,
  setPhase,
  restoreState,
  resetGame
} = useGameState();

/**
 * 处理角色创建完成
 */
function handleCharacterCreated(characterData) {
  // 保存角色数据
  setCharacter(characterData);
  
  // 切换到游戏阶段
  setPhase(GamePhase.PLAYING);
}

/**
 * 处理重新开始
 */
function handleRestart() {
  // 重置游戏状态
  resetGame();
}

/**
 * 应用启动时恢复状态
 */
onMounted(() => {
  // 尝试从本地存储恢复状态
  const restored = restoreState();
  
  if (restored) {
    console.log('已恢复游戏状态');
  } else {
    console.log('开始新游戏');
  }
});
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #ffffff;
}

#app {
  width: 100%;
  height: 100vh;
  overflow: auto;
  background: #ffffff;
}

/* 页面切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
