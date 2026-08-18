// Pick 需要的字段
// Omit 排除的字段
// Partial 部分字段可选 可以传递部分字段，其他字段默认值为 undefined
// Required 所有字段必填 不能传递部分字段
// Record 定义对象的键值对类型

import type { Update } from "vite"

// @types/todos.ts
export interface Todo {
    id: string
    content: string
    completed: boolean
    createdAt: string
}

// 创建待办事项 只能传递 content 字段，其他字段自动创建
export type CreateTodo = Pick<Todo, 'content'>
// 更新待办事项 只能传递 content，completed 字段
export type UpdateTodo = Partial<Pick<Todo, 'content' | 'completed'>>
// 查询待办事项 所有字段都可选
export type QueryTodo = Partial<Omit<Todo,'id'>>
// 批量操作
export type BatchUpdateTodo = {
    ids:string[]
    updates:UpdateTodo
}

// 校验函数
export function validateContent(content:string):string{
    const trimmed = content.trim()
    if(!trimmed){
        throw new Error('内容不能为空！')
    }
    if(trimmed.length> 500){
        throw new Error('内容不能超过500个字符')
    }
    return trimmed
}

// 工厂函数 实现默认值
export function createTodo(content: string): Todo {
    const validContent = validateContent(content)

    return {
        id: crypto.randomUUID(),
        content: validContent,
        completed: false,
        createdAt: new Date().toISOString()
    }
}

// 从 JSON 创建（用于从 localStorage 或 API 恢复）
export function createTodoFromJSON(data: Partial<Todo>): Todo {
  return {
    id: data.id ?? crypto.randomUUID(),
    content: data.content ?? '',
    completed: data.completed ?? false,
    createdAt: data.createdAt ?? new Date().toISOString()
  }
}

export function updateTodo(updates: UpdateTodo): UpdateTodo {
    const result:UpdateTodo = {}
    if(updates.content !== undefined){
        result.content = validateContent(updates.content)
    }
    if(updates.completed !== undefined){
        result.completed = updates.completed
    }
    return result
}