import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({base:'/run/',build:{rollupOptions:{input:{main:resolve('index.html'),admin:resolve('admin.html'),bases:resolve('bases.html')}}}});
