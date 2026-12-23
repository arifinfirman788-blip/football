import { ref } from 'vue';
import { scenicText } from './scenic-content.js';

const base = (
  import.meta.env.VITE_WORKBENCH_RELEASE_URL || 'https://jjstest.gzlex.com:9030/dsh-hotel-desktop-next/'
).replace(/\/?$/, '/');

export const platforms = [
  {
    name: 'Windows x64',
    action: '下载 Windows 安装版',
    manifest: 'latest.yml',
    extension: /\.exe$/i,
  },
  {
    name: 'macOS',
    action: '下载 macOS 安装包',
    manifest: 'latest-mac.yml',
    extension: /\.(zip|dmg)$/i,
  },
];

export async function getRelease(platform: (typeof platforms)[number]) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(base + platform.manifest, { cache: 'no-store', signal: controller.signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error('读取发布清单失败');
    // electron-builder 会将较长的文件名折行写入 >- 标量。
    const manifest = (await response.text()).replace(/:\s*[>|]-?\r?\n[ \t]+/g, ': ');
    const version = manifest.match(/^version:\s*['"]?([\w.+-]+)/m)?.[1];
    const notes = manifest.match(/^releaseNotes:[ \t]*(.+(?:\n[ \t]+.*)*)/m)?.[1].trim();
    const date = manifest.match(/^releaseDate:\s*['"]?([\d-]{10})/m)?.[1];
    const filename = decodeURIComponent(
      manifest
        .match(/^path:[ \t]*(.+)$/m)?.[1]
        .trim()
        .replace(/^['"]|['"]$/g, '') || ''
    );
    const file = manifest
      .split(/^\s*- url:[ \t]*/m)
      .slice(1)
      .find(
        (entry) =>
          decodeURIComponent(
            entry
              .split('\n')[0]
              .trim()
              .replace(/^['"]|['"]$/g, '')
          ) === filename
      );
    const bytes = Number(file?.match(/^\s+size:\s*(\d+)/m)?.[1]);
    if (!version || !date || !bytes || !platform.extension.test(filename) || /[\\/]/.test(filename)) {
      throw new Error('无效的发布清单');
    }
    return {
      version,
      date,
      bytes,
      notes: notes && scenicText(notes),
      url: base + encodeURIComponent(filename),
    };
  } finally {
    clearTimeout(timeout);
  }
}

type Release = Awaited<ReturnType<typeof getRelease>>;
export function useReleases() {
  const releases = ref<(Release | undefined)[]>([]);
  const failed = ref<boolean[]>([]);
  const loading = ref(false);
  async function refresh() {
    if (loading.value) return;
    loading.value = true;
    try {
      await Promise.all(
        platforms.map(async (platform, index) => {
          try {
            releases.value[index] = await getRelease(platform);
            failed.value[index] = false;
          } catch {
            failed.value[index] = true;
          }
        })
      );
    } finally {
      loading.value = false;
    }
  }
  return { releases, loading, failed, refresh };
}
