<!-- 能力展示 -->
<!-- @/views/abilities.vue -->
<template>
  <div class="abilities">
    <!-- 左侧功能列表 -->
    <div class="abilities-list-container">
      <h2>功能</h2>
      <ul class="abilities-list">
        <li>
          <RouterLink :to="{ name: 'tomatoClock' }" :height='propsHeight'>番茄时钟</RouterLink>
        </li>
        <li>
          <RouterLink :to="{ name: 'todoList' }">待办清单</RouterLink>
        </li>
        <li>
          <RouterLink :to="{ name: 'gameMouse' }">打地鼠</RouterLink>
        </li>
      </ul>
    </div>
    <!-- 右侧功能展示 -->
    <div class="abilities-show">
      <RouterView />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const propsHeight = ref('770px')
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  text-decoration: none;
  list-style: none;
}

.abilities {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

h2 {
  color: rgb(80, 80, 80);
}

.abilities-list {
  margin-top: 20px;
}

.abilities-list li {
  margin-bottom: 2px;
}

.abilities-list li a {
  color: #333;
}

.abilities-list li a:hover {
  color: #ff6b35;
}

/* 当前激活的链接 */
.abilities-list li a.router-link-active {
  color: orangered;
}

.abilities-list-container {
  width: 200px;
  border-right:1px solid #e9ecef;
  height: 700px;
}

.abilities-show {
  width: calc(100% - 20px);
  height: 100%;
}
</style>
