import axios from 'axios'
import { ElMessage } from 'element-plus'
// 创建axios实例
const service = axios.create({
  baseURL: '/api',//请求的前缀
  timeout: 5000,//超时时间
}
)
// 请求拦截器:里面会传两个函数（前端传数据给后端）
service.interceptors.request.use(
  (config) => {
  // 在发送请求之前做：例如请求头添加token
  const token = localStorage.getItem('token')
  if(token) {
    config.headers['token'] = token
  }
    return config
  },
  (error) => {
// 在请求错误做些什么
  return Promise.reject(error)
  }
)

// 响应拦截器（后端传数据给前端）
service.interceptors.response.use(
  (response) => {
    const {data, config} = response
    const code = String(data.code)
    // 处理业务状态码
    if(code === '200') {
      return data.data
    }
    if(code === '-1') {
      if(!config.url?.includes('/login')) {
        ElMessage.error(data.msg || '登录过期，请重新登录')
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        window.location.href = '/auth/login'
        return Promise.reject(data.msg || '登录过期')
      }
      ElMessage.error(data.msg || '登录错误，请重新登录')
      return Promise.reject(data.msg || '登录失败')
    }
    ElMessage.error(data.msg || '请求失败')
    return Promise.reject(data.msg || '请求失败')
  },
  (error) => {
    return Promise.reject(error)
  }
)
export default service