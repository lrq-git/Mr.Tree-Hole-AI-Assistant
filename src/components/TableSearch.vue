<template>
  <el-form ref="ruleFormRef" :model="formData">
    <!-- 实现响应式布局:栅格布局 -->
    <el-row :gutter="24">
      <template v-for="item in formItemAttrs" :key="item.prop">
        <!-- 把对象的属性批量绑在上面 -->
        <el-col v-bind="item.col">
          <el-form-item :label="item.label" :prop="item.prop">
        <!-- 'el-input' 对应的是 Element Plus 的输入框组件 -->
         <!-- 如果不添加v-model,则输入框无法输入 -->
        <component  :is="isType(item.type)" :placeholder="item.placeholder" v-model="formData[item.prop]">
          <template v-if="item.type === 'select'" >
            <el-option label="全部" value=""></el-option>
            <el-option v-for="option in item.options" :key="option.value" :label="option.label" :value="option.value" />
          </template>
        </component>
          </el-form-item>
        </el-col>
      
    </template>
    </el-row>
    <el-row>
    <!-- 按钮 -->
     <!-- 子组件发生点击事件，触发父组件的方法 -->
     <el-button type="primary" @click="handleSearch">查询</el-button>
     <el-button  @click="handleReset(ruleFormRef)">重置</el-button>
    </el-row>
    

  </el-form>
</template>

<script setup>
import { inputEmits } from 'element-plus';
import { reactive, ref, computed } from 'vue';
// 定义props，接收父组件传递的参数
const props = defineProps({
  formItems: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['search']);

// 要对父传给子的数据进行处理的时候，可以使用计算属性 computed 来处理数据因为要保持响应式，所以不能直接修改父组件传递的参数，而是通过计算属性来处理数据，保持响应式的特性。
const formItemAttrs =  computed(() => {
  // 从 props 对象中解构出 formItems 属性,创建一个局部变量 formItems,此时formItems 没有响应式了，但是放在computed中就可以保持响应式了。
  const {formItems} = props
  // forEach 方法遍历 formItems 数组中的每个元素 item,对每个元素进行处理
  formItems.forEach(item => {
    // 给每个表单项添加一个响应式属性
    item.col = {xs: 24, sm: 12, md:8, lg: 6, xl: 6}
  })
  return formItems;
})

// 表单数据
const ruleFormRef = ref();
const formData = reactive({});
const isType = (type) => {
  return {
    input: 'el-input',
    select: 'el-select'
  }[type];
}

// 子传给父组件的方法
const handleSearch = () => {
  emit('search', formData);
}
const handleReset = (formEl) => {
  // 重置表单数据
  if(!formEl) return
  formEl.resetFields();
  emit('search', formData);
}
</script>