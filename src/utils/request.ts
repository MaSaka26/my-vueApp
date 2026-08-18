// src/utils/request.js
// 封装http请求模块

import axios from 'axios'
import { type AxiosRequestConfig } from 'axios'
export const http = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 5000
})

//GET
export const get =<T = any> (url:string,config?:AxiosRequestConfig)=>{
    return http.get<T>(url,config)
}

//POST
export const post =<T = any> (url:string,data?:any,config?:AxiosRequestConfig)=>{
    return http.post<T>(url,data,config)
}

// PATCH
export const patch =<T = any> (url:string,data?:any,config?:AxiosRequestConfig)=>{
    return http.patch<T>(url,data,config)
} 
// DELETE
export const del =<T = any> (url:string,config?:AxiosRequestConfig)=>{
    return http.delete<T>(url,config)
} 

export default http