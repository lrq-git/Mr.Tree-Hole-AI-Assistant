<template>
  <div>
    <PageHead title="咨询记录"></PageHead>
    <!-- :data="tableData" 就是告诉 Element Plus 的表格组件："用这个数组来渲染表格行" -->
    <el-table :data="tableData" style="width: 100%">
      <!-- prop 只能做最简单的字符串渲染——直接取字段值塞进单元格。当你需要插入组件（比如<el-avatar>）、自定义样式、条件渲染等复杂内容时，就要用 <template> 自定义插槽 -->
      <el-table-column label="会话ID" width="100">
        <template #default="scope">
          <el-avatar >{{ scope.row.userNickname }}</el-avatar>
        </template>
      </el-table-column>
       <el-table-column label="情绪日志">
        <template #default="scope">
          <!--  所以 scope.row 就是 tableData 数组里当前正在渲染的那一行 -->
          <div class="session-title">{{ scope.row.sessionTitle }}</div>
          <div class="session-preview">{{ scope.row.lastMessageContent }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="messageCount" label="消息树" width="100"></el-table-column>
      <el-table-column prop="lastMessageTime" label="时间" width="100"></el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="scope">
          <el-button type="primary" text @click="viewSessionDetail(scope.row)">详情</el-button>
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
   
    <!-- 弹窗 -->
     <el-dialog 
        v-model="showDetailDialog"
        title="咨询会话详情"
        width="70%"
        :close-on-click-modal="false"
     >
      <div class="session-detail">
        <div class="detail-header">
          <div class="detail-row">
            <div class="detail-label">用户：</div>
            <div class="detail-value">{{ sessionDetail.userNickname }}</div>
          </div>
           <div class="detail-row">
            <div class="detail-label">开始时间：</div>
            <div class="detail-value">{{ sessionDetail.startedAt }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">消息树：</div>
            <div class="detail-value">{{ sessionDetail.messageCount }}</div>
          </div>
        </div>
        <div class="messages-container">
          <div class="messages-header">
            <h4>对话记录</h4>
          </div>
          <div class="messages-list" v-loading="loadingMessages">
            <div v-for="message in sessionMessage" :key="message.id" class="message-item" :class="message.senderType === 1 ? 'user-message' : 'ai-message'">
              <div class="message-header">
                <span class="sender">{{ message.senderType === 1 ? "用户": "AI助手" }}</span>
                <span class="time">{{ message.createdAt }}</span>
              </div>
              <div class="message-content">{{ message.content }}</div>
           </div>
          </div>
          </div>
      </div>
      <template #footer>
        <el-button @click="showDetailDialog = false">关闭</el-button>
      </template>
     </el-dialog>
  </div>
</template>

<script setup>
import {onMounted, ref, reactive} from 'vue'
import PageHead from '@/components/PageHead.vue'
import {getConsultationPage, getSessionDetail} from '@/api/admin.js'

/* 能用 ref 就用 ref, 任何类型都能用
  - .value 读写，模板里自动解包不用 .value
  - 可以整个替换：list.value = newList
  - 解构不会丢失响应式（搭配 toRefs） 
   什么时候用 reactive？
  只能用于对象/数组，不能用于基本类型
  - 不需要 .value，直接 form.name
  - 不能整个替换：form = newForm 会丢失响应式
  - 解构会丢失响应式，必须用 toRefs 补救
  实际上很少。唯一比较自然的场景是表单对象*/
const tableData = ref([])

const pagination = reactive({
  currentPage:1,
  size:10,
  total:0
})

// 会话详情
const sessionDetail = ref({})
const sessionMessage = ref([])
const loadingMessages = ref(false)
const viewSessionDetail = (row) => {
  loadingMessages.value = true
   showDetailDialog.value = true
  getSessionDetail(row.id).then(res =>{
    loadingMessages.value = false
    // 不知道返回的是什么结构，就clg
    sessionMessage.value = res
    // 获取列表的信息
    sessionDetail.value = row
    
  })
  
}
const handleChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}

const handleSearch = () => {
  getConsultationPage(pagination).then(res => {
    // data就是res
    const { records, total} = res
    tableData.value = records
    pagination.total = total
  })
}

// 详情
const showDetailDialog = ref(false)
onMounted(() => {
  handleSearch()
})
</script>

<style lang="scss" scoped>
.session-title {
    font-weight: 500;
    color: #333;
    margin-bottom: 4px;
  }
  .session-preview {
    font-size: 13px;
    color: #666;
    margin-bottom: 4px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .session-detail {
    max-height: 70vh;
    overflow-y: auto;
    .detail-header {
      margin-bottom: 20px;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }

    .detail-row {
      display: flex;
      align-items: center;
      margin-bottom: 8px;
      :last-child {
        margin-bottom: 0;
      }
      .detail-label {
        font-weight: 500;
        color: #495057;
        min-width: 80px;
        margin-right: 8px;
      }

      .detail-value {
        color: #333;
      }
    }
  }
  .messages-container {
    margin-top: 20px;
    .messages-header {
      margin-bottom: 16px;
      h4 {
        margin: 0;
        color: #333;
        font-size: 16px;
        font-weight: 500;
      }
    }
    .messages-list {
      max-height: 400px;
      overflow-y: auto;
      border: 1px solid #e9ecef;
      border-radius: 8px;
      padding: 16px;
      background: #fff;
      .message-item {
        margin-bottom: 12px;
        padding: 12px;
        border-radius: 8px;
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        :last-child {
          margin-bottom: 0;
        }
        &.user-message {
          background: #e8f4fd;
        }

        &.ai-message {
          background: #f0f9f0;
        }
      }
      .message-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        .sender {
          font-weight: 500;
          color: #333;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .time {
          font-size: 12px;
          color: #999;
        }

        .message-content {
          color: #333;
          line-height: 1.6;
          white-space: pre-wrap;
          margin-top: 8px;
          font-size: 14px;
        }
      }
    }
  }

</style>
