# Football H5 Frontend

这是一个基于 `React + TypeScript + Vite` 的世界杯竞猜 H5 前端项目。

当前版本不包含仓库内 `server` 代码，但前端已经接入业务接口，并统一改为通过本地代理访问后端与 Ark SSE。

## Run Locally

前提：Node.js 18+

1. 安装依赖：`npm install`
2. 启动开发环境：`npm run dev`
3. 构建生产包：`npm run build`
4. 本地预览构建结果：`npm run preview`

环境由启动/打包命令决定：

| 环境 | 本地启动 | 打包 |
|---|---|---|
| 正式环境 | `npm run dev` 或 `npm run dev:prod` | `npm run build` |
| 测试环境 | `npm run dev:test` | `npm run build:test` |

`npm run dev` 保持为默认正式环境入口；需要明确表达环境时使用 `npm run dev:prod`。正式环境配置位于 `.env.development` 和 `.env.production`，测试环境配置位于 `.env.test`。

测试模式下，人工客服、AI 问答、AI 签名、SSO 与行程接口全部连接测试环境；正式模式下全部连接生产环境。

## Local Proxy

开发环境下，前端不再直连后端地址，而是统一走本地代理：

- 业务接口：`/api/*`
- Ark SSE：`/ark-api/*`

`vite.config.ts` 默认代理目标：

- `VITE_PROXY_TARGET=http://10.0.0.34:35800`
- `VITE_ARK_PROXY_TARGET=https://ark.cn-beijing.volces.com`

如需覆盖，可在启动前设置环境变量，例如：

```bash
VITE_PROXY_TARGET="http://127.0.0.1:35800" \
VITE_ARK_PROXY_TARGET="https://ark.cn-beijing.volces.com" \
npm run dev
```

注意：Vite 代理只在本地开发服务器生效。线上部署时，如果仍希望使用 `/api` 和 `/ark-api`，需要由 Nginx、网关或宿主服务提供同样的转发规则。

## Current Scope

- 竞猜首页
- 赛程页
- 排行页
- AI 预测页（本地知识库模式）
- 观影地点页
- 奖励规则页

## Notes

- AI 页当前不调用后端接口，使用仓库内置数据生成回答。
- 竞猜记录和“我的关注”会保存到浏览器 `localStorage`。
- 如果后续要恢复实时 AI 或真实赛果，只需要额外接入独立 API，不影响当前前端结构。
- 默认构建会把 CSS 和 JS 内联进 `index.html`，尽量降低微信小程序 `web-view` 对外部静态资源加载失败的影响。

## WeChat Mini Program WebView Integration

竞猜页点击“确定提交竞猜”时，H5 会先请求宿主小程序返回当前微信用户资料。

H5 发出的请求消息：

```ts
{
  type: 'football:request-wechat-user',
  timestamp: Date.now()
}
```

宿主小程序需要把以下字段回传给 H5：

```ts
{
  unionId: string,
  nickname: string,
  avatarUrl: string
}
```

H5 支持以下任一回传方式：

```ts
window.__FOOTBALL_RESOLVE_WECHAT_USER__?.({
  unionId,
  nickname,
  avatarUrl,
});
```

```ts
window.dispatchEvent(new CustomEvent('football:wechat-user-response', {
  detail: { unionId, nickname, avatarUrl }
}));
```

```ts
window.postMessage({
  type: 'football:wechat-user-response',
  payload: { unionId, nickname, avatarUrl }
}, '*');
```

## Ark Bot

问答预测页当前通过本地代理路径 `/ark-api/api/v3/bots/chat/completions` 请求 Ark SSE。

## 景区员工工作台

默认部署路径下，下载页为 `/football/workbench/`，文档首页为 `/football/workbench/docs/`。文档中心通过 URL 的哈希部分定位文章和章节，可直接分享链接，无需在服务器上配置文章路由。

### 数据来源

- 下载页和更新日志直接读取共用生产发布目录的 `latest.yml` 和 `latest-mac.yml`，按清单中的路径匹配文件大小，版本和安装包 URL 不随前端发布。可用 `VITE_WORKBENCH_RELEASE_URL` 配置发布目录。
- `scripts/workbench-data.mjs` 请求原站的 [文档全集](https://hclaw.ymtcloud.com/workbench-docs-center/llms-full.txt) 和 [MCP 侧栏](https://hclaw.ymtcloud.com/workbench-docs-center/mcp/)，提供原始 MCP 工具详情、接口参考、发布日志和通用说明。MCP 保留共用协议示例。对话和企业业务接口的登录凭据不会发到文档站。
- 景区版操作指南从 `workbench/docs/content/` 的 Markdown 编辑稿读取。文章链接使用 `[安装](#/guide/02-安装)`。下载页功能链接、侧栏与推荐词由 `features/index.md` 生成，搜索索引由浏览器根据收到的标题和正文生成。它们介绍可用功能，不代表某个登录账号的实时权限。

### 构建与运行

- `npm run dev` 和 `npm run preview` 在文档目录提供 `catalog.json` 与 `features.json`。共用文档按请求刷新，缓存 60 秒。暂时连不上原站时使用上次成功同步的缓存并显示提示。首次同步需要访问原站。
- `npm run test:docs` 校验标题、内部链接、章节锚点、MCP 目录与功能入口。运行 `npm run build` 或 `npm run build:test` 时会构建独立文档页并同步数据。仅构建文档可用 `npm run build:docs`。
- 纯静态托管使用构建时同步的 JSON 文件。可单独执行 `npm run sync:docs` 并发布 `football/workbench/docs/` 下的两个 JSON 文件更新文档，无需重新编译页面。
- 需要在线同步时，在项目根目录运行 `npm run serve:docs-data`，把文档目录的两个 JSON 请求反向代理至 `http://127.0.0.1:4186/catalog.json` 和 `http://127.0.0.1:4186/features.json`。监听端口由 `PORT` 指定。使用另一个数据服务时设置 `VITE_WORKBENCH_CATALOG_URL` 指向完整的 catalog.json 地址，features.json 放在同目录。
