<template>
  <!-- v-model是双向绑定 ,父子通信，父传给子数据，子触发父亲的事件-->
  <el-dialog
  :title="isEdit ? '编辑文章': '新增文章'"
  v-model="dialogVisible"
  width="50%"
  >
<!-- 因为 el-dialog 的 v-model 会双向读写——用户点 X 关闭弹窗时，el-dialog 内部会把绑定的值设为false -->
  <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
    <el-form-item label="文章标题" prop="title">
      <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable></el-input>
    </el-form-item>
    <el-form-item label="所属分类" prop="categoryId">
      <el-select v-model="formData.categoryId" placeholder="请选择分类">
        <el-option
          v-for="item in props.categories"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="文章摘要" prop="summary">
      <el-input v-model="formData.summary" type="textarea" placeholder="请输入文章摘要(可选)" maxlength="200" show-word-limit :rows="4"></el-input>
    </el-form-item>
    <!-- prop="tags" 用于表单验证,校验规则里面的字段名 -->
    <el-form-item label="标签" prop="tags">
      <!-- reactive 允许动态添加属性不会报错 -->
      <el-select v-model="formData.tagArray" placeholder="请输入文章标签(逗号分隔)" multiple filterable allow-create style="width: 100%;">
        <el-option
          v-for="tag in commonTags"
          :key="tag"
          :label="tag"
          :value="tag"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="封面图片" >
      <div class="cover-upload">
        <el-upload
          class="avatar-uploader"
          action="#"
          :before-upload="beforeUpload"
          :http-request="handleUploadRequest"
          :show-file-list="false"
          accept="image/*"
        >
        <!-- :show-file-list="false"不显示上传的列表 -->
          <div v-if="!imgUrl" class="cover-placeholder">
            <p>点击上传封面图片</p>
          </div>
          <img v-else :src="imgUrl" class="cover-image" alt="封面图片"/>
        </el-upload>
        <div v-if="imgUrl" class="cover-remove">
          <el-button type="danger" size="small" @click="handleRemove">移除封面</el-button>
        </div>
      </div> 
    </el-form-item>
    <!-- 富文本编辑器 -->
     <el-form-item label="文章内容" prop="content">
      <RichTextEditor 
            v-model="formData.content"
            placeholder="请输入文章内容,支持富文本格式\n\n可以抵用加粗、斜体、列表、链接等格式来丰富文章内容"
            :maxCharCount="5000"
            @change = "handleContentChange"
            @created="handleEditorCreated"
            min-height="400px"
            />
    </el-form-item>
  </el-form>
  <div>
    <h3>内容预览</h3>
    <!-- v-html 是把字符串当作 HTML 直接渲染到页面上 -->
    <div v-html="formData.content"></div>
  </div>
  <!-- 底部的按钮 -->
   <template #footer>
    <el-button @click="btnPreview = !btnPreview">{{ btnPreview ? '隐藏预览' : '预览效果'}}</el-button>
    <el-button @click="handleClose">取消</el-button>
    <el-button @click="handleSubmit" :loading="loading" type="primary">{{ isEdit ? '更新文章': '创建文章' }}</el-button>
   </template>
  </el-dialog>
</template>

<script setup>
import { computed, reactive, ref, nextTick, watch } from "vue"
import { ElMessage } from "element-plus"
import { uploadFile, createArticle, updateArticle} from "../api/admin"
import { fileBaseUrl } from "../config/index"
import RichTextEditor from "./RichTextEditor.vue"
// 父亲传给儿子的数据
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  categories: {
    type:Array,
    default:()=> []
  },
  article: {
    type:Object,
    default: null
  }

})

const emit = defineEmits(['update:modelValue', 'success'])

const dialogVisible = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})

//  props.article === null || props.article === undefined? undefined: props.article.id  ?. — 可选链操作符
// !! — 双重否定，转布尔值
const isEdit = computed(() => !!props.article?.id)

// 监听编辑数据
/*  考虑这个时间线：

  页面加载 → ArticleDialog 组件创建 → props.article = null（还没点编辑）
                                     ↓
                               formData 全是空字符串
                                     ↓
         用户点「编辑」→ 调接口拿到数据 → props.article = 文章对象
                                     ↓
                             这个时候组件已经活好久了
                             如果不 watch，它根本感知不到 article 变了

  不用 watch 的话，props.article 的变化就是石沉大海，formData 永远不会被填进去。 */
watch(() => props.article, (newVal) => {
  if(newVal) {
     nextTick( () => {
    Object.assign(formData,newVal)
    // 使用现有ID
    businessId.value = newVal.id
    // 封面url
    imgUrl.value = fileBaseUrl + newVal.coverImage
  } ) 
  }
})

