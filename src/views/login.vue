<template>
  <div class="container">
    <div class="title">
      <div class="back-home">
        <el-icon><Back/></el-icon>
        <span>返回首页</span>
      </div>
      <div class="title-text">
        <h2>登录您的账户</h2>
        <p>请输入您的登录信息</p>
      </div>
    </div>
    <div class="form-container">
      <el-form
      ref="ruleFormRef"
      :model="formData"
      :rules="rules"
      label-position="top"
      >
        <el-form-item label="用户名或邮箱" prop="username">
          <el-input placeholder="请输入用户名" size="large" v-model="formData.username"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input type="password" placeholder="请输入密码" size="large" v-model="formData.password" show-password></el-input>
        </el-form-item>
        <el-button type="primary" size="large" class="btn" @click="submitForm(ruleFormRef)">登录</el-button>
      </el-form>
      <div class="footer">
        <span>没有账户？</span>
        <router-link to="/auth/register">立即注册</router-link>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { login } from '../api/admin';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';

const ruleFormRef = ref()
const router = useRouter()
const formData = reactive({
  username: '',
  password: ''
})
const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
})
const submitForm = (formEl) => {
  if (!formEl) return;
  formEl.validate((valid, fields) => {
    if (valid) {
      login(formData).then(data => {
        console.log('登录返回数据:', data)
        if(!data.token) {
          console.error("登录失败，缺少token")
          ElMessage.error('登录失败，请检查用户名和密码')
          return
        }
        localStorage.setItem('token', data.token)
        localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
        console.log('用户类型:', data.userInfo.usertype)

        if(data.userInfo.userType == 2) {
          router.push('/back/dashboard')
        } else {
          router.push('/')
        }
      }).catch(err => {
        console.error('登录请求失败:', err)
        ElMessage.error('登录失败，请稍后重试')
      })
    }
  });
};
</script>
<style lang="scss" scoped>
.container {
  width: 384px;
  .title {
    .back-home {
      margin-bottom: 40px;
    }
    .title-text {
      text-align: center;
      h2 {
        font-size: 36px;
       margin-bottom: 10px;
      }
      p {
        font-size: 18px;
        color: #6b7280;
      }
    }
  }
  .form-container {
    margin-top: 30px;
    .btn {
      margin-top: 40px;
      width: 100%;
    }
    .footer {
      padding: 30px;
      text-align: center;
    }
  }
}
</style>