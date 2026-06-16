<template>
<div class="container">
  <div class="title">
    <div class="title-text">
      <h2>创建您的账户</h2>
      <p>请填写注册信息</p>
    </div>
  </div>
  <div class="form-container">
    <el-form label-position="top" :model="formData" :rules="rules" ref="submitFormRef" >
      <!--prop： 告诉 <el-form-item>，它里面包裹着的那个输入框，对应的是总数据对象（formData）里的哪一个具体的“字段名” -->
        <el-form-item label="用户名或邮箱" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" size="large"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱" size="large"></el-input>
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称(可选)" size="large"></el-input>
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号(可选)" size="large"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" placeholder="请输入密码" size="large" type="password" show-password></el-input>
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="formData.confirmPassword" placeholder="请再次输入密码" size="large" type="password" show-password></el-input>
        </el-form-item>
        <el-form-item>
          <el-button class="btn" type="primary" size="large" @click="submitForm(submitFormRef)">注册</el-button>
        </el-form-item>
    </el-form>
  </div>
</div>
</template>

<script setup >
import {ref,reactive} from 'vue'
import { register } from '@/api/frontend'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
const formData = reactive({
    "username": "",
    "email": "",
    "nickname": "",
    "phone": "",
    "password": "",
    "confirmPassword": "",
    "gender": 0,//性别
    "userType": 1//1为普通用户
})
const rules = reactive({
  "username": {
    // required: true:Element Plus 会非常贴心地在网页的“用户名”文本前面，自动自动加上一个红色的星号（*），提醒用户这是必填的
    // message:"请输入用户名":当规则被触发且校验不通过时，界面上要显示的警告文字 trigger:"blur":失去焦点以后进行校验
    required: true, message:"请输入用户名", trigger:"blur"
  },
  "email": {
    required: true, message:"请输入邮箱", trigger:"blur"
  },
  "password": {
    required: true, message:"请输入密码", trigger:"blur"
  },
  "confirmPassword": {
    required: true, message:"请输入确认密码", trigger:"blur"
  }
})

// 表单提交
const router = useRouter()
const submitFormRef = ref(null)
const submitForm = async(formEl) => {
   if(!formEl) return
  formEl.validate(async(valid) => {
    register(formData).then(({res}) => {
      if(!res) {
        ElMessage.success('注册成功')
        // 注册成功后跳转到登录页
        router.push('/auth/login')
      } 
      if(res.code === "BUSINESS_ERROR") {
        ElMessage.error(res.message )
    }
  })
  })
}
 
     


</script>

<style lang="scss" scoped>
.container {
    width: 384px;
    
    .title {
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