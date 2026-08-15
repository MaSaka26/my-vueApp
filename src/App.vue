<script setup lang="ts"></script>

<template>
  <nav>
    <h2>📱 我的应用</h2>
    <div class="nav-links">
      <RouterLink to="/">首页</RouterLink>
      <RouterLink to="/TodoList">待办清单</RouterLink>
      <RouterLink to="/TomatoClock">番茄时钟</RouterLink>
    </div>
  </nav>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  text-decoration: none;
}

nav {
  background: #f8f9fa;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 10px 20px;
  gap: 12px;
}
nav a{
  color: #333;
  font-size: 16px;
  padding: 3px 10px;
  border-radius: 8px;
  transition:all .3s ease;
  position: relative;
}


nav a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: auto;
  height: 3px;
  background: orangered;
  border-radius: 2px;
  transition: width 0.3s ease;
}

/* 路由激活样式 */
/* 当前页面精确匹配时显示横条 */
nav a.router-link-exact-active {
  color: orangered;
}

nav a.router-link-exact-active::after {
  width: 60%;  /* 横条宽度为链接宽度的 60% */
}

</style>
