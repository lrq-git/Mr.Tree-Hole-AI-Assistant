<template>
  <div class="page-head">
    <p class="page-title">{{ props.title }}</p>
    <div class="action-btn">
      <slot name="buttons"></slot>
    </div>
  </div>
</template>

<script setup>
// 父传子
const props = defineProps({
  title: String,
  default: '页面标题'
})

</script>

<style scoped lang="scss">
.page-head {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .page-title {
    font-size: 24px;
    font-weight: bold;
    color: #1f2937;
  }
}
</style>