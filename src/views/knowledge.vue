<template>
  <div>
    <PageHead title="知识文章">
      <!-- #buttons是v-slot的语法糖 -->
      <template #buttons>
        <el-button @click="handelEdit({})" type="primary">新增</el-button>
      </template>
    </PageHead>
    <!-- 父组件要传给子组件参数 -->
    <TableSearch :formItems="formItems" @search="handleSearch" />
    <el-table :data="tableData" style="width:100%; margin-top: 25px;">
      <!--  table里面如果要全部宽度占满，就要其中一个的宽度不要设置-->
      <el-table-column label="文章标题" fixed="left" width="450">
        <template #default="scope">
          <div style="display: flex; align-items: center;">
            <el-icon><timer></timer></el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
       <el-table-column label="分类" width="200">
        <template #default="scope">
          <div style="display: flex; align-items: center;">
            <el-icon><timer></timer></el-icon>
            <span>{{categoryMap[scope.row.categoryId] }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" label="作者" width="150"/>
      <el-table-column prop="readCount" label="阅读量" width="150"/>
      <el-table-column prop="updatedAt" label="发布时间" width="150"/>
      <el-table-column label="操作" width="240" fixed="right">
        <!-- v-slot:default表示默认插槽 ，从父组件传递过来的数据对象，被命名为 scope-->
        <template #default="scope">
          <!-- text 是 Element Plus 的按钮类型之一，让它只显示文字，没有背景和边框，看起来像链接 -->
          <el-button @click="handelEdit(scope.row)" text type="primary">编辑</el-button>
          <el-button @click="handlePublish(scope.row)" v-if="scope.row.status === 0 || scope.row.status === 2" text type="success">发布</el-button>
          <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status === 1" text type="warning">下线</el-button>
          <el-button @click="handleDelete(scope.row)" text type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页的组件 -->
    <el-pagination layout="prev, pager, next" 
    style="margin-top: 25px;"
    :total="pagination.total" 
    :page-size="pagination.size"
    @current-change="handleChange"
    />
    <!-- 如果是子传给父参数，就通过方法来传,方法：先在父组件里面写方法，
        如果是父传给子参数， -->
    <ArticleDialog v-model:modelValue="dialogVisible" :article="currentArticle" :categories="categories" @success="handleSuccess"></ArticleDialog>
  </div>
</template>
<script setup >
// 生命周期
import { onMounted, reactive,ref} from 'vue';
// 引入子组件
import PageHead from '../components/PageHead.vue';
import TableSearch from '../components/TableSearch.vue';
import { categoryTree, articlePage, getArticleDetail, changeArticleStatus, deleteArticle } from '../api/admin';
import ArticleDialog from '../components/ArticleDialog.vue';
import { ElMessageBox, ElMessage } from 'element-plus';
const formItems = [
  // prop是prop = formData 里这个字段叫啥名字
  { type: 'input', label: '文章标题', prop: 'title', placeholder: '请输入文章标题' },
  { type: 'select', label: '文章分类', prop: 'categoryId', placeholder: '请选择文章分类', options:[]},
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
// 分页参数
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0
})

const handleSearch = async (formData) => {
  console.log(formData,"查询参数")

  // 将分页参数和业务参数合在一起
  const params = {
    ...pagination,
    ...formData
  }
//  const data = await articlePage(params),得到的data是一个对象，里面有recods、total等属性
// 进行解构赋值，拿到recods和total
  const { records, total } = await articlePage(params)
  tableData.value = records
  pagination.total = total
}
const handleChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}

// 分类的映射
const categoryMap = reactive({})

// 分类列表
const categories = ref([]) 

// 列表数据
const tableData = ref([])

// 新增和编辑
const dialogVisible = ref(false)
const currentArticle = ref(null)
const handleSuccess= () =>{
  // 取消弹窗
  dialogVisible.value = false
  // 刷新列表
  handleSearch()
}
// 编辑数据：1.在父组件中得到数据，然后将数据传递给子组件
const handelEdit = (row) => {
  if(!row.id) {
    // 新增
    // 要重新传一下值
    currentArticle.value = null
    dialogVisible.value = true
  } else {
    // 编辑
    getArticleDetail(row.id).then(res => {
  console.log(res, '编辑参数')
  currentArticle.value = res
  // 打开弹窗
  dialogVisible.value = true
  }
)
  }
}

// 发布
const handlePublish= row => {
  ElMessageBox.confirm(
    `确认发布文章${row.title}吗？`,
    '确认',
    {
      confirmButtonText: "确认发布",
      cancelButtonText: '取消',
      type: 'info'
    }
  ).then(() => {
    changeArticleStatus(row.id, {status:1}).then(res => {
      ElMessage.success('发布成功')
      handleSearch()
    })
  })
}
const handleUnpublish= row => {
  ElMessageBox.confirm(
    `确认下线文章${row.title}吗？`,
    '确认',
    {
      confirmButtonText: "确认下线",
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    changeArticleStatus(row.id, {status:2}).then(res => {
      ElMessage.success('下线成功')
      handleSearch()
    })
  })
}

const handleDelete = (row) => {
   ElMessageBox.confirm(
    `确认删除文章${row.title}吗？`,
    '确认',
    {
      confirmButtonText: "确认删除",
      cancelButtonText: '取消',
      type: 'danger'
    }
  ).then(() => {
    deleteArticle(row.id).then(res => {
      ElMessage.success('删除成功')
      handleSearch()
    })
  })
}

// 页面加载完去拿分类的数据
/* onMounted(() => {
  categoryTree().then(data => {
    console.log(data, "分类树")
  })
}) */
// 同步化写法
// 网络请求之所以必须要异步，原因只有一个：为了防止网页“死锁卡住”，不给用户带来“全屏死机”的恶劣体验
// map() —— 华丽的变身大师（一一映射，加工厂）核心语义：“把原数组的每一项拿出来加工，然后吐出一个全自动组成的新数组。”特点：原数组绝对不会被改变。它要求大括号里必须写 return，返回的新数组长度和原数组一模一样。
onMounted(async() => {
  const data = await categoryTree()
  categories.value =  data.map(item => {
    categoryMap[item.id] = item.categoryName
    return {
      label: item.categoryName,
      value: item.id
    }
  })
console.log(categories.value)
  formItems[1].options = categories.value

  // 获取列表
  handleSearch()
})
</script>