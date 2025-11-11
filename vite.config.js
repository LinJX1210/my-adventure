import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  
  // GitHub Pages 部署路径（替换为你的仓库名）
  base: process.env.NODE_ENV === 'production' ? '/my-adventure/' : '/',
  
  // 构建优化
  build: {
    // 输出目录
    outDir: 'dist',
    
    // 生成源码映射（生产环境可关闭以减小体积）
    sourcemap: false,
    
    // 代码分割
    rollupOptions: {
      output: {
        // 手动分割代码
        manualChunks: {
          // Vue核心库
          'vue-vendor': ['vue'],
          // 其他依赖
          'vendor': ['axios', 'pinia']
        }
      }
    },
    
    // 压缩选项（使用 esbuild，更快）
    minify: 'esbuild',
    
    // chunk大小警告限制
    chunkSizeWarningLimit: 1000
  },
  
  // 开发服务器配置
  server: {
    port: 5173,
    open: true,
    cors: true
  },
  
  // 预览服务器配置
  preview: {
    port: 4173,
    open: true
  }
})
