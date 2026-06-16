<template>
   <div class="backend-layout">
    <!-- 左边区域 -->
    <el-container class="main-container">
      <Sidebar></Sidebar>
      <el-container>
        <!-- 头部区域 -->
        <el-header> 
          <Navbar></Navbar>
        </el-header>
        <el-main class="main-content">
          <router-view class="content-container"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>


<script setup>
import Sidebar from './Sidebar.vue'
import Navbar from './Navbar.vue'




</script>


<style lang="scss" scoped>
.backend-layout {
  height: 100vh;
  .el-header {
    // el-header组件默认高度是64px，设置为74px
    height: 74px !important;
  }
  .main-container {
    // 继承父亲的高度
    height: 100%;
    .content-container {
      padding: 20px;
      background-color: #fff;
      min-height: calc(100% - 74px);
    }
  }
}
</style>