import { createApp } from 'vue';

import Kefu from './kefu/Kefu.vue';
import Workbench from './workbench/Workbench.vue';

const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
const route = location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '');
const workbench = route === `${base}/workbench`;

if (workbench) {
  document.title = '员工工作台（景区版）· 客户端下载';
  document.querySelector('meta[name="viewport"]')?.setAttribute('content', 'width=device-width, initial-scale=1');
}

createApp(workbench ? Workbench : Kefu).mount('#root');
