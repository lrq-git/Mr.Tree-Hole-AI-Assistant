import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import FrontendLayout from '../components/FrontendLayout.vue'


// 路由配置
const backendRoutes = [
  {
    path: '/back',
    redirect:'/back/dashboard',
    component: BackendLayout,
    children: [
      {
        path: 'dashboard',
        // 页面放在views文件夹下
        component: () => import('@/views/dashboard.vue'),
        meta: {
          title: '数据分析',
          icon: 'PieChart'
        }
      },
      {
        path: 'knowledge',
        // 页面放在views文件夹下
        component: () => import('@/views/knowledge.vue'),
        meta: {
          title: '知识文章',
          icon: 'ChatLineSquare'
        }
      },
      {
        path: 'consultations',
        // 页面放在views文件夹下
        component: () => import('@/views/consultations.vue'),
        meta: {
          title: '咨询管理',
          icon: 'Message'
        }
      },
      {
        path: 'emotional',
        // 页面放在views文件夹下
        component: () => import('@/views/emotional.vue'),
        meta: {
          title: '情感管理',
          icon: 'User'
        }
      },
    ]
  },
  {
    path: '/auth',
    component: () => import('@/components/AuthLayout.vue'),
    children: [
      {
        path: 'login',
        component: () => import('@/views/login.vue'),
        meta: {
          title: '登录',
        }
      },
      {
        path: 'register',
        component: () => import('@/views/register.vue'),
        meta: {
          title: '注册',
        }
      }
    ]
  }
]
const frontendRoutes = [
  {
    path: '/',
    component:FrontendLayout,
    children: [
      {
        path:"",
        component:() => import('@/views/home.vue')
      },
      {
        path:"consultation",
        component:() => import('@/views/consultation.vue'),
      },
      {
        path:"emotion-diary",
        component:() => import('@/views/emotionDiary.vue'),
      },
      {
        path:"knowledge",
        component:() => import('@/views/frontendKnowledge.vue'),
      }
    ]

  }
]



// 创建路由实例
const router = createRouter({
  // 路由的模式，hash模式或history模式
  // hash模式：#后跟路由路径，例如：/backend/home
  // history模式：直接在路由路径中显示，例如：/backend/home
  history: createWebHistory(),
  // 使用的路由配置
  routes: [...frontendRoutes,...backendRoutes]
})
// createRouter 会产生一个路由实例，用于管理路由（对象）
// 导出路由实例

// 路由的前置守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  // 判断用户是否登陆
  if(token) {
    // localStorage.getItem('userInfo')返回一个字符串，JSON.parse将字符串转成对象
    const userInfo = JSON.parse(localStorage.getItem('userInfo'))
    // 如果是后台用户
    if(userInfo.userType === 2) {
      if(to.path.startsWith('/back')) {
        next()
      } else {
        next('back/dashboard')
      }
    } else if (userInfo.userType === 1) {
      // 前台用户只能访问前台的路由
      if(to.path.startsWith('/back') || to.path.startsWith('/auth')) {
        next('/')
      } else {
        next()
      }
    }
  } else {
    if(to.path.startsWith('/back')) {
      // 如果是访问后台页面，那么跳转登录页
      next('auth/login')
    } else {
      next()
    }
  }
})
export default router
