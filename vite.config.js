import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// path 模块是 Node.js 的核心模块，用于处理文件路径,resolve 方法可以将相对路径转换为绝对路径
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 添加路径别名
  resolve: {
    alias: {
      // __dirname 是 Node.js 中的一个全局变量，表示当前模块文件所在目录的绝对路径
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    proxy: {
      '/api': {
        target:'http://159.75.169.224:1235',
        changeOrigin: true
      }
    }
  }
})
// 配置文件修改后，需要重启项目才能生效
// 重启项目：npm run dev
