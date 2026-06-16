
<template>
  <div class="navbar">
    <div class="flex-box">
      <!-- 图标按钮 -->
      <el-button @click="handleCollapse">
        <el-icon><Expand /></el-icon>
      </el-button>
      <p class="page-title">{{ route.meta.title }}</p>
    </div>
    <div class="flex-box">
    <!-- 下拉菜单组件 -->
     <el-dropdown @command="handleCommand">
      <div class="flex-box">
        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"></el-avatar>
        <p class="user-name">admin</p>
        <el-icon><ArrowDown /></el-icon>
      </div>
      <!-- 具名插槽，这里是父组件，传结构到子组件中 -->
      <template #dropdown>
        <el-dropdown-menu>
          <!-- 下拉菜单项,command="logout"是点击的标识 -->
          <el-dropdown-item command="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
     </el-dropdown>
    </div>
    
  </div>
</template>
<script setup>
// 拿到pinia暴露的方法
import { useAdminStore } from '@/stores/admin';
// 通过获取路由信息来改变导航栏的题目,useRouter:可以拿到实例，useRoute可以拿到对象
import { useRouter, useRoute} from 'vue-router';
import { ElMessageBox } from 'element-plus';
import {logout} from '@/api/admin'

/* useRoute() 是 Vue Router 提供的响应式 API，它返回的是当前激活的路由对象，始终和地址栏同步。你切换到哪个页面，route
  就自动变成哪个页面的路由信息，所以 route.meta.title 读到的就是当前页面的标题 */
const router = useRouter()
const route = useRoute()

const handleCommand = (command) => {
  if (command === 'logout') {
    // 处理退出登录的逻辑
  
    // 这里可以添加实际的退出登录逻辑，例如清除用户数据、跳转到登录页等
    ElMessageBox.confirm('确定退出登录吗？', '提示', {
      confirmButtonText:'确定',
      cancelButtonText:'取消',
      type:'warning'
    }).then(() => {
      // 确认退出登录
      logout().then(() => {
        // 清除缓存
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        // 跳转登录页
        router.push('/auth/login')
      })
    })
  }
};

const handleCollapse = () => {
  // useAdminStore()调用以后就可以获得实例
  useAdminStore().toggleCollapse();
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 100%;
  display: flex;
  justify-content: space-between;//元素贴两边，中间空出来
  align-items: center;//垂直居中
  padding: 0 20px;
  background-color: white;
  box-shadow: 0 1px 4px rgba(0, 22, 041, 0.08);
  border: 1px solid #e5e7eb;
  .flex-box {
  display: flex;
  justify-content: center;// 水平居中
  align-items: center;
}
}
.flex-box {
  display: flex;
  justify-content: center;// 水平居中
  align-items: center;
}
.page-title {
  font-size: 26px;
  font-weight: bold;
  margin-left: 20px;
  color: #1f2937;
}

</style>
