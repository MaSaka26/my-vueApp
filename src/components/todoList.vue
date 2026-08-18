<!-- 待办清单 -->
<!-- @/components/todoList.vue -->
<template>
  <div class="todolist-title">
    <h3>待办清单</h3>
  </div>
  <div class="todolist-container">
    <div class="todolist-form">
      <form>
        <div>
          <label for="addInput">添加：</label>
          <el-input v-model="newContent" maxlength="500" style="width: 150px" :rows="1" placeholder="Please input"
            show-word-limit type="textarea" />
          <el-button type="primary" @click="handleAdd" class="addBtn">+</el-button>
        </div>
        <div>
          <label for="searchInput">搜索：</label>
          <el-input v-model="searchInput" style="width: 150px" placeholder="Please Input" :suffix-icon="Search"
            @focus="handleSearch" />
        </div>
        <div>
          <label for="filterSelect">筛选：</label>
          <el-select v-model="currentFilter" placeholder="请选择筛选条件" style="width: 100px">
            <el-option label="所有" value="all" />
            <el-option label="已完成" value="completed" />
            <el-option label="未完成" value="uncompleted" />
          </el-select>
        </div>
      </form>
    </div>
    <div class="todolist-info">
      <span>当前待办事项数量：{{ total }}</span>
      <span>已完成待办事项数量：{{ Completed }}</span>
      <span>未完成待办事项数量：{{ Unfinished }}</span>
    </div>
    <div>
      <ul class="todolist-list">
        <li v-for="todo in searchedTodos" :key="todo.id" class="todo-item">
          <div class="item-content">
            <div>
              <input type="checkbox" v-model="todo.completed" @change="handleUpdate(todo)">
              <span :class="{ done: todo.completed }">{{ todo.content }}</span>
            </div>
            <p>{{ new Date(todo.createdAt).toLocaleString() }}</p>
          </div>
          <div class="controls">
            <el-button type="primary" :icon="Edit" circle @click="handleEdit(todo)" />
            <el-button type="danger" :icon="Delete" circle @click="handleDelete(todo)" />
          </div>
        </li>
      </ul>
    </div>
  </div>

</template>


<script setup lang="ts">
import { ref } from 'vue'
import { Search, Edit, Delete } from '@element-plus/icons-vue'
import type { Todo, UpdateTodo } from '@/types/todo'
import { createTodo, updateTodo, validateContent } from '@/types/todo'
import { get, post, patch, del } from '@/utils/request.js'
import { onMounted, computed } from 'vue'
// ================ 状态 ================
const newContent = ref('') // 添加待办事项输入框
const searchInput = ref('') // 搜索输入框
let todos = ref<Todo[]>([]) // 待办事项列表
const currentFilter = ref<'all' | 'completed' | 'uncompleted'>('all') // 当前筛选条件

// ================ 计算属性 ================
const total = computed(() => todos.value.length)
const Completed = computed(() => todos.value.filter(todo => todo.completed).length)
const Unfinished = computed(() => todos.value.filter(todo => !todo.completed).length)
// 筛选待办事项
const filteredTodos = computed(() => {
  switch (currentFilter.value) {
    case 'completed':
      return todos.value.filter(t => t.completed)
    case 'uncompleted':
      return todos.value.filter(t => !t.completed)
    default:
      return todos.value
  }
})
const searchedTodos = computed(() => {
  const keyword = searchInput.value.trim().toLowerCase()
  if (!keyword) return todos.value
  return filteredTodos.value.filter(t => t.content.toLowerCase().includes(keyword))
})
// ================ 方法 ================

// 添加待办事项
async function handleAdd() {
  try {
    // 校验
    const validContent = validateContent(newContent.value)
    const addContent = createTodo(validContent)
    const res = await post('/todos', addContent)
    // 添加到内存 避免后端数据与内存数据不一致，直接使用后端返回的 Todo 对象
    todos.value.push(res.data)
    localStorage.setItem('todosData', JSON.stringify(todos.value))
    // 清空输入框
    newContent.value = ''
  } catch (error: any) {
    alert('添加失败：' + error.message)
  }
}
// 更新待办事项
async function handleUpdate(todo: Todo) {
  try {
    // 校验
    const updates: UpdateTodo = updateTodo({ completed: todo.completed })
    await patch(`/todos/${todo.id}`, updates)
    // 更新内存
    todos.value = todos.value.map(t => t.id === todo.id ? { ...t, completed: updates.completed ?? false } : t)
    localStorage.setItem('todosData', JSON.stringify(todos.value))
  } catch (error: any) {
    todos.value = todos.value.map(t =>
      t.id === todo.id ? { ...t, completed: !t.completed } : t
    )
    alert(error.message)
  }
}
// 编辑按钮
async function handleEdit(todo: Todo) {
  try {
    //点击弹出编辑弹窗
    const editContent = prompt('请输入新的内容', todo.content)
    // 校验
    if (editContent === null) { return }
    if (editContent.trim() === '') { return alert('请输入新的内容') }
    // 更新数据库
    await patch(`/todos/${todo.id}`, { content: editContent })
    // 更新内存
    todos.value = todos.value.map(t => t.id === todo.id ? { ...t, content: editContent } : t)
    localStorage.setItem('todosData', JSON.stringify(todos.value))
  } catch (error: any) {
    alert('编辑失败：' + error.message)
  }
}
//删除按钮
async function handleDelete(todo: Todo) {
  try {
    // 删除数据库
    await del(`/todos/${todo.id}`)
    // 删除内存
    todos.value = todos.value.filter(t => t.id !== todo.id)
    localStorage.setItem('todosData', JSON.stringify(todos.value))
  } catch (error: any) {
    alert('删除失败：' + error.message)
  }
}
// 搜索按钮
function handleSearch() {
}
// 初始化待办事项列表
async function initTodos() {
  const str = localStorage.getItem('todosData')
  if (str) {
    todos.value = JSON.parse(str)
  } else {
    const response = await get<Todo[]>('/todos')
    todos.value = response.data
    localStorage.setItem('todosData', JSON.stringify(todos.value))
  }
}
onMounted(async () => {
  await initTodos()
})
</script>


<style scoped>
* {
  margin: 0;
  padding: 0;
  text-decoration: none;
  list-style: none;
  box-sizing: border-box;
}

.todolist-title {
  text-align: center;
  padding: 15px 0;
}

.todolist-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.addBtn {
  margin-left: 5px;
  height: 30px;
  width: 50px;
  border: none;
  background-color: rgb(35, 189, 94);
  color: #fff;
  border-radius: 5px;
}


.todolist-form form {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.todolist-form form>div {
  display: flex;
  align-items: flex-start;
}

.todolist-container {
  padding: 15px 0;
}

.filter-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.filter-input label {
  margin-right: 5px;
  width: 100px;
  border: 1px solid black;
}

.todolist-list {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  gap: 15px;
}

.todo-item {
  width: 220px;
  border-radius: 5px;
  border-top-right-radius: 0;
  padding: 5px;
  background-color: #fff493;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: space-between;
  min-height: 100px;
}

.item-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}
</style>
