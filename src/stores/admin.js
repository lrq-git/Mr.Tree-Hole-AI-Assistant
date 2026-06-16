import { defineStore } from 'pinia'
import { ref } from 'vue'
// 实现兄弟组件之间的通信，父子组件之间的通信也可以使用这个状态管理库
// 定义全局的状态，可以实现展开折叠的功能
export const useAdminStore = defineStore('admin', () => {
  // 组合式API
  const isCollapse = ref(false)
  // 定义一个方法，改变状态
  const toggleCollapse = () => {
    isCollapse.value = !isCollapse.value
  }
  // 返回状态和方法
  return {
    isCollapse,
    toggleCollapse
  }
})