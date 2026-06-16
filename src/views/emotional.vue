<template>
  <div>
   <PageHead title="情绪日志"></PageHead>
   <TableSearch :formitems="formItems"></TableSearch>
  </div>
</template>

<script setup>
import PageHead from '../components/PageHead.vue';
import TableSearch from '../components/TableSearch.vue';
const formItems = [
  // prop是prop = formData 里这个字段叫啥名字
  { type: 'input', label: '用户ID', prop: 'title', placeholder: '请输入文章标题' },
 
  { type: 'select', label: '状态', prop: 'status', placeholder: '请输入文章内容', options: [{
    label: '草稿',
    value: '0'
  },{
    label: '已发布',
    value: '1'
  },{
    label: '已下线',
    value: '2'
  }
]},

];
</script>