const handleClose = () => {
  // 重置表单
  formRef.value.resetFields()
  // 重置ID
  businessId.value = null
  // 重置标签
  formData.tagArray = []
  // 重置图片和数据
  handleRemove()
  emit('update:modelValue', false)
  // dialogVisible.value = false
}

// 表单数据
const formData = reactive({
    "title": "",
    "content": "",
    "coverImage": "",
    "categoryId": 1,
    "summary": "",
    "tags": "",
    "id": ""
})

const rules = reactive({
  title:[{required:true, message:"请输入文章的标题", trigger:"blur"},
        {max:200, message:"文章标题最多200个字符", trigger:"blur"}],
  categoryId:[{required:true, message:"请选择文章的分类", trigger:"change"}],
  content: [
    {required:true, message:"请输入文章的内容", trigger:"blur"},
    {max:5000, message:"文章标题最多5000个字符", trigger:"blur"}
  ],
})

const commonTags = [
  '情绪管理', '焦虑', '抑郁', '压力', '睡眠', 
  '冥想', '正念', '放松', '心理健康', '自我成长',
  '人际关系', '工作压力', '学习方法', '生活技巧'
]

const imgUrl = ref("")
// 上传
const beforeUpload = (file) => {
//  针对上传的文件进行校验，比如文件类型、大小等
  const isImage = file.type.startsWith('image/');
  const isLt5M = file.size / 1024 / 1024 < 5;
  if (!isImage) {
    ElMessage.error('上传封面图片，请选择图片文件');
    return false;
  }
  if (!isLt5M) {
    ElMessage.error('上传的图片大小不能超过5MB');
    return false;
  }
  return true;
  // 只有返回true，才会继续上传流程，返回false会停止上传
}
// 把上传后的图片发送给后端的接口逻辑：1.定义接口 2.在handleUploadRequest里调用接口 3.拿到接口返回的图片URL，赋值给imgUrl
// {file}是el-upload组件传过来的参数，包含了上传的文件信息,组件库传来的是一个对象，里面有file属性，包含了上传的文件信息，因此需要解构

const businessId = ref(null)
const handleUploadRequest = async ({file}) => {
  //UUID生成唯一的文件名，避免文件名冲突
   businessId.value = crypto.randomUUID()
  const fileRes = await uploadFile(file, {
    businessId: businessId.value,
  });
  // 拼接完整的图片地址
  imgUrl.value = fileBaseUrl + fileRes.filePath
  // 把图片地址赋值给表单数据的coverImage字段，后续
  formData.coverImage = fileRes.filePath
}
const handleRemove = () => {
  imgUrl.value = ""
  formData.coverImage = ""
}

// 富文本
// 与v-model的作用差不多
const handleContentChange = (data) => {
  formData.content = data.html
}

// —v-model 的职责是"监听变化、双向同步"，不是"初始化填充"
// 而且在富文本编辑器中，只能是编辑器里面的数据传回给formData，反之不可以
const editorInstance = ref(null)
const handleEditorCreated = (editor) => {
   // 1. 保存编辑器实例，方便后续在其他地方调用 editor 的方法
  editorInstance.value = editor
  if(formData.content && editor) {
    nextTick(() => {
    editor.setHtml(formData.content)
  })
}}

const btnPreview = ref(false)

// loading,提交
const formRef = ref()
const loading = ref(false)

const handleSubmit = () => {
  formRef.value.validate((valid, fields) => {
    if(valid) {
      //  如果校验通过，把 loading 设为 true，通常用来禁用提交按钮或显示加载效果，防止重复提交。
      loading.value = true
    
    console.log(formData,'FormData')
    // 对数据进行处理
    // 因为组件里面传回的tag是一个数组，而传回后端的需要是字符串格式的
    const submitData = {
      ...formData,
      tags: formData.tagArray.join(',')
    }
    delete submitData.tagArray

    if(!isEdit.value) {
      submitData.id = businessId.value
       createArticle(submitData).then(res => {
      loading.value = false
      emit('success')
    })
    } else {
      updateArticle(props.article.id, submitData).then(res => {
        loading.value = false
        emit('success')
      })
    }
   }
  }
)}

</script>

<style lang="scss" scoped>
.cover-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 120px;
  color: #8b949c;
  background-color: #f6f8fa;
}
.cover-image {
  width: 200px;
  height: 120px;
  display: block;
  //   inline 元素按文字基线对齐，图片底部和容器底部之间会留出"下伸线"的间隙：
}
</style>