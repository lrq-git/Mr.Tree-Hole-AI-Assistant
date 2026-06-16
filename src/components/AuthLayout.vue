<template>
  <div class="auth-layout">
    <div class="left-section">
      <div class="content">
        <h2 class="title">树洞先生AI助手</h2>
        <p class="text">每个深夜，每个焦虑的时刻，我们都在这里，不必独自承受，让心与心的链接温暖每一天</p>
        <div class="robot">
          <el-image  style="width: 90px; height: 90px;" :src="iconUrl" alt="树洞先生AI助手"></el-image>
        </div>
      </div>
    </div>
    <div class="right-section">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>

const iconUrl = new URL('@/assets/images/robot-fill.png', import.meta.url).href

</script>
<style scoped lang="scss">
.auth-layout {
    display: flex;
    .left-section {
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;/* 每个子盒子平分剩余空间 */
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        height: 100vh;
        .content {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            .title {
                margin-bottom: 20px;
                font-size: 40px;
                font-weight: bold;
                color: #fff;
            }
            .text {
                margin-bottom: 20px;
                width: 460px;
                font-size: 20px;
                color: #fff;
                text-align: center;
                // 让元素的内敛内容水平居中
            }
            .robot {
                display: flex;
                // 让图片进行居中
                justify-content: center;
                align-items: center;
                // 实现圆形容器
                width: 160px;
                height: 160px;
                border-radius: 50%;
                border: 2px solid rgba(255, 255, 255, 0.2);
                background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1),inset 0 1px 0 rgba(255, 255, 255, 0.3);
            }
        }
    }
    .right-section {
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        height: 100vh;
        background-color: #fff;
    }
}

</style>