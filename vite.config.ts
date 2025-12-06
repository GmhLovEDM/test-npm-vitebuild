import { defineConfig } from 'vite';
import { resolve } from 'path';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';

// 模拟 __dirname
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    vue(),
    dts({
      // 关闭 rollupTypes 以避免 api-extractor 错误，
      // 这会把 src 下的目录结构复制到 dist 用于类型声明
      rollupTypes: false, 
      outDir: 'dist',
      // 包含 vue 和 ts
      include: ['src/**/*.ts', 'src/**/*.vue']
    })
  ],
  build: {
    // 即使我们发布源码，这个 build 主要是为了触发 dts 插件生成类型
    // 生成的 JS 文件实际上用户不会引用
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'TestNpmViteBuild',
      fileName: 'index',
    },
    rollupOptions: {
      // 关键：UniApp 基础包也必须排除
      external: ['vue', '@dcloudio/uni-app'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
    // 可选：源码发布不需要压缩混淆 JS，方便查错（虽然用户主要看 src）
    minify: false, 
  },
});