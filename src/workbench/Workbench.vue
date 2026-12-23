<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ArrowUpRight, Download, Moon, RefreshCw, Sun } from 'lucide';
import logo from './scenic.svg';
import { useReleases, platforms } from './releases';

import { Icon, useTheme } from './ui';
const { dark, themeLabel, toggleTheme } = useTheme();
const docsUrl = import.meta.env.BASE_URL + 'workbench/docs/';

const { releases, loading, failed, refresh } = useReleases();
const features = ref<{ id: string; label: string }[]>([]);
const featureError = ref(false);
async function loadFeatures() {
  try {
    const source = new URL(import.meta.env.VITE_WORKBENCH_CATALOG_URL || docsUrl, document.baseURI);
    const result = await fetch(new URL('features.json', source), { cache: 'no-cache' });
    if (!result.ok) throw new Error('读取功能列表失败');
    const data = await result.json();
    if (!Array.isArray(data)) throw new Error('功能列表格式异常');
    features.value = data;
    featureError.value = false;
  } catch {
    featureError.value = true;
  }
}
onMounted(() => {
  void refresh();
  void loadFeatures();
});
</script>

<template>
  <div class="workbench" :class="{ dark }">
    <a class="skip" href="#installers">跳至下载</a>
    <header class="top">
      <a class="brand" :href="docsUrl">
        <img :src="logo" width="34" height="34" alt="" />
        <span>员工工作台<span class="subtitle"> / 客户端下载</span></span>
      </a>
      <nav>
        <a :href="docsUrl">文档中心 <Icon :nodes="ArrowUpRight" :size="15" /></a>
        <button class="circle" :title="themeLabel" :aria-label="themeLabel" @click="toggleTheme">
          <Icon :nodes="dark ? Sun : Moon" :size="19" />
        </button>
      </nav>
    </header>
    <main>
      <section class="intro">
        <p class="release">
          景区版 · 生产环境
          <button
            class="circle refresh"
            title="刷新版本信息"
            aria-label="刷新版本信息"
            :disabled="loading"
            @click="refresh"
          >
            <Icon :nodes="RefreshCw" :size="13" />
          </button>
        </p>
        <img :src="logo" width="80" height="80" alt="" />
        <h1>下载员工工作台</h1>
        <p class="tagline">景区版 · Windows 与 macOS</p>
        <p class="description">
          查看入园客流、跟进服务预警、制作活动物料，在一个工作台协同处理景区日常事务。
        </p>
      </section>

      <section id="installers" aria-labelledby="product-title">
        <header>
          <span class="badge">景区版</span>
          <h2 id="product-title">员工工作台</h2>
          <p>面向景区一线员工与运营管理人员</p>
        </header>
        <p class="details">
          登录景区企业后，在「能力中心」查看可用插件、技能和连接器。将常用插件固定到左侧栏，随时查看客流趋势、跟进游客留言或安排定时任务。
        </p>
        <button v-if="featureError" @click="loadFeatures">重新加载景区功能</button>
        <ul v-else aria-label="景区功能指南">
          <li v-for="item in features" :key="item.id">
            <a :href="docsUrl + '#/' + item.id">{{ item.label }}</a>
          </li>
        </ul>
        <div class="channel" aria-live="polite">
          <div class="channel-head"><b>生产环境</b> 日常办公</div>
          <div>
            <div class="platform" v-for="({ name, action }, i) in platforms" :key="name">
              <div>
                <strong>{{ name }}</strong>
                <span v-if="releases[i]"
                  >v{{ releases[i].version }} · {{ (releases[i].bytes / 1048576).toFixed(1) }} MiB ·
                  {{ releases[i].date }}</span
                >
                <span v-else>{{ failed[i] ? '版本读取失败' : loading ? '正在读取…' : '未发布' }}</span>
              </div>
              <a v-if="releases[i]" :href="releases[i].url" download>
                <Icon :nodes="Download" :size="16" />{{ action }}
              </a>
            </div>
          </div>
          <p v-if="failed.some(Boolean)">
            部分平台的版本清单读取失败。<span v-if="failed.some((bad, i) => bad && releases[i])"
              >对应版本沿用上次读取结果。</span
            ><button @click="refresh">重新读取</button>
          </p>
        </div>
        <p class="audience"><span>适用对象</span>景区运营、游客服务、市场营销、值班主管</p>
      </section>
      <section class="notes" aria-label="下载说明">
        <div>
          <h3>Windows 与 macOS</h3>
          <p>Windows 支持 x64，macOS 安装包适用于 Apple 芯片。显示「未发布」时，该环境暂无对应安装包。</p>
        </div>
        <div>
          <h3>安装前</h3>
          <p>
            先退出旧版本（含托盘进程）。如系统提示安装包不受信任，请先联系管理员核对来源，不要关闭系统保护。
          </p>
        </div>
      </section>
    </main>
    <footer>
      <span>员工工作台（景区版）</span>
      <span>
        <a :href="docsUrl + '#/help/04-更新日志'">更新日志</a> /
        <a :href="docsUrl + '#/guide'">使用指南</a>
      </span>
    </footer>
  </div>
</template>

<style scoped src="./workbench.css"></style>
