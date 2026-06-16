<template>
  <el-aside :width="isCollapse ? '64px' : '264px'">
     <el-menu
        :collapse="isCollapse"
        :collapse-transition="false"
        default-active="2"
        class="menu-style"
      >
      <!-- 标题 -->
       <div class="brand">
        <el-image style="width: 50px; height: 50px; margin-right: 10px;" :src="iconUrl"></el-image>
        <div v-show="!isCollapse" class="info-card">
          <h1 class="brand-title">树洞先生AI助手</h1>
          <p class="brand-subtitle">管理后台</p>
        </div>
       </div>
        <!-- 菜单项由router来决定 -->
        <el-menu-item @click="selectMenu" v-for="item in router.options.routes[1].children" :key="item.path" :index="item.path">
          <el-icon>
            <!-- 使用动态组件 -->
            <component :is="item.meta.icon"/>
          </el-icon>
          <span>{{ item.meta.title }}</span>
        </el-menu-item>
      </el-menu>  
  </el-aside>
</template>
<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAdminStore } from '../stores/admin';

const router = useRouter();


// 引入图片,new URL(相对路径, 基准路径)：这个原生 API 的作用是查地图。它以你当前的文件位置为起点，顺着相对路径去找，拼接出一个完整的图片绝对网络地址。.href：提取出拼接好的最终字符串网址
const iconUrl = new URL('../assets/images/机器人.png', import.meta.url).href;

// 计算属性，监听pinia中isCollapse的变化
const isCollapse = computed(() => useAdminStore().isCollapse);

// event是点击事件的事件对象，包含了点击事件的相关信息，比如点击的元素、鼠标位置等。通过这个对象，你可以获取到用户点击了哪个菜单项，从而进行相应的处理，比如导航到对应的页面。
// console.log(router)
const selectMenu = (event) => {
  console.log(event);
  const currentRoute = router.options.routes[1]//当前路由(后端路由)
  router.push(`${currentRoute.path}/${event.index}`)
}
</script>

<!-- 样式隔离:scoped(不同组件里面的样式名字可以写成相同的) -->
<style scoped lang="scss">
.menu-style {
  height: 100%;
  .brand {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background-color: #fff;
  border-bottom: 1px solid #e5e7eb;
  .info-card {
    .brand-title {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 5px;
      color: #1f2937;
    }
    .brand-subtitle {
      font-size: 14px;
      color: #6b7280;
    }
  }
}
}



</style>