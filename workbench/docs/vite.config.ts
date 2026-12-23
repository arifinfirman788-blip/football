import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// 文档单独打包，避免客服和下载页加载全文搜索索引与 Markdown 解析器。
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  publicDir: '../../public/workbench/docs',
  base: './',
  envDir: fileURLToPath(new URL('../../', import.meta.url)),
  plugins: [vue()],
  build: {
    outDir: '../../football/workbench/docs',
    target: 'es2018',
  },
});
