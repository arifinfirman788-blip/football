<template>
<div class="board">
    <main class="phone" aria-label="智能客服">
      <section class="screen-shell">
        <div class="statusbar">
          <span>13:29</span>
          <span class="status-icons"><span>5G</span><i data-lucide="signal-high"></i><i data-lucide="battery-medium"></i></span>
        </div>

        <header class="appbar">
          <div class="brand">
            <button type="button" aria-label="返回" data-back><i data-lucide="chevron-left"></i></button>
            <span class="brand-name">智能客服</span>
          </div>
          <div class="user-summary top-user" aria-label="当前用户信息">
            <span class="user-avatar" id="topUserAvatar">访</span>
            <span class="user-identity">
              <strong id="topUserName">访客</strong>
              <span class="member-line"><span id="topMemberName">贵客荟</span> <span class="vip-pill" id="topVipLevel">会员</span></span>
            </span>
          </div>
        </header>

        <section class="screen active" data-panel="entry">
          <div class="hero">
            <div class="hello">
              <div class="eyebrow-row">
                <div class="eyebrow">您好，我是黄小西</div>
                <div class="service-time-chip"><i data-lucide="clock-3"></i>人工 09:00-18:00</div>
              </div>
              <h2>有什么可以帮您？</h2>
            </div>
            <div class="mascot" aria-label="黄小西智能客服形象">
              <img class="mascot-img" :src="mascotUpperbody" alt="黄小西智能客服形象">
            </div>
          </div>

          <div class="glass-card ask-panel">
            <div class="section-title">
              <div class="title-left"><span class="bar"></span><b>您可以这样问</b></div>
            </div>
            <div class="scenario-grid">
              <button class="scenario-card" data-order-consult="entry">
                <span class="scenario-icon"><i data-lucide="ticket-check"></i></span>
                <span><strong>订单咨询</strong><small>选择订单</small></span>
              </button>
              <button class="scenario-card" data-clarify="points">
                <span class="scenario-icon"><i data-lucide="badge-percent"></i></span>
                <span><strong>积分规则</strong><small>选择问题</small></span>
              </button>
              <button class="scenario-card" data-clarify="product">
                <span class="scenario-icon"><i data-lucide="shopping-bag"></i></span>
                <span><strong>产品咨询</strong><small>文旅服务</small></span>
              </button>
              <button class="scenario-card" data-help="presale">
                <span class="scenario-icon"><i data-lucide="headphones"></i></span>
                <span><strong>转人工</strong><small>去排队</small></span>
              </button>
              <button class="scenario-card" type="button" data-open-itinerary>
                <span class="scenario-icon"><i data-lucide="map"></i></span>
                <span><strong>行程服务</strong><small>我的行程</small></span>
              </button>
            </div>
          </div>

          <div class="chat-control-row">
            <div class="top-menu-toggle-wrap">
              <button class="top-menu-toggle" type="button" data-toggle-top-menu aria-expanded="true">
                <i class="top-menu-toggle__collapse" data-lucide="chevrons-up"></i>
                <i class="top-menu-toggle__expand" data-lucide="chevrons-down"></i>
                <span id="topMenuToggleText">收起顶部</span>
              </button>
            </div>
            <div class="history-wrap" id="historyWrap">
              <button class="history-toggle" type="button" data-toggle-history>
                <span id="historyToggleText">查看历史消息</span>
              </button>
            </div>
          </div>

          <div class="chat-scroll-viewport" id="chatScrollViewport">
            <div class="chat-list" id="chatList">
              <ChatTimeline ref="chatTimelineRef" :mascot="mascotUpperbody" />
            </div>
          </div>
        </section>

        <section class="screen" data-panel="rate">
          <div class="rating-card">
            <div class="rating-icon"><i data-lucide="sparkles"></i></div>
            <h3>本次服务已完成</h3>
            <p>您的评价将用于客服质检、问题回收和知识库优化。</p>
            <div class="stars">
              <button type="button" aria-label="1 星" data-rating-star="1"><i data-lucide="star"></i></button>
              <button type="button" aria-label="2 星" data-rating-star="2"><i data-lucide="star"></i></button>
              <button type="button" aria-label="3 星" data-rating-star="3"><i data-lucide="star"></i></button>
              <button type="button" aria-label="4 星" data-rating-star="4"><i data-lucide="star"></i></button>
              <button type="button" aria-label="5 星" data-rating-star="5"><i data-lucide="star"></i></button>
            </div>
            <textarea class="rating-textarea" id="ratingText" maxlength="200" placeholder="可补充本次服务评价，最多 200 字"></textarea>
            <div class="rating-actions">
              <button class="ghost-btn" type="button" data-open-survey><i data-lucide="clipboard-list"></i>满意度问卷</button>
              <button class="primary-btn" type="button" data-submit-rating><i data-lucide="star"></i>提交评价</button>
            </div>
            <div class="action-row" style="justify-content:center">
              <button class="ghost-btn" data-screen="entry"><i data-lucide="house"></i>回到首页</button>
            </div>
          </div>
        </section>

        <footer class="bottom-bar">
          <div class="chat-tools">
            <button class="tool-pill" type="button" data-open-help><i data-lucide="headphones"></i>帮助</button>
            <button class="tool-pill session-order-tool" id="persistentOrderAction" type="button" data-open-orders aria-hidden="true"><i data-lucide="package-plus"></i>补充订单</button>
            <button class="tool-pill session-end-tool" id="persistentEndSession" type="button" data-end-session aria-hidden="true"><i data-lucide="log-out"></i>结束会话</button>
          </div>
          <div class="emoji-panel" id="emojiPanel" aria-label="常用表情">
            <button type="button" data-emoji="😊">😊</button>
            <button type="button" data-emoji="😄">😄</button>
            <button type="button" data-emoji="👍">👍</button>
            <button type="button" data-emoji="🙏">🙏</button>
            <button type="button" data-emoji="😎">😎</button>
            <button type="button" data-emoji="🍉">🍉</button>
            <button type="button" data-emoji="❤️">❤️</button>
            <button type="button" data-emoji="👌">👌</button>
            <button type="button" data-emoji="😅">😅</button>
            <button type="button" data-emoji="🤝">🤝</button>
          </div>
          <div class="composer">
            <button class="compose-icon" type="button" data-open-emoji aria-label="表情"><i data-lucide="smile"></i></button>
            <button class="compose-icon" type="button" data-open-attach aria-label="上传附件"><i data-lucide="folder-plus"></i></button>
            <input class="input" id="chatInput" type="text" autocomplete="off" placeholder="请输入文旅服务相关问题">
            <button class="send" type="button" aria-label="发送"><i data-lucide="send-horizontal"></i></button>
          </div>
          <input class="hidden-file-input" id="photoInput" type="file" accept="image/*" capture="environment">
          <input class="hidden-file-input" id="fileInput" type="file" accept="image/*">
        </footer>

        <div class="modal-layer order-layer" id="orderModal" aria-hidden="true">
          <div class="order-sheet" role="dialog" aria-modal="true" aria-label="选择咨询订单">
            <div class="sheet-grabber"></div>
            <div class="sheet-head">
              <span>
                <strong>选择咨询订单</strong>
                <small>选中后将订单信息发送到当前对话</small>
              </span>
              <button class="sheet-close" type="button" data-close-orders aria-label="关闭"><i data-lucide="x"></i></button>
            </div>
            <div class="order-query-panel">
              <label class="order-search">
                <i data-lucide="search"></i>
                <input id="orderSearchInput" type="search" autocomplete="off" placeholder="搜索订单、产品或商户">
              </label>
              <div class="order-filter-scroll" aria-label="订单状态筛选">
                <button class="order-filter-chip active" type="button" data-order-filter="全部">全部</button>
                <button class="order-filter-chip" type="button" data-order-filter="已付款">已付款</button>
                <button class="order-filter-chip" type="button" data-order-filter="已完成">已完成</button>
                <button class="order-filter-chip" type="button" data-order-filter="已退款">已退款</button>
                <button class="order-filter-chip" type="button" data-order-filter="申请退款">申请退款</button>
                <button class="order-filter-chip" type="button" data-order-filter="已取消">已取消</button>
              </div>
            </div>
            <div class="order-list" id="orderList"></div>
          </div>
        </div>

        <div class="modal-layer" id="helpModal" aria-hidden="true">
          <div class="help-sheet" role="dialog" aria-modal="true" aria-label="选择帮助类型">
            <div class="sheet-head">
              <strong>请选择服务类型</strong>
              <button class="sheet-close" type="button" data-close-help aria-label="关闭"><i data-lucide="x"></i></button>
            </div>
            <div class="help-options">
              <button class="help-option" type="button" data-transfer-type="售前咨询">
                <i data-lucide="messages-square"></i>
                <span><strong>售前咨询</strong><small>门票、线路、酒店和购买前问题</small></span>
                <i data-lucide="chevron-right"></i>
              </button>
              <button class="help-option" type="button" data-transfer-type="售后服务">
                <i data-lucide="badge-help"></i>
                <span><strong>售后服务</strong><small>订单异常、退款说明和服务反馈</small></span>
                <i data-lucide="chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="modal-layer" id="uploadModal" aria-hidden="true">
          <div class="upload-sheet" role="dialog" aria-modal="true" aria-label="选择上传方式">
            <div class="sheet-head">
              <span>
                <strong>上传附件</strong>
                <small>支持图片上传，单张不超过 10MB</small>
              </span>
              <button class="sheet-close" type="button" data-close-upload aria-label="关闭"><i data-lucide="x"></i></button>
            </div>
            <div class="help-options">
              <label class="help-option upload-option" for="photoInput">
                <i data-lucide="camera"></i>
                <span><strong>拍照上传</strong><small>拍摄现场照片、核销凭证或问题截图</small></span>
                <i data-lucide="chevron-right"></i>
              </label>
              <label class="help-option upload-option" for="fileInput">
                <i data-lucide="image-up"></i>
                <span><strong>相册图片</strong><small>选择图片后发送给智能客服或人工客服</small></span>
                <i data-lucide="chevron-right"></i>
              </label>
            </div>
          </div>
        </div>

        <div class="modal-layer" id="messageBoardModal" aria-hidden="true">
          <div class="help-sheet" role="dialog" aria-modal="true" aria-label="非工作时间留言">
            <div class="sheet-head">
              <span>
                <strong>当前为非工作时间</strong>
                <small>请留下联系方式，客服会在工作时间处理</small>
              </span>
              <button class="sheet-close" type="button" data-close-board aria-label="关闭"><i data-lucide="x"></i></button>
            </div>
            <div class="message-board-form">
              <label class="board-field">
                <span>联系人</span>
                <input id="boardName" type="text" autocomplete="name" placeholder="请输入联系人姓名">
              </label>
              <label class="board-field">
                <span>手机号</span>
                <input id="boardPhone" type="tel" autocomplete="tel" placeholder="请输入手机号">
              </label>
              <label class="board-field">
                <span>留言内容</span>
                <textarea id="boardContent" maxlength="200" placeholder="请描述门票、订单、退款或文旅服务问题"></textarea>
              </label>
              <div class="board-upload-row">
                <span id="boardImageHint">可选上传 1 张问题截图，单张不超过 10MB</span>
                <div class="board-upload-actions">
                  <button class="ghost-btn" type="button" data-board-upload><i data-lucide="image-plus"></i>上传图片</button>
                  <button class="primary-btn board-submit" type="button" data-submit-board>提交留言</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="toast" id="toast">已打开产品详情页</div>
      </section>
    </main>

  </div>

  <!-- 路由页面独立挂载，避免被客服手机外壳的最大宽度和 overflow 裁剪。 -->
  <div id="itineraryPlannerMount"></div>

  <div class="image-preview" id="imagePreview" role="dialog" aria-modal="true" aria-label="图片预览" aria-hidden="true">
    <button class="image-preview__close" type="button" data-close-image-preview aria-label="关闭图片预览">
      <i data-lucide="x"></i>
    </button>
    <img class="image-preview__image" id="imagePreviewImage" src="" alt="会话图片预览">
  </div>
  <div class="page-init-loading" id="pageInitLoading" role="status" aria-live="polite" aria-label="正在加载客服会话">
    <div class="page-init-loading__panel">
      <span class="page-init-loading__orbit"></span>
      <strong>正在加载会话</strong>
      <span>黄小西正在准备历史消息</span>
    </div>
  </div>
</template>

<style>
:root {
      --ink: #17233d;
      --title: #1d2f62;
      --muted: #667796;
      --line: rgba(118, 146, 188, .18);
      --blue: #2574f5;
      --violet: #6757ff;
      --cyan: #30c6d9;
      --orange: #ff8a34;
      --green: #0cae78;
      --card: rgba(255, 255, 255, .56);
      --glass: blur(24px) saturate(1.36);
      --radius: 24px;
      --shadow: 0 20px 52px rgba(48, 76, 128, .17);
      --shadow-soft: 0 10px 24px rgba(48, 76, 128, .11);
    }

    * { box-sizing: border-box; }

    html,
    body,
    button,
    input,
    textarea,
    select {
      font-family: "PingFang SC", "PingFang TC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
    }

    html,
    body {
      height: 100%;
      overscroll-behavior-y: none;
    }

    /* Vue 需要 #root 作为挂载节点；不让它生成布局盒，使 .board 在滚动链
       中等同于旧版 kefu/index.html 直接挂载到 body。 */
    #root {
      display: contents;
    }

    body {
      margin: 0;
      min-height: 100vh;
      min-height: 100dvh;
      display: block;
      overflow: hidden;
      touch-action: manipulation;
      color: var(--ink);
      letter-spacing: 0;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      background:
        radial-gradient(circle at 12% 10%, rgba(48, 198, 217, .22), transparent 28%),
        radial-gradient(circle at 84% 12%, rgba(255, 203, 115, .28), transparent 24%),
        linear-gradient(135deg, #f6fbff 0%, #edf6ff 48%, #f8f5ff 100%);
    }

    .page-init-loading { position: fixed; z-index: 10020; inset: 0; display: grid; place-items: center; padding: 24px; color: #334d78; background: #f4faff; opacity: 1; visibility: visible; transition: opacity .22s ease, visibility .22s ease; }
    .page-init-loading.is-hidden { opacity: 0; visibility: hidden; pointer-events: none; }
    .page-init-loading.is-hidden .page-init-loading__orbit { animation: none; }
    .page-init-loading__panel { display: grid; justify-items: center; gap: 8px; min-width: 166px; padding: 22px 26px; border: 1px solid rgba(255,255,255,.9); border-radius: 20px; background: rgba(255,255,255,.72); box-shadow: 0 14px 34px rgba(67,100,155,.14); }
    .page-init-loading__orbit { width: 30px; height: 30px; border: 3px solid rgba(75,124,255,.16); border-top-color: #4b7cff; border-radius: 50%; animation: page-init-spin .8s linear infinite; }
    .page-init-loading__panel strong { font-size: 14px; line-height: 1.4; }.page-init-loading__panel span:last-child { color: #8292ab; font-size: 11px; }
    @keyframes page-init-spin { to { transform: rotate(360deg); } }

    button {
      font: inherit;
      -webkit-tap-highlight-color: transparent;
    }

    button,
    .scenario-card,
    .order-row,
    .drawer-order-card,
    .help-option,
    .product-row {
      transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
    }

    button:active,
    .scenario-card:active,
    .order-row:active,
    .drawer-order-card:active,
    .help-option:active,
    .product-row:active { transform: scale(.98); }

    .board {
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      min-height: 100vh;
      min-height: 100dvh;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: stretch;
      overflow: hidden;
    }

    .brief,
    .side-panel {
      align-self: stretch;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 16px;
    }

    .brief h1,
    .side-card h2 {
      margin: 0;
      color: #172a62;
      font-size: 26px;
      line-height: 1.18;
      letter-spacing: 0;
    }

    .brief p,
    .side-card p {
      margin: 0;
      color: #5f7191;
      font-size: 13px;
      line-height: 1.7;
    }

    .flow-list {
      display: grid;
      gap: 10px;
    }

    .flow-item {
      width: 100%;
      min-height: 62px;
      border: 1px solid rgba(255,255,255,.78);
      border-radius: 19px;
      padding: 11px 12px;
      display: grid;
      grid-template-columns: 36px 1fr;
      gap: 10px;
      align-items: center;
      text-align: left;
      color: #28406e;
      background: rgba(255,255,255,.50);
      backdrop-filter: blur(18px) saturate(1.28);
      -webkit-backdrop-filter: blur(18px) saturate(1.28);
      box-shadow: 0 8px 18px rgba(43, 72, 126, .06);
      cursor: pointer;
    }

    .flow-item.active {
      color: white;
      background: linear-gradient(135deg, var(--blue), var(--violet));
      box-shadow: 0 18px 30px rgba(65, 91, 221, .26);
    }

    .flow-icon {
      width: 36px;
      height: 36px;
      border-radius: 14px;
      display: grid;
      place-items: center;
      color: #3561d7;
      background: rgba(255,255,255,.84);
    }

    .flow-icon svg,
    .mini-round svg,
    .brand button svg,
    .tool-pill svg,
    .compose-icon svg,
    .send svg,
    .sheet-close svg,
    .small-btn svg { width: 16px; height: 16px; stroke-width: 2.3; }

    .flow-item strong {
      display: block;
      font-size: 13px;
      line-height: 1.25;
    }

    .flow-item span span {
      display: block;
      margin-top: 3px;
      color: #7888a6;
      font-size: 11px;
      line-height: 1.35;
    }

    .flow-item.active span span { color: rgba(255,255,255,.78); }

    .phone {
      width: min(430px, 100vw);
      height: 100vh;
      height: 100dvh;
      min-height: 100vh;
      min-height: 100dvh;
      border: 0;
      border-radius: 0;
      overflow: hidden;
      background: #eef7ff;
      box-shadow: none;
      position: relative;
    }

    .screen-shell {
      height: 100vh;
      height: 100dvh;
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(ellipse at 82% 8%, rgba(255, 218, 151, .52), rgba(255, 218, 151, 0) 38%),
        radial-gradient(ellipse at 8% 24%, rgba(168, 228, 244, .62), rgba(168, 228, 244, 0) 44%),
        linear-gradient(180deg, #eef7ff 0%, #eef7ff 100%);
    }

    .statusbar {
      display: none;
      height: 0;
      padding: 0;
      justify-content: space-between;
      align-items: flex-start;
      color: #10182c;
      font-size: 14px;
      font-weight: 600;
    }

    .status-icons {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .status-icons i { width: 17px; height: 17px; stroke-width: 2.6; }

    .appbar {
      height: calc(56px + env(safe-area-inset-top));
      padding: env(safe-area-inset-top) 18px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .brand {
      min-width: 0;
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .brand button,
    .mini-round {
      border: 0;
      display: grid;
      place-items: center;
      color: #20315c;
      background: rgba(255,255,255,.78);
      box-shadow: var(--shadow-soft);
    }

    .brand button {
      width: 34px;
      height: 34px;
      border-radius: 14px;
    }

    .mini-round {
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }

    .brand-name {
      font-size: 20px;
      font-weight: 700;
      color: #14214a;
    }

    .top-user {
      flex: none;
    }

    .screen {
      position: absolute;
      inset: calc(56px + env(safe-area-inset-top)) 0 0;
      padding: 0 18px 112px;
      overflow: auto;
      -webkit-overflow-scrolling: touch;
      overflow-anchor: none;
      overscroll-behavior-y: contain;
      overscroll-behavior-x: none;
      scrollbar-width: none;
      opacity: 0;
      transform: translateX(16px);
      pointer-events: none;
      transition: opacity .22s ease, transform .22s ease;
    }

    .screen::-webkit-scrollbar { display: none; }

    .screen.active {
      opacity: 1;
      transform: translateX(0);
      pointer-events: auto;
    }

    .screen[data-panel="entry"] {
      padding-bottom: calc(96px + env(safe-area-inset-bottom));
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .bottom-bar {
      position: absolute;
      z-index: 20;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 2px 12px calc(8px + env(safe-area-inset-bottom));
      background: linear-gradient(180deg, rgba(238,247,255,0), rgba(238,247,255,.78) 28%, rgba(238,247,255,.96));
    }

    .chat-tools {
      display: flex;
      justify-content: flex-start;
      gap: 8px;
      padding-bottom: 1px;
    }

    .tool-pill {
      min-width: 86px;
      height: 34px;
      border: 1px solid rgba(255,255,255,.82);
      border-radius: 999px;
      padding: 0 14px;
      color: #1d3569;
      background:
        linear-gradient(135deg, rgba(255,255,255,.88), rgba(237,247,255,.54)),
        radial-gradient(circle at 14% 0%, rgba(48,198,217,.25), transparent 46%);
      backdrop-filter: blur(22px) saturate(1.32);
      -webkit-backdrop-filter: blur(22px) saturate(1.32);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.78),
        0 10px 22px rgba(54, 85, 146, .14);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }

    .tool-pill svg {
      color: #1e63e8;
    }

    .session-end-tool {
      display: none;
      min-width: 102px;
      margin-left: auto;
      border: 0;
      color: #9f3f54;
      background:
        linear-gradient(135deg, rgba(255,255,255,.92), rgba(255,235,240,.72)),
        rgba(255,255,255,.76);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.88),
        0 10px 24px rgba(175, 64, 91, .16);
    }

    .session-end-tool.show {
      display: inline-flex;
    }

    .session-end-tool svg {
      color: #cf4c67;
    }

    .session-end-tool:disabled {
      opacity: .62;
    }

    .session-order-tool {
      display: none;
      min-width: 108px;
      border: 0;
      color: #2154b6;
      background:
        linear-gradient(135deg, rgba(255,255,255,.92), rgba(233,242,255,.78)),
        rgba(255,255,255,.78);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.88),
        0 10px 24px rgba(56, 102, 188, .14);
    }

    .session-order-tool.show {
      display: inline-flex;
    }

    .session-order-tool svg {
      color: #2c6cf2;
    }

    .composer {
      width: 100%;
      height: 46px;
      display: grid;
      grid-template-columns: 36px 36px minmax(0, 1fr) 42px;
      gap: 7px;
      align-items: center;
    }

    .compose-icon {
      width: 36px;
      height: 36px;
      border: 1px solid rgba(198, 216, 242, .72);
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: #2b4773;
      background:
        linear-gradient(135deg, rgba(255,255,255,.92), rgba(239,247,255,.68)),
        rgba(255,255,255,.7);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.85),
        0 8px 18px rgba(54, 85, 146, .12);
      backdrop-filter: blur(18px) saturate(1.2);
      -webkit-backdrop-filter: blur(18px) saturate(1.2);
    }

    .compose-icon svg {
      color: #2f66df;
    }

    .emoji-panel {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 74px;
      border: 1px solid rgba(255,255,255,.82);
      border-radius: 24px;
      padding: 12px;
      display: none;
      grid-template-columns: repeat(8, 1fr);
      gap: 8px;
      background:
        linear-gradient(145deg, rgba(255,255,255,.88), rgba(239,247,255,.64)),
        rgba(255,255,255,.72);
      box-shadow: 0 18px 48px rgba(35, 62, 108, .18);
      backdrop-filter: blur(24px) saturate(1.32);
      -webkit-backdrop-filter: blur(24px) saturate(1.32);
    }

    .emoji-panel.show {
      display: grid;
    }

    .emoji-panel button {
      width: 100%;
      aspect-ratio: 1;
      border: 0;
      border-radius: 14px;
      display: grid;
      place-items: center;
      background: rgba(255,255,255,.58);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.8);
      font-size: 21px;
      line-height: 1;
    }

    .input {
      width: 100%;
      min-width: 0;
      height: 42px;
      outline: none;
      border: 1px solid rgba(198, 216, 242, .9);
      border-radius: 999px;
      padding: 0 15px;
      color: #22345f;
      background: rgba(255,255,255,.96);
      box-shadow: var(--shadow-soft);
      font-size: 13px;
    }

    .input::placeholder {
      color: #9aa8bc;
    }

    .send {
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: white;
      background: linear-gradient(135deg, var(--blue), var(--violet));
      box-shadow: 0 12px 22px rgba(71, 92, 225, .22);
    }

    .send.stop-mode {
      width: 42px;
      height: 42px;
      padding: 0;
      border-radius: 50%;
      background: linear-gradient(135deg, #e05262, #c52f4c);
    }

    .hero {
      min-height: 166px;
      padding: 10px 0 0;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 124px;
      align-items: center;
      gap: 8px;
      position: relative;
      z-index: 2;
      overflow: hidden;
      transition:
        min-height .32s cubic-bezier(.22, .86, .28, 1),
        padding .32s cubic-bezier(.22, .86, .28, 1),
        grid-template-columns .32s cubic-bezier(.22, .86, .28, 1),
        gap .32s cubic-bezier(.22, .86, .28, 1);
    }

    .screen.chat-expanded .hero {
      min-height: 42px;
      padding-top: 0;
      grid-template-columns: minmax(0, 1fr) 0;
      align-items: center;
      gap: 0;
    }

    .screen.chat-expanded .eyebrow-row {
      margin-bottom: 0;
    }

    .screen.chat-expanded .hello h2 {
      max-height: 0;
      margin: 0;
      opacity: 0;
      overflow: hidden;
      pointer-events: none;
      transform: translateY(-8px);
    }

    .screen.chat-expanded .mascot {
      opacity: 0;
      height: 0;
      overflow: hidden;
      pointer-events: none;
      transform: translate3d(18px, -10px, 0) scale(.88);
      visibility: hidden;
    }

    .screen.chat-expanded .ask-panel {
      margin: 4px 0 0;
      padding: 8px 8px 10px;
      border-radius: 22px;
      overflow: visible;
    }

    .screen.chat-expanded .ask-panel .section-title {
      max-height: 0;
      margin-bottom: 0;
      padding-top: 0;
      padding-bottom: 0;
      opacity: 0;
      transform: translateY(-6px);
      pointer-events: none;
    }

    .screen.chat-expanded .scenario-grid {
      /* 窄屏无法同时容纳五个「图标 + 完整文字」入口；改为横向滑动，
         每个入口保留最小可读宽度，避免文字被图标挤掉。 */
      display: flex;
      gap: 6px;
      margin: 0;
      padding: 0 1px 2px;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-snap-type: x proximity;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-x;
    }

    .screen.chat-expanded .scenario-grid::-webkit-scrollbar { display: none; }

    .screen.chat-expanded .scenario-card {
      flex: 0 0 86px;
      min-width: 86px;
      min-height: 38px;
      border-radius: 999px;
      padding: 0 6px 0 5px;
      flex-direction: row;
      justify-content: center;
      gap: 4px;
      scroll-snap-align: start;
    }

    .screen.chat-expanded .scenario-card::before,
    .screen.chat-expanded .scenario-card small {
      display: none;
    }

    .screen.chat-expanded .scenario-icon {
      width: 22px;
      height: 22px;
      min-width: 22px;
      flex: 0 0 22px;
      border-radius: 50%;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.38), 0 8px 14px rgba(72, 82, 228, .16);
    }

    .screen.chat-expanded .scenario-icon svg {
      width: 13px;
      height: 13px;
    }

    .screen.chat-expanded .scenario-card > span:last-child {
      min-width: 0;
      width: auto;
      flex: 0 1 auto;
      display: flex;
      align-items: center;
      overflow: visible;
    }

    .screen.chat-expanded .scenario-card strong {
      min-height: 0;
      padding: 1px 0;
      font-size: 11px;
      line-height: 1.3;
      white-space: nowrap;
      overflow: visible;
    }

    .screen.chat-expanded .chat-control-row {
      margin-top: 4px;
    }

    .chat-control-row {
      min-width: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      margin: 7px 0 4px;
      flex: none;
      transition: margin .32s cubic-bezier(.22, .86, .28, 1);
    }

    .top-menu-toggle-wrap {
      display: flex;
      justify-content: center;
      flex: none;
    }

    .top-menu-toggle {
      min-height: 30px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border: 0;
      border-radius: 999px;
      padding: 0 12px;
      color: #6880a2;
      background: rgba(255,255,255,.22);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.42);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .top-menu-toggle svg { width: 14px; height: 14px; }
    .top-menu-toggle__expand { display: none; }
    .screen.chat-expanded .top-menu-toggle__collapse { display: none; }
    .screen.chat-expanded .top-menu-toggle__expand { display: inline-flex; }

    .eyebrow-row {
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }

    .hello .eyebrow {
      color: #4350b3;
      font-size: 14px;
      font-weight: 600;
    }

    .service-time-chip {
      height: 22px;
      border: 1px solid rgba(255,255,255,.66);
      border-radius: 999px;
      padding: 0 8px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: #2864c9;
      background: rgba(255,255,255,.42);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.58);
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }

    .service-time-chip svg {
      width: 13px;
      height: 13px;
    }

    .hello h2 {
      margin: 0;
      max-height: 64px;
      color: #20316b;
      font-size: 26px;
      line-height: 1.12;
      letter-spacing: 0;
      white-space: nowrap;
      opacity: 1;
      transform: translateY(0);
      transition:
        max-height .28s cubic-bezier(.22, .86, .28, 1),
        margin .28s cubic-bezier(.22, .86, .28, 1),
        opacity .2s ease,
        transform .28s cubic-bezier(.22, .86, .28, 1);
    }

    .hello p {
      margin: 9px 0 0;
      color: #5e6f91;
      font-size: 12px;
      line-height: 1.45;
    }

    .mascot {
      height: 166px;
      align-self: end;
      background: none;
      box-shadow: none;
      position: relative;
      overflow: visible;
      z-index: 1;
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
      transform-origin: right bottom;
      visibility: visible;
      transition:
        height .32s cubic-bezier(.22, .86, .28, 1),
        opacity .18s ease,
        transform .32s cubic-bezier(.22, .86, .28, 1),
        visibility 0s linear 0s;
    }

    .mascot-img {
      position: absolute;
      right: -10px;
      bottom: -6px;
      width: 152px;
      height: auto;
      display: block;
      object-fit: contain;
      filter: drop-shadow(0 18px 24px rgba(55, 75, 125, .14));
    }

    .glass-card,
    .white-card,
    .order-card,
    .queue-card,
    .side-card {
      border: 1px solid rgba(255,255,255,.72);
      border-radius: var(--radius);
      background:
        linear-gradient(145deg, rgba(255,255,255,.72), rgba(255,255,255,.34)),
        var(--card);
      backdrop-filter: var(--glass);
      -webkit-backdrop-filter: var(--glass);
      box-shadow: var(--shadow);
    }

    .glass-card,
    .white-card,
    .queue-card { padding: 15px; }

    .section-title {
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .title-left {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }

    .title-left b {
      color: #22325e;
      font-size: 16px;
      line-height: 1.2;
    }

    .bar {
      width: 5px;
      height: 20px;
      border-radius: 999px;
      background: linear-gradient(180deg, var(--violet), var(--cyan));
      flex: none;
    }

    .tag {
      min-height: 25px;
      border-radius: 999px;
      padding: 5px 9px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: #4b6388;
      background: rgba(238, 245, 255, .92);
      font-size: 11px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
    }

    .tag.green { color: #07825e; background: #e9fff6; }
    .tag.orange { color: #b26012; background: #fff4e6; }

    .ask-panel {
      margin: -20px -4px 0;
      padding: 14px 14px 18px;
      border: 1px solid rgba(255,255,255,.52);
      border-radius: 28px;
      background: rgba(255,255,255,.18);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.48),
        0 16px 42px rgba(78, 102, 153, .08);
      backdrop-filter: blur(22px) saturate(1.18);
      -webkit-backdrop-filter: blur(22px) saturate(1.18);
      position: relative;
      z-index: 3;
      transition:
        margin .32s cubic-bezier(.22, .86, .28, 1),
        padding .32s cubic-bezier(.22, .86, .28, 1),
        border-radius .32s cubic-bezier(.22, .86, .28, 1);
    }

    .ask-panel .section-title {
      margin-bottom: 10px;
      padding: 0 2px;
      max-height: 28px;
      opacity: 1;
      overflow: hidden;
      transform: translateY(0);
      transition:
        max-height .25s cubic-bezier(.22, .86, .28, 1),
        margin .25s cubic-bezier(.22, .86, .28, 1),
        padding .25s cubic-bezier(.22, .86, .28, 1),
        opacity .18s ease,
        transform .25s cubic-bezier(.22, .86, .28, 1);
    }

    .scenario-grid {
      display: flex;
      gap: 14px;
      margin: 0 -14px 0 0;
      padding: 2px 14px 0 0;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      touch-action: pan-x;
      transition:
        gap .32s cubic-bezier(.22, .86, .28, 1),
        margin .32s cubic-bezier(.22, .86, .28, 1),
        padding .32s cubic-bezier(.22, .86, .28, 1);
    }

    .human-chat-active .scenario-grid {
      display: none;
    }

    .human-chat-active .ask-panel {
      display: none;
    }

    .human-chat-active .screen.chat-expanded .scenario-grid {
      display: none;
    }

    .scenario-grid::-webkit-scrollbar { display: none; }

    .scenario-card {
      flex: 0 0 118px;
      min-height: 150px;
      border: 0;
      border-radius: 30px;
      padding: 17px 10px 13px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      gap: 10px;
      position: relative;
      overflow: hidden;
      text-align: center;
      color: #20335f;
      background:
        radial-gradient(circle at 52% 29%, rgba(255,255,255,.96) 0 28px, rgba(255,255,255,0) 58px),
        radial-gradient(circle at 50% 18%, rgba(118, 104, 255, .13), transparent 43%),
        linear-gradient(154deg, rgba(255,255,255,.90), rgba(255,255,255,.62) 48%, rgba(255,255,255,.78));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.94),
        0 8px 22px rgba(98, 113, 174, .07);
      cursor: pointer;
      scroll-snap-align: start;
      transition:
        flex-basis .32s cubic-bezier(.22, .86, .28, 1),
        min-width .32s cubic-bezier(.22, .86, .28, 1),
        min-height .32s cubic-bezier(.22, .86, .28, 1),
        padding .32s cubic-bezier(.22, .86, .28, 1),
        border-radius .32s cubic-bezier(.22, .86, .28, 1),
        gap .32s cubic-bezier(.22, .86, .28, 1);
    }

    .scenario-card::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background:
        linear-gradient(180deg, rgba(255,255,255,.78), rgba(255,255,255,0) 42%);
      pointer-events: none;
    }

    .scenario-icon {
      width: 48px;
      height: 48px;
      min-width: 48px;
      flex: 0 0 48px;
      border-radius: 20px;
      display: grid;
      place-items: center;
      position: relative;
      z-index: 1;
      color: white;
      background:
        radial-gradient(circle at 35% 28%, rgba(255,255,255,.56), transparent 22%),
        linear-gradient(145deg, #3d86ff, #5d49ff);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.46),
        0 14px 24px rgba(72, 82, 228, .24);
    }

    .scenario-card:nth-child(2) .scenario-icon {
      background:
        radial-gradient(circle at 35% 28%, rgba(255,255,255,.58), transparent 22%),
        linear-gradient(145deg, #8c63ff, #4e52ff);
    }

    .scenario-card:nth-child(3) .scenario-icon {
      background:
        radial-gradient(circle at 35% 28%, rgba(255,255,255,.56), transparent 22%),
        linear-gradient(145deg, #ffc247, #ff8b31);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.46),
        0 14px 24px rgba(255, 145, 49, .22);
    }

    .scenario-card:nth-child(4) .scenario-icon {
      background:
        radial-gradient(circle at 35% 28%, rgba(255,255,255,.56), transparent 22%),
        linear-gradient(145deg, #2ed5bf, #2177ff);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.46),
        0 14px 24px rgba(33, 119, 255, .2);
    }

    .scenario-icon svg { width: 22px; height: 22px; flex: none; stroke-width: 2.35; }

    .scenario-card > span:last-child {
      position: relative;
      z-index: 1;
      width: 100%;
      display: grid;
      justify-items: center;
    }

    .scenario-card strong {
      display: block;
      min-height: 34px;
      color: #1f2e64;
      font-size: 14px;
      line-height: 1.28;
      font-weight: 700;
    }

    .scenario-card small {
      min-width: 72px;
      height: 26px;
      margin-top: 6px;
      border-radius: 999px;
      padding: 0 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: white;
      background: linear-gradient(135deg, #2c81ff, #5048ff);
      box-shadow: 0 10px 18px rgba(62, 83, 235, .24);
      font-size: 11px;
      line-height: 1;
      font-weight: 600;
    }

    .scene-tips {
      margin: 18px 0 0;
      padding: 0 2px;
      color: #6b7b98;
      font-size: 12px;
      line-height: 1.58;
    }

    .user-summary {
      min-width: 0;
      display: flex;
      align-items: center;
    }

    .user-summary {
      height: 34px;
      border-radius: 999px;
      padding: 4px 8px 4px 4px;
      gap: 6px;
      background: rgba(255,255,255,.58);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.62),
        0 8px 20px rgba(55, 85, 146, .10);
      backdrop-filter: blur(18px) saturate(1.2);
      -webkit-backdrop-filter: blur(18px) saturate(1.2);
    }

    .user-avatar {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      flex: none;
      color: #fff;
      background: linear-gradient(135deg, #5d8fff, #7b67ff);
      font-size: 12px;
      font-weight: 700;
    }

    .user-identity {
      min-width: 0;
      display: grid;
      gap: 2px;
      color: #22335f;
    }

    .user-identity strong {
      max-width: 58px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 11px;
      line-height: 1;
    }

    .member-line {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 10px;
      line-height: 1;
      color: #6f83a8;
      white-space: nowrap;
    }

    .vip-pill {
      border-radius: 999px;
      padding: 2px 6px;
      color: #955f00;
      background: linear-gradient(135deg, #fff7bd, #ffd85e);
      font-weight: 800;
    }

    .history-wrap {
      min-width: 0;
      margin: 0;
      display: flex;
      justify-content: center;
      flex: 0 1 auto;
    }

    .history-toggle {
      width: fit-content;
      max-width: 100%;
      min-height: 30px;
      border: 0;
      border-radius: 999px;
      padding: 0 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #6880a2;
      background: rgba(255,255,255,.22);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.42);
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
    }

    .history-toggle span { overflow: hidden; text-overflow: ellipsis; }

    .history-inline-status {
      justify-self: center;
      width: min(78%, 260px);
      min-height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: #7b8ca7;
      font-size: 11px;
      line-height: 1.2;
      white-space: nowrap;
    }

    .history-inline-status::before,
    .history-inline-status::after {
      content: "";
      height: 1px;
      flex: 1;
      background: linear-gradient(90deg, rgba(123,140,167,0), rgba(123,140,167,.24));
    }

    .history-inline-status::after {
      background: linear-gradient(90deg, rgba(123,140,167,.24), rgba(123,140,167,0));
    }

    .history-inline-status.loading::before {
      content: "";
      width: 11px;
      min-width: 11px;
      height: 11px;
      border: 2px solid rgba(72, 116, 198, .18);
      border-top-color: #4078ee;
      border-radius: 50%;
      display: inline-block;
      flex: none;
      background: none;
      animation: spin .8s linear infinite;
    }

    .history-inline-status.loading::after {
      display: none;
    }

    .history-date-divider {
      justify-self: center;
      border-radius: 999px;
      padding: 5px 10px;
      color: #73829a;
      background: rgba(255,255,255,.42);
      font-size: 11px;
      line-height: 1;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.54);
    }

    [data-unified-message-key] {
      display: contents;
    }

    [data-unified-message-key].history-focus > .message,
    [data-unified-message-key].history-focus > .system-note {
      animation: history-focus-pulse 1.2s ease;
    }

    @keyframes history-focus-pulse {
      0%, 100% { filter: none; }
      35% { filter: drop-shadow(0 0 10px rgba(64, 120, 238, .42)); }
    }

    .chat-scroll-viewport {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overflow-anchor: none;
      overscroll-behavior-y: contain;
      overscroll-behavior-x: none;
      /* 取消双重翻转后保持原来的可见边距。 */
      padding: 12px 0 8px 2px;
      scrollbar-width: none;
      scroll-behavior: auto;
      touch-action: pan-y;
    }

    .chat-scroll-viewport::-webkit-scrollbar { display: none; }

    .chat-list {
      position: relative;
      display: grid;
      grid-auto-rows: max-content;
      align-content: start;
      gap: 12px;
      min-height: 100%;
    }

    /* 每次新提问形成一个独立问答页：短答案也至少占满当前聊天视口，
       长答案则自然向下增长。 */
    .qa-turn {
      box-sizing: border-box;
      min-width: 0;
      min-height: var(--qa-turn-viewport-height, 100%);
      display: grid;
      grid-auto-rows: max-content;
      align-content: start;
      gap: 12px;
      transform-origin: center top;
      animation: qa-turn-fill-in .38s cubic-bezier(.22, .86, .28, 1) both;
      transition: min-height .32s cubic-bezier(.22, .86, .28, 1);
    }

    .qa-turn.is-complete {
      min-height: 0;
      animation: none;
    }

    @keyframes qa-turn-fill-in {
      from {
        opacity: .24;
        transform: translateY(22px) scale(.992);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .message {
      display: grid;
      gap: 8px;
      align-items: start;
    }

    .message.ai {
      grid-template-columns: 34px minmax(0, 1fr);
      justify-items: start;
    }

    .message.user {
      grid-template-columns: minmax(0, 1fr) 34px;
      justify-items: end;
    }

    .msg-avatar {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      overflow: hidden;
      color: #fff;
      background: linear-gradient(135deg, #2c81ff, #6757ff);
      box-shadow: var(--shadow-soft);
      font-size: 13px;
      font-weight: 700;
    }

    .msg-avatar img {
      width: 44px;
      height: 44px;
      object-fit: cover;
      object-position: 50% 22%;
    }

    .message.user .msg-avatar {
      grid-column: 2;
      background: linear-gradient(135deg, #8d9dff, #547bff);
    }

    .msg-body {
      display: grid;
      gap: 5px;
      min-width: 0;
      width: fit-content;
      max-width: 100%;
    }

    .message.ai .msg-body {
      width: 100%;
      justify-items: start;
    }

    .message.user .msg-body {
      grid-column: 1;
      grid-row: 1;
      justify-items: end;
    }

    .msg-meta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #7a8aa5;
      font-size: 10px;
      line-height: 1;
    }

    .message.user .msg-meta {
      justify-content: flex-end;
    }

    .bubble {
      width: fit-content;
      max-width: min(100%, 282px);
      border-radius: 19px;
      padding: 12px 13px;
      font-size: 14px;
      line-height: 1.55;
      box-shadow: var(--shadow-soft);
      overflow-wrap: anywhere;
    }

    .bubble p {
      margin: 0 0 8px;
    }

    .bubble p:last-child,
    .bubble ul:last-child,
    .bubble ol:last-child {
      margin-bottom: 0;
    }

    .bubble ul,
    .bubble ol {
      margin: 0 0 8px;
      padding-left: 18px;
    }

    .bubble li {
      margin: 0 0 6px;
      padding-left: 1px;
    }

    .bubble strong {
      color: #172a62;
      font-weight: 700;
    }

    .bubble em {
      color: #42557a;
      font-style: normal;
      font-weight: 600;
    }

    .bubble .md-heading {
      margin: 0 0 8px;
      color: #172a62;
      font-size: 14px;
      line-height: 1.45;
      font-weight: 700;
    }

    .bubble .md-gap {
      height: 8px;
    }

    .ai .bubble {
      width: 100%;
      max-width: none;
      box-sizing: border-box;
      border: 1px solid rgba(255,255,255,.78);
      border-top-left-radius: 8px;
      color: #263752;
      background: rgba(255,255,255,.62);
      backdrop-filter: blur(18px) saturate(1.28);
      -webkit-backdrop-filter: blur(18px) saturate(1.28);
      isolation: isolate;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
    }

    /* 人工消息保持相同尺寸和浅色背景，避免在滚动层上叠加滤镜。 */
    .message.human-agent .bubble {
      background: #f8fbff;
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
      -webkit-backface-visibility: visible;
      backface-visibility: visible;
      isolation: auto;
    }

    .ai .bubble.streaming::after {
      display: none;
    }

    /* mainQA 的结构化回答：保持在 AI 气泡内，避免卡片脱离聊天时间线。 */
    .mainqa-stream-host, .mainqa-answer, [data-mainqa-answer-cards] { box-sizing: border-box; width: 100%; min-width: 0; max-width: 100%; }
    .mainqa-answer { overflow: hidden; }
    /* 订购/推荐卡本身就是答案容器，不额外套一层通用白色聊天气泡。 */
    .mainqa-card-answer { width: 100%; min-width: 0; max-width: 100%; }
    .mainqa-card-answer .qa-cards { margin-top: 0; }
    .mainqa-answer .mainqa-text { min-width: 0; }
    .mainqa-think { margin: 0 0 10px; border: 1px solid rgba(65, 91, 150, .14); border-radius: 12px; background: rgba(238, 243, 255, .68); overflow: hidden; }
    .mainqa-think summary { padding: 8px 10px; color: #526586; font-size: 12px; cursor: pointer; }
    .mainqa-think-content { padding: 0 10px 10px; color: #63738f; font-size: 12px; white-space: pre-wrap; }
    /* 主问答开始实际吐字后，在最后一个字右侧保留一段均匀的低饱和尾光。 */
    .mainqa-answer.streaming::after { display: none; }
    .mainqa-answer--typing .mainqa-text > :last-child:not(ul):not(ol)::after,
    .mainqa-answer--typing .mainqa-text > ul:last-child > li:last-child::after,
    .mainqa-answer--typing .mainqa-text > ol:last-child > li:last-child::after {
      content: "";
      width: 22px;
      height: .58em;
      margin-left: 2px;
      border-radius: 999px;
      display: inline-block;
      vertical-align: -.02em;
      background: linear-gradient(90deg, rgba(126, 137, 157, .2), rgba(126, 137, 157, .13) 62%, rgba(126, 137, 157, 0));
      filter: blur(2.8px);
      box-shadow: 2px 0 8px rgba(126, 137, 157, .12);
      transform-origin: center;
      will-change: opacity, transform, filter;
      animation: mainqa-codex-tail-glow 1.2s ease-in-out infinite;
    }
    @keyframes mainqa-codex-tail-glow {
      0%, 36% { opacity: .72; transform: translateX(0) scaleX(1); filter: blur(2.6px); }
      68%, 100% { opacity: .18; transform: translateX(4px) scaleX(.88); filter: blur(3.4px); }
    }
    /* 问答尚未出字时用轻量状态行，不再占用一整张大 loading 卡。 */
    .mainqa-loading { display: flex; align-items: center; gap: 9px; min-height: 38px; padding: 2px 1px; color: #607396; }
    .mainqa-loading-orbit { position: relative; width: 22px; height: 22px; flex: 0 0 22px; border: 2px solid rgba(75,124,255,.16); border-top-color: #4b7cff; border-radius: 50%; animation: mainqa-spin .78s linear infinite; }
    .mainqa-loading-orbit::after { content: ""; position: absolute; right: -2px; top: 1px; width: 4px; height: 4px; border-radius: 50%; background: #8b6cff; box-shadow: 0 0 7px rgba(128,104,255,.75); }
    .mainqa-loading-copy { min-width: 0; line-height: 1.35; }
    .mainqa-loading-copy b { display: block; overflow: hidden; color: #40577f; font-size: 12px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
    .mainqa-loading-copy span { display: block; margin-top: 2px; color: #93a0b5; font-size: 10px; }
    .mainqa-loading-dots { display: inline-flex; gap: 3px; margin-left: auto; align-items: center; }
    .mainqa-loading-dots i { width: 4px; height: 4px; border-radius: 50%; background: #7c99e5; animation: mainqa-dot 1.05s ease-in-out infinite; }
    .mainqa-loading-dots i:nth-child(2) { animation-delay: .14s; }.mainqa-loading-dots i:nth-child(3) { animation-delay: .28s; }
    .mainqa-section { margin-top: 10px; }
    .mainqa-route-lazy-placeholder { display: grid; min-height: 200px; place-items: center; border-radius: 12px; color: #71809b; background: linear-gradient(135deg, #edf5ff, #f4efff); font-size: 12px; }
    .mainqa-route-lazy-placeholder::before { content: "地图将在显示时加载"; }
    .mainqa-section-title { margin: 0 0 7px; color: #42567d; font-size: 12px; font-weight: 700; }
    .mainqa-card-row { display: grid; gap: 8px; }
    .mainqa-card { display: grid; grid-template-columns: 62px minmax(0,1fr); gap: 8px; align-items: center; padding: 8px; border: 1px solid rgba(90,110,160,.12); border-radius: 12px; background: rgba(255,255,255,.76); color: inherit; text-align: left; }
    .mainqa-card-image { width: 62px; height: 52px; border-radius: 9px; object-fit: cover; background: #e8edf8; }
    .mainqa-card-name { display: block; color: #273c67; font-size: 13px; font-weight: 700; }
    .mainqa-card-meta { display: block; margin-top: 3px; color: #71809b; font-size: 11px; line-height: 1.35; }
    .mainqa-card-price { display: block; margin-top: 4px; color: #e66b38; font-size: 12px; font-weight: 700; }
    .mainqa-scenic-card { position: relative; display: grid; grid-template-columns: 92px minmax(0,1fr); gap: 10px; padding: 10px; border: 1px solid #e2e8f0; border-radius: 14px; color: inherit; background: #fff; text-decoration: none; }
    .mainqa-scenic-image { width: 92px; height: 92px; border-radius: 10px; object-fit: cover; background: #edf1f7; }.mainqa-scenic-title { display: block; padding-right: 24px; color: #1d2129; font-size: 14px; font-weight: 700; line-height: 1.4; }
    .mainqa-scenic-tags { display: flex; flex-wrap: wrap; gap: 4px; margin: 6px 0; }.mainqa-scenic-tags span { padding: 2px 5px; border-radius: 4px; color: #4c7de7; background: #edf4ff; font-size: 10px; }.mainqa-scenic-meta { display: block; color: #788397; font-size: 11px; line-height: 1.65; }
    .mainqa-scenic-check { position: absolute; right: 10px; top: 11px; width: 19px; height: 19px; accent-color: #448ef7; }
    .mainqa-folk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }.mainqa-folk-card { overflow: hidden; border-radius: 12px; color: inherit; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.06); text-decoration: none; }.mainqa-folk-image { width: 100%; height: 94px; display: block; object-fit: cover; background: #edf1f7; }.mainqa-folk-copy { display: block; padding: 9px; }.mainqa-folk-title { display: block; overflow: hidden; color: #1d2129; font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }.mainqa-folk-desc { display: -webkit-box; overflow: hidden; margin-top: 4px; color: #696c6f; font-size: 11px; line-height: 1.45; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
    .mainqa-hotel-card { display: grid; grid-template-columns: 100px minmax(0,1fr); gap: 10px; padding: 10px; border-radius: 12px; color: inherit; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.06); text-decoration: none; }.mainqa-hotel-image { width: 100px; height: 82px; border-radius: 9px; object-fit: cover; background: #edf1f7; }.mainqa-hotel-title { display: block; color: #1d2129; font-size: 14px; font-weight: 700; }.mainqa-hotel-detail { display: block; margin-top: 5px; color: #6f7a8e; font-size: 11px; line-height: 1.45; }.mainqa-hotel-price { display: block; margin-top: 5px; color: #ef6d42; font-size: 13px; font-weight: 700; }
    .mainqa-route { padding: 9px; border-radius: 12px; background: linear-gradient(135deg, rgba(224,242,255,.85), rgba(246,239,255,.82)); border: 1px solid rgba(92,132,200,.14); }
    .mainqa-route-day + .mainqa-route-day { margin-top: 8px; padding-top: 8px; border-top: 1px dashed rgba(96,119,160,.22); }
    .mainqa-route-day b { display: block; color: #36568d; font-size: 12px; }
    .mainqa-route-day span { display: block; margin-top: 3px; color: #63738d; font-size: 12px; }
    .mainqa-actions, .mainqa-suggestions { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }
    .mainqa-actions--route { align-items: center; justify-content: space-between; }
    .mainqa-actions__primary { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
    .mainqa-actions button, .mainqa-suggestions button, .mainqa-link { border: 1px solid rgba(61,104,208,.19); border-radius: 999px; padding: 6px 10px; color: #3562c9; background: rgba(255,255,255,.72); font: inherit; font-size: 12px; line-height: 1.2; cursor: pointer; text-decoration: none; }
    .mainqa-actions [data-mainqa-route="collect"] { position: relative; overflow: hidden; border-color: transparent; color: #fff; background: linear-gradient(135deg, #6d5cff, #a35dff); box-shadow: 0 6px 14px rgba(112, 86, 240, .28); }
    .mainqa-actions [data-mainqa-route="collect"]::before { content: "✦"; margin-right: 4px; color: #ffe9a8; }
    .mainqa-actions [data-mainqa-route="collect"].is-collected { border-color: #13b070; color: #13b070; background: #f6fff7; box-shadow: none; }
    .mainqa-actions [data-mainqa-route="collect"].is-collected::before { display: none; }
    .mainqa-suggestions button { white-space: normal; text-align: left; }
    .mainqa-guide { margin-top: 10px; padding: 8px 10px; border-radius: 10px; color: #84622a; background: rgba(255,246,220,.78); font-size: 12px; }
    .mainqa-trip-suggest { margin-top: 16px; }.mainqa-trip-suggest > div { margin-bottom: 10px; color: #71809b; font-size: 13px; }.mainqa-trip-suggest button { display: block; width: 100%; margin-top: 8px; padding: 9px 11px; border: 0; border-radius: 12px; color: #448ef7; background: #fff; box-shadow: 0 4px 10px rgba(30,141,161,.04); font: inherit; font-size: 13px; text-align: left; }
    .mainqa-city-card { overflow: hidden; border-radius: 12px; border: 1px solid rgba(77,111,189,.17); background: rgba(255,255,255,.78); }
    .mainqa-city-card summary { display: flex; align-items: center; justify-content: space-between; padding: 10px; color: #fff; background: linear-gradient(105deg, #557ad1, #8e6dd5); font-weight: 700; cursor: pointer; }
    .mainqa-city-card p { margin: 0; padding: 0 10px 7px; font-size: 12px; color: #63738d; }
    .mainqa-city-card p:first-of-type { padding-top: 9px; }
    .mainqa-city-card label, .mainqa-spot-check { display: inline-flex; align-items: center; gap: 5px; color: #fff; font-size: 12px; font-weight: 500; }
    .mainqa-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .mainqa-grid .mainqa-card { display: block; padding: 0; overflow: hidden; }
    .mainqa-grid .mainqa-card-image { width: 100%; height: 78px; border-radius: 0; }
    .mainqa-grid .mainqa-card > span:last-child { display: block; padding: 7px; }
    .mainqa-select-card { position: relative; }
    .mainqa-select-card input { position: absolute; top: 8px; right: 8px; width: 17px; height: 17px; accent-color: #426df0; }
    .mainqa-order { position: relative; display: block; min-height: 58px; padding: 11px 70px 11px 12px; border-radius: 12px; color: #25365f; background: linear-gradient(105deg, rgba(222,232,255,.94), rgba(248,244,255,.95)); border: 1px solid rgba(100,124,190,.17); text-decoration: none; }
    .mainqa-order::after { content: "✈"; position: absolute; right: 17px; top: 16px; color: #6384db; font-size: 23px; } .mainqa-order.train::after { content: "🚄"; } .mainqa-order.activity::after { content: "🎫"; }
    .mainqa-order-title { display: block; font-weight: 700; } .mainqa-order-meta { display: block; margin-top: 5px; color: #71809b; font-size: 12px; }
    @keyframes mainqa-spin { to { transform: rotate(360deg); } } @keyframes mainqa-dot { 0%,100% { transform: translateY(0); opacity:.35; } 50% { transform: translateY(-3px); opacity:1; } } @keyframes mainqa-pulse { 0% { box-shadow: 0 0 0 0 rgba(75,124,255,.27); } 75%,100% { box-shadow: 0 0 0 6px rgba(75,124,255,0); } }
    .mainqa-answer .mainqa-entity-link { color: #356be0; font-weight: 700; text-decoration: underline; text-decoration-color: rgba(53,107,224,.34); text-underline-offset: 2px; cursor: pointer; }
    .mainqa-answer .mainqa-markdown-link { color: #356be0; text-decoration: underline; text-underline-offset: 2px; }
    .mainqa-answer .md-table-wrap { max-width: 100%; margin: 10px 0; overflow-x: auto; overflow-y: hidden; border: 1px solid rgba(82,112,177,.18); border-radius: 10px; background: rgba(255,255,255,.76); -webkit-overflow-scrolling: touch; }
    .mainqa-answer .md-table { width: max-content; min-width: 100%; border-collapse: collapse; color: #405373; font-size: 12px; line-height: 1.5; }
    .mainqa-answer .md-table th, .mainqa-answer .md-table td { min-width: 76px; padding: 8px 10px; border-right: 1px solid rgba(82,112,177,.13); border-bottom: 1px solid rgba(82,112,177,.13); text-align: left; vertical-align: top; word-break: break-word; }
    .mainqa-answer .md-table th { color: #294d8c; background: linear-gradient(135deg, rgba(226,238,255,.95), rgba(244,239,255,.92)); font-weight: 700; }
    .mainqa-answer .md-table tr:last-child td { border-bottom: 0; }.mainqa-answer .md-table th:last-child, .mainqa-answer .md-table td:last-child { border-right: 0; }

    .user .bubble {
      width: fit-content;
      max-width: min(100%, 252px);
      border-top-right-radius: 8px;
      color: white;
      background: linear-gradient(135deg, var(--blue), var(--violet));
    }

    .bubble img.chat-image {
      width: min(190px, 100%);
      border-radius: 16px;
      display: block;
      object-fit: cover;
      box-shadow: 0 10px 20px rgba(43, 72, 126, .12);
      cursor: zoom-in;
      -webkit-tap-highlight-color: transparent;
    }

    .message.user.image-upload .bubble {
      width: fit-content;
      max-width: min(100%, 266px);
      padding: 10px;
      border-top-right-radius: 8px;
      color: #162233;
      background: rgba(255,255,255,.94);
      border: 1px solid rgba(220, 228, 237, .98);
      box-shadow: 0 10px 20px rgba(43, 72, 126, .08);
    }

    .image-upload-card {
      min-width: 0;
    }

    .image-upload-media {
      position: relative;
      min-width: 0;
      border-radius: 14px;
      overflow: hidden;
      background: #eef4fb;
    }

    .image-upload-preview {
      width: 100%;
      max-width: 246px;
      display: block;
      border-radius: 14px;
      object-fit: cover;
      aspect-ratio: 4 / 3;
    }

    .image-upload-state-layer {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 8px;
      padding: 8px 10px;
      border-radius: 12px;
      display: grid;
      gap: 4px;
      background: rgba(11, 20, 37, .48);
      color: #fff;
      pointer-events: none;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      transition: opacity .18s ease, transform .18s ease;
    }

    .image-upload-card[data-upload-state="failed"] .image-upload-state-layer {
      background: rgba(185, 28, 28, .62);
    }

    .image-upload-card[data-upload-state="success"] .image-upload-state-layer {
      opacity: 0;
      transform: translateY(4px);
    }

    .image-upload-state-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
      border-radius: 999px;
      padding: 4px 8px;
      background: rgba(255,255,255,.16);
      font-size: 11px;
      line-height: 1;
      font-weight: 700;
    }

    .image-upload-state-pill svg {
      width: 14px;
      height: 14px;
      stroke-width: 2.5;
      animation: spin 1s linear infinite;
    }

    .image-upload-card[data-upload-state="failed"] .image-upload-state-pill svg,
    .image-upload-card[data-upload-state="success"] .image-upload-state-pill svg {
      animation: none;
    }

    .image-upload-state-detail {
      font-size: 11px;
      line-height: 1.35;
      color: rgba(255,255,255,.94);
    }

    .image-upload-footer {
      margin-top: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    .image-upload-filename {
      flex: 1 1 auto;
      min-width: 0;
      color: #4a5b74;
      font-size: 11px;
      line-height: 1.35;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .image-upload-retry {
      flex: none;
      display: none;
      align-items: center;
      gap: 4px;
      border: 1px solid rgba(47, 112, 240, .18);
      border-radius: 999px;
      padding: 6px 10px;
      color: #2f70f0;
      background: #eef5ff;
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
    }

    .image-upload-card[data-upload-state="failed"] .image-upload-retry {
      display: inline-flex;
    }

    .image-upload-retry svg {
      width: 13px;
      height: 13px;
      stroke-width: 2.5;
    }

    .source {
      margin-top: 8px;
      min-height: 24px;
      border-radius: 999px;
      padding: 5px 8px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: #3f679f;
      background: #eef6ff;
      font-size: 10px;
      font-weight: 600;
      line-height: 1;
    }

    .source svg { width: 13px; height: 13px; stroke-width: 2.4; }

    .typing-bubble {
      width: 58px;
      min-height: 34px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }

    .typing-bubble span {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #7d91b0;
      animation: typingPulse 1s ease-in-out infinite;
    }

    .typing-bubble span:nth-child(2) { animation-delay: .14s; }
    .typing-bubble span:nth-child(3) { animation-delay: .28s; }

    @keyframes typingPulse {
      0%, 100% { opacity: .35; transform: translateY(0); }
      50% { opacity: 1; transform: translateY(-3px); }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .action-row {
      margin-top: 12px;
      display: flex;
      gap: 10px;
      overflow: auto;
      max-width: min(100%, 326px);
      border-radius: 22px;
      padding: 3px 3px 5px;
      background: linear-gradient(90deg, rgba(232,246,255,0), rgba(255,255,255,.26) 12%, rgba(255,255,255,.26) 88%, rgba(232,246,255,0));
      scrollbar-width: none;
    }

    .action-row::-webkit-scrollbar { display: none; }

    .prompt-list {
      width: min(100%, 322px);
      margin-top: 12px;
      display: grid;
      gap: 10px;
    }

    .prompt-card {
      width: 100%;
      min-height: 78px;
      border: 0;
      border-radius: 18px;
      padding: 11px 12px;
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) 28px;
      gap: 11px;
      align-items: center;
      color: #243860;
      text-align: left;
      background:
        linear-gradient(145deg, rgba(255,255,255,.92), rgba(249,252,255,.72)),
        rgba(255,255,255,.78);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.92),
        0 10px 22px rgba(45, 76, 132, .10);
    }

    .prompt-card > svg:first-child {
      width: 40px;
      height: 40px;
      border-radius: 14px;
      padding: 9px;
      color: #fff;
      background: linear-gradient(135deg, #ff6aa8, #ff3d72);
      box-shadow: 0 10px 18px rgba(255, 65, 116, .22);
    }

    .prompt-card:nth-child(2) > svg:first-child {
      background: linear-gradient(135deg, #ffbd3f, #ff8a24);
      box-shadow: 0 10px 18px rgba(255, 138, 36, .22);
    }

    .prompt-card:nth-child(3) > svg:first-child {
      background: linear-gradient(135deg, #5e8cff, #4b5fff);
      box-shadow: 0 10px 18px rgba(75, 95, 255, .20);
    }

    .prompt-card:nth-child(4) > svg:first-child {
      background: linear-gradient(135deg, #21c6d5, #2285ff);
      box-shadow: 0 10px 18px rgba(34, 133, 255, .18);
    }

    .prompt-copy {
      min-width: 0;
      display: grid;
      justify-items: start;
      gap: 6px;
    }

    .prompt-category {
      border-radius: 6px;
      padding: 3px 7px;
      color: #f04f81;
      background: rgba(255, 91, 145, .10);
      font-size: 10px;
      line-height: 1.2;
      font-weight: 700;
    }

    .prompt-card:nth-child(2) .prompt-category {
      color: #d87913;
      background: rgba(255, 166, 49, .12);
    }

    .prompt-card:nth-child(3) .prompt-category {
      color: #5268d8;
      background: rgba(89, 112, 239, .11);
    }

    .prompt-card:nth-child(4) .prompt-category {
      color: #1689a5;
      background: rgba(29, 181, 197, .11);
    }

    .prompt-question {
      color: #203660;
      font-size: 12.5px;
      line-height: 1.45;
      font-weight: 650;
      overflow-wrap: anywhere;
    }

    .prompt-ask {
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 50%;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #3a56a0;
      background: rgba(255,255,255,.86);
      box-shadow: 0 5px 13px rgba(60, 83, 132, .14);
    }

    .prompt-ask svg {
      width: 14px;
      height: 14px;
      color: #7461ff;
    }

    .small-btn,
    .primary-btn,
    .ghost-btn {
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      white-space: nowrap;
      font-weight: 600;
    }

    .small-btn {
      flex: 0 0 auto;
      min-width: 118px;
      height: 42px;
      border: 1px solid rgba(255,255,255,.78);
      padding: 0 13px 0 9px;
      color: #284068;
      background:
        linear-gradient(145deg, rgba(255,255,255,.78), rgba(241,247,255,.52)),
        rgba(255,255,255,.48);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.86),
        0 10px 22px rgba(45, 76, 132, .10);
      backdrop-filter: blur(18px) saturate(1.22);
      -webkit-backdrop-filter: blur(18px) saturate(1.22);
      font-size: 12.5px;
      letter-spacing: 0;
    }

    .small-btn svg {
      flex: none;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      padding: 6px;
      color: #2f66df;
      background:
        linear-gradient(135deg, rgba(255,255,255,.92), rgba(232,241,255,.82));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.9),
        0 5px 12px rgba(47,102,223,.12);
    }

    .primary-btn,
    .ghost-btn {
      height: 40px;
      border: 0;
      padding: 0 14px;
      font-size: 13px;
    }

    .primary-btn:disabled,
    .ghost-btn:disabled {
      opacity: .62;
      cursor: not-allowed;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 6px 14px rgba(71, 92, 225, .12);
    }

    .primary-btn {
      color: white;
      background: linear-gradient(135deg, var(--blue), var(--violet));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.24),
        0 12px 22px rgba(71, 92, 225, .24),
        0 3px 8px rgba(39, 63, 196, .16);
    }

    .ghost-btn {
      color: #264a79;
      background:
        linear-gradient(135deg, rgba(255,255,255,.94), rgba(238,247,255,.76)),
        rgba(255,255,255,.72);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.82),
        0 10px 20px rgba(55, 82, 132, .12),
        0 2px 6px rgba(55, 82, 132, .08);
    }

    .white-card {
      margin-bottom: 13px;
    }

    .white-card h3,
    .order-card h3,
    .queue-card h3 {
      margin: 0;
      color: var(--title);
      font-size: 19px;
      line-height: 1.25;
      letter-spacing: 0;
    }

    .white-card p,
    .order-card p,
    .queue-card p {
      margin: 8px 0 0;
      color: #5d6d8b;
      font-size: 13px;
      line-height: 1.6;
    }

    .product-row {
      border: 1px solid rgba(255,255,255,.74);
      border-radius: 24px;
      padding: 10px;
      display: grid;
      grid-template-columns: 76px 1fr;
      gap: 11px;
      align-items: center;
      color: #233a68;
      background:
        linear-gradient(145deg, rgba(255,255,255,.72), rgba(255,255,255,.36)),
        rgba(255,255,255,.48);
      backdrop-filter: blur(22px) saturate(1.34);
      -webkit-backdrop-filter: blur(22px) saturate(1.34);
      box-shadow: var(--shadow-soft);
      cursor: pointer;
    }

    .product-row img {
      width: 76px;
      height: 76px;
      border-radius: 19px;
      object-fit: cover;
      display: block;
    }

    .product-row strong {
      display: block;
      color: #1e2f61;
      font-size: 14px;
      line-height: 1.25;
    }

    .product-row small {
      display: block;
      margin-top: 5px;
      color: #7586a5;
      font-size: 11px;
      line-height: 1.4;
    }

    .order-list {
      display: grid;
      gap: 10px;
      max-height: min(58vh, 500px);
      overflow-y: auto;
      padding: 2px 2px 10px;
      scrollbar-width: none;
    }

    .order-list::-webkit-scrollbar { display: none; }

    .order-empty {
      border: 1px dashed rgba(148, 170, 202, .45);
      border-radius: 22px;
      padding: 22px 14px;
      color: #6d7f9b;
      text-align: center;
      background: rgba(255,255,255,.45);
      font-size: 13px;
      line-height: 1.5;
    }

    .drawer-order-card {
      width: 100%;
      border: 1px solid rgba(255,255,255,.78);
      border-radius: 22px;
      padding: 13px 13px 12px;
      display: block;
      color: #223860;
      text-align: left;
      background:
        linear-gradient(145deg, rgba(255,255,255,.82), rgba(255,255,255,.48)),
        rgba(255,255,255,.58);
      box-shadow: 0 12px 26px rgba(47, 78, 129, .12);
      backdrop-filter: blur(24px) saturate(1.32);
      -webkit-backdrop-filter: blur(24px) saturate(1.32);
      cursor: pointer;
    }

    .drawer-order-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .drawer-order-code {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 7px;
      color: #7183a2;
      font-size: 11px;
      font-weight: 600;
    }

    .drawer-order-code svg {
      flex: none;
      width: 15px;
      height: 15px;
      color: #317cf5;
    }

    .drawer-order-code span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .status-badge {
      flex: none;
      height: 24px;
      border-radius: 999px;
      padding: 0 9px;
      display: inline-flex;
      align-items: center;
      color: #087653;
      background: rgba(228, 250, 241, .9);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }

    .drawer-order-title {
      margin: 9px 0 0;
      display: block;
      color: #1d2f62;
      font-size: 14px;
      line-height: 1.32;
      font-weight: 700;
    }

    .drawer-order-merchant {
      margin-top: 5px;
      display: block;
      color: #647793;
      font-size: 12px;
      line-height: 1.35;
    }

    .drawer-order-meta {
      margin-top: 11px;
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 10px;
      align-items: end;
    }

    .drawer-order-detail {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      min-width: 0;
    }

    .drawer-order-detail span {
      min-height: 24px;
      border-radius: 999px;
      padding: 5px 8px;
      display: inline-flex;
      align-items: center;
      color: #4c6383;
      background: rgba(239, 246, 255, .82);
      font-size: 11px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
    }

    .drawer-order-amount {
      color: #ff7d2b;
      font-size: 17px;
      line-height: 1;
      font-weight: 800;
      white-space: nowrap;
    }

    .mini-tags {
      margin-top: 8px;
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .mini-tag {
      height: 22px;
      border-radius: 999px;
      padding: 0 8px;
      display: inline-flex;
      align-items: center;
      color: #456082;
      background: #edf5ff;
      font-size: 10px;
      font-weight: 600;
      white-space: nowrap;
    }

    .order-card {
      width: 96%;
      min-width: min(282px, 100%);
      border: 0;
      border-radius: 24px;
      padding: 15px 13px 13px;
      overflow: hidden;
      position: relative;
      background:
        radial-gradient(circle at 0 54%, rgba(238,247,255,1) 0 12px, transparent 13px),
        radial-gradient(circle at 100% 54%, rgba(238,247,255,1) 0 12px, transparent 13px),
        radial-gradient(circle at 12% 0%, rgba(77, 125, 255, .16), transparent 38%),
        linear-gradient(145deg, rgba(255,255,255,.96), rgba(245,250,255,.76) 58%, rgba(255,255,255,.9));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.96),
        0 18px 34px rgba(42, 70, 128, .14),
        0 5px 12px rgba(42, 70, 128, .08);
    }

    .order-card::after {
      content: "";
      position: absolute;
      right: -34px;
      top: -38px;
      width: 112px;
      height: 112px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(92, 107, 255, .20), rgba(92, 107, 255, 0) 68%);
      pointer-events: none;
    }

    .order-tagbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      position: relative;
      z-index: 1;
    }

    .order-label {
      height: 24px;
      border-radius: 999px;
      padding: 0 9px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      background:
        linear-gradient(135deg, rgba(54, 132, 255, .96), rgba(107, 88, 255, .96));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.28),
        0 10px 18px rgba(65, 82, 220, .16);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0;
    }

    .order-card-head {
      min-width: 0;
      margin-top: 9px;
      display: block;
      position: relative;
      z-index: 1;
    }

    .order-card-head strong {
      display: -webkit-box;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      color: #1d2f62;
      font-size: 15px;
      line-height: 1.38;
    }

    .order-card-meta {
      margin-top: 8px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 8px;
      position: relative;
      z-index: 1;
    }

    .order-card-meta .status-badge {
      height: 22px;
      padding: 0 8px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.72);
    }

    .order-card-code {
      min-width: 0;
      border-radius: 999px;
      padding: 5px 9px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: #6d7f9b;
      background: rgba(238, 246, 255, .78);
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .order-card-code svg {
      width: 13px;
      height: 13px;
      color: #477cf3;
    }

    .order-body {
      margin-top: 12px;
      border-top: 1px dashed rgba(94, 124, 172, .16);
      padding: 12px 0 0;
      position: relative;
      z-index: 1;
    }

    .order-info-foot {
      margin-top: 10px;
      border-top: 1px solid rgba(121, 150, 193, .14);
      padding-top: 11px;
      display: flex;
      justify-content: space-between;
      gap: 12px;
      align-items: center;
      color: #667796;
      font-size: 12px;
      line-height: 1.4;
    }

    .info-grid {
      margin-top: 10px;
      display: grid;
      gap: 8px;
    }

    .info-row {
      display: grid;
      grid-template-columns: 72px 1fr;
      gap: 10px;
      align-items: start;
      color: #233759;
      font-size: 13px;
      line-height: 1.45;
    }

    .info-row span:first-child {
      color: #7a8aa6;
      font-weight: 600;
    }

    .wide-actions {
      margin-top: 14px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .wide-actions button {
      border-radius: 15px;
    }

    .product-list {
      display: grid;
      gap: 11px;
      margin-top: 13px;
    }

    .product-row {
      grid-template-columns: 78px 1fr auto;
    }

    .product-row img {
      width: 78px;
      height: 74px;
    }

    .product-row .cta {
      color: #f07121;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }

    .queue-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      color: #1d2e59;
      font-size: 15px;
      font-weight: 600;
    }

    .progress {
      height: 8px;
      margin-top: 14px;
      border-radius: 999px;
      overflow: hidden;
      background: #e5eefb;
    }

    .progress span {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, var(--blue), var(--cyan));
    }

    .handoff-list {
      display: grid;
      gap: 9px;
      margin-top: 14px;
    }

    .handoff {
      min-height: 46px;
      border-radius: 16px;
      padding: 8px 10px;
      display: grid;
      grid-template-columns: 28px 1fr;
      gap: 9px;
      align-items: center;
      color: #31466f;
      background: #f5f9ff;
      font-size: 12px;
      line-height: 1.35;
      font-weight: 600;
    }

    .handoff svg {
      width: 18px;
      height: 18px;
      justify-self: center;
      color: var(--blue);
    }

    .queue-stats {
      margin-top: 13px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }

    .queue-stat {
      min-height: 56px;
      border-radius: 16px;
      padding: 8px 6px;
      display: grid;
      place-items: center;
      gap: 4px;
      color: #233b68;
      background:
        linear-gradient(145deg, rgba(255,255,255,.92), rgba(241,248,255,.72));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.9),
        0 8px 18px rgba(45, 76, 132, .08);
      text-align: center;
    }

    .queue-stat strong {
      color: #276ff2;
      font-size: 18px;
      line-height: 1;
    }

    .queue-stat span {
      color: #7586a5;
      font-size: 10px;
      line-height: 1;
      white-space: nowrap;
    }

    .service-actions {
      margin-top: 13px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
    }

    .service-actions .ghost-btn,
    .service-actions .primary-btn {
      height: 36px;
      border-radius: 14px;
      font-size: 12px;
    }

    .queue-message-action {
      width: min(100%, 282px);
    }

    .queue-message-action .primary-btn {
      width: 100%;
      height: 42px;
      border-radius: 15px;
    }

    .system-note {
      justify-self: center;
      width: fit-content;
      max-width: min(88%, 330px);
      border-radius: 0;
      padding: 3px 6px;
      color: #70819d;
      background: transparent;
      font-size: 11px;
      line-height: 1.45;
      text-align: center;
      box-shadow: none;
    }

    .rating-card {
      min-height: 232px;
      border: 1px solid rgba(255,255,255,.82);
      border-radius: 30px;
      padding: 20px 16px;
      text-align: center;
      background: rgba(255,255,255,.86);
      backdrop-filter: var(--glass);
      -webkit-backdrop-filter: var(--glass);
      box-shadow: var(--shadow);
    }

    .rating-icon {
      width: 72px;
      height: 72px;
      margin: 0 auto 12px;
      border-radius: 26px;
      display: grid;
      place-items: center;
      color: white;
      background: linear-gradient(135deg, var(--blue), var(--violet));
      box-shadow: 0 18px 32px rgba(71, 92, 225, .22);
    }

    .rating-icon svg {
      width: 34px;
      height: 34px;
      stroke-width: 2.2;
    }

    .rating-card h3 {
      margin: 0;
      color: #1f3161;
      font-size: 22px;
      line-height: 1.25;
    }

    .rating-card p {
      margin: 9px auto 0;
      max-width: 280px;
      color: #627391;
      font-size: 13px;
      line-height: 1.55;
    }

    .stars {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 18px;
    }

    .stars button {
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 15px;
      display: grid;
      place-items: center;
      color: #ff9d2f;
      background: #fff8ed;
    }

    .stars button.active {
      color: #fff;
      background: linear-gradient(135deg, #ffbd3f, #ff8a24);
      box-shadow: 0 12px 22px rgba(255, 138, 36, .22);
    }

    .stars svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
      stroke-width: 1.8;
    }

    .rating-textarea,
    .board-field textarea,
    .board-field input {
      width: 100%;
      border: 0;
      outline: 0;
      border-radius: 18px;
      padding: 12px;
      color: #243a62;
      background:
        linear-gradient(145deg, rgba(255,255,255,.92), rgba(239,247,255,.76));
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,.9),
        0 8px 18px rgba(54, 85, 146, .08);
      font: inherit;
      font-size: 13px;
      line-height: 1.45;
    }

    .rating-textarea {
      min-height: 78px;
      margin-top: 14px;
      resize: none;
    }

    .rating-actions {
      margin-top: 14px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .modal-layer {
      position: fixed;
      inset: 0;
      z-index: 100;
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      align-items: end;
      padding:
        max(18px, env(safe-area-inset-top))
        max(18px, env(safe-area-inset-right))
        max(18px, env(safe-area-inset-bottom))
        max(18px, env(safe-area-inset-left));
      background: rgba(232, 242, 252, .98);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      isolation: isolate;
      transition: opacity .24s ease, visibility 0s linear .24s;
    }

    .modal-layer.show {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition-delay: 0s;
    }

    .image-preview {
      position: fixed;
      inset: 0;
      z-index: 1200;
      min-height: 100vh;
      min-height: 100dvh;
      padding:
        max(18px, env(safe-area-inset-top))
        max(16px, env(safe-area-inset-right))
        max(18px, env(safe-area-inset-bottom))
        max(16px, env(safe-area-inset-left));
      display: grid;
      place-items: center;
      background: rgba(4, 10, 24, .94);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity .2s ease, visibility 0s linear .2s;
      touch-action: none;
      overscroll-behavior: contain;
    }

    .image-preview.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition-delay: 0s;
    }

    .image-preview__image {
      position: relative;
      z-index: 1;
      display: block;
      width: auto;
      height: auto;
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border-radius: 10px;
      box-shadow: 0 24px 70px rgba(0, 0, 0, .42);
      cursor: grab;
      user-select: none;
      -webkit-user-select: none;
      -webkit-user-drag: none;
      transform: translate3d(0, 0, 0) scale(1);
      transform-origin: center center;
      transition: none;
      will-change: transform;
    }

    .image-preview__image.dragging {
      cursor: grabbing;
    }

    .image-preview__image.animating {
      transition: transform .2s cubic-bezier(.22, .86, .28, 1);
    }

    .image-preview__close {
      position: absolute;
      z-index: 2;
      top: max(14px, env(safe-area-inset-top));
      right: max(14px, env(safe-area-inset-right));
      width: 42px;
      height: 42px;
      border: 1px solid rgba(255, 255, 255, .24);
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: #fff;
      background: rgba(15, 23, 42, .66);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .image-preview__close svg {
      width: 22px;
      height: 22px;
    }

    body.image-preview-open {
      overflow: hidden;
    }

    .modal-layer > .help-sheet,
    .modal-layer > .upload-sheet {
      opacity: 0;
      transform: translateY(24px) scale(.98);
      transition:
        opacity .2s ease,
        transform .32s cubic-bezier(.22, .86, .28, 1);
    }

    .modal-layer.show > .help-sheet,
    .modal-layer.show > .upload-sheet {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    .help-sheet {
      width: 100%;
      border: 1px solid rgba(255,255,255,.86);
      border-radius: 30px;
      padding: 16px;
      background: rgba(255,255,255,.82);
      box-shadow: 0 24px 70px rgba(28, 45, 83, .26);
      backdrop-filter: blur(26px) saturate(1.36);
      -webkit-backdrop-filter: blur(26px) saturate(1.36);
    }

    .order-sheet {
      width: 100%;
      max-height: calc(100% - 56px);
      border: 1px solid rgba(255,255,255,.86);
      border-bottom: 0;
      border-radius: 30px 30px 0 0;
      padding: 10px 14px max(15px, env(safe-area-inset-bottom));
      display: flex;
      flex-direction: column;
      background:
        linear-gradient(180deg, rgba(255,255,255,.9), rgba(245,249,255,.76)),
        rgba(255,255,255,.7);
      box-shadow: 0 26px 76px rgba(28, 45, 83, .3);
      backdrop-filter: blur(30px) saturate(1.4);
      -webkit-backdrop-filter: blur(30px) saturate(1.4);
    }

    .order-layer {
      padding: 0;
      align-items: end;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity .22s ease, visibility 0s linear .22s;
    }

    .order-layer.show {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition-delay: 0s;
    }

    .order-layer .order-sheet {
      transform: translateY(104%);
      transition: transform .34s cubic-bezier(.22, .86, .28, 1);
    }

    .order-layer.show .order-sheet {
      transform: translateY(0);
    }

    .sheet-grabber {
      width: 42px;
      height: 4px;
      border-radius: 999px;
      margin: 0 auto 13px;
      background: rgba(100, 121, 157, .26);
    }

    .sheet-head {
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .sheet-head strong {
      color: var(--title);
      font-size: 17px;
    }

    .sheet-head small {
      display: block;
      margin-top: 3px;
      color: #71809d;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.35;
    }

    .sheet-close {
      width: 34px;
      height: 34px;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: #29446f;
      background: #edf5ff;
    }

    .help-options {
      display: grid;
      gap: 10px;
    }

    .message-board-form {
      display: grid;
      gap: 10px;
    }

    .board-field {
      display: grid;
      gap: 6px;
    }

    .board-field span {
      color: #5d7194;
      font-size: 12px;
      font-weight: 700;
      line-height: 1;
    }

    .board-field textarea {
      min-height: 96px;
      resize: none;
    }

    .board-upload-row {
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: space-between;
      color: #667796;
      font-size: 12px;
    }

    .board-upload-actions {
      display: flex;
      gap: 8px;
      align-items: center;
      flex: none;
    }

    .board-upload-row .ghost-btn {
      height: 34px;
      flex: none;
      border-radius: 14px;
      font-size: 12px;
    }

    .board-submit {
      height: 34px;
      padding: 0 14px;
      border-radius: 14px;
      font-size: 12px;
      flex: none;
    }

    .upload-sheet {
      width: 100%;
      border: 1px solid rgba(255,255,255,.86);
      border-radius: 30px;
      padding: 16px;
      background: rgba(255,255,255,.84);
      box-shadow: 0 24px 70px rgba(28, 45, 83, .26);
      backdrop-filter: blur(26px) saturate(1.36);
      -webkit-backdrop-filter: blur(26px) saturate(1.36);
    }

    .hidden-file-input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
      pointer-events: none;
    }

    .sheet-desc {
      margin: -3px 2px 12px;
      color: #667796;
      font-size: 12px;
      line-height: 1.5;
    }

    .order-query-panel {
      margin: -2px 0 11px;
      display: grid;
      gap: 9px;
    }

    .order-search {
      height: 42px;
      border: 1px solid rgba(214, 226, 246, .9);
      border-radius: 18px;
      padding: 0 12px;
      display: grid;
      grid-template-columns: 18px 1fr;
      gap: 8px;
      align-items: center;
      color: #6680a3;
      background: rgba(255,255,255,.62);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.8);
    }

    .order-search svg {
      width: 17px;
      height: 17px;
      color: #2e7af2;
    }

    .order-search input {
      width: 100%;
      border: 0;
      outline: 0;
      color: #223860;
      background: transparent;
      font-size: 13px;
    }

    .order-search input::placeholder {
      color: #8a9bb4;
    }

    .order-filter-scroll {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 2px;
      scrollbar-width: none;
    }

    .order-filter-scroll::-webkit-scrollbar { display: none; }

    .order-filter-chip {
      flex: none;
      height: 34px;
      border: 1px solid rgba(197, 209, 226, .95);
      border-radius: 9px;
      padding: 0 13px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #7b8799;
      background: rgba(255,255,255,.72);
      font-size: 13px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(47, 78, 129, .05);
    }

    .order-filter-chip.active {
      border-color: #2582f5;
      color: #fff;
      background: linear-gradient(135deg, #2589ff, #2473f4);
      box-shadow: 0 10px 20px rgba(36, 115, 244, .22);
    }

    .help-option {
      border: 1px solid rgba(213,226,246,.9);
      border-radius: 22px;
      padding: 13px;
      display: grid;
      grid-template-columns: 42px 1fr 22px;
      gap: 11px;
      align-items: center;
      color: #233a68;
      text-align: left;
      background: rgba(255,255,255,.56);
      cursor: pointer;
    }

    .help-option.upload-option {
      width: 100%;
    }

    .help-option > svg:first-child {
      width: 42px;
      height: 42px;
      border-radius: 16px;
      padding: 10px;
      color: white;
      background: linear-gradient(135deg, var(--blue), var(--violet));
    }

    .help-option > svg:last-child {
      width: 20px;
      height: 20px;
      color: #1f3868;
      padding: 0;
      background: none;
    }

    .help-option strong {
      display: block;
      font-size: 14px;
    }

    .help-option small {
      display: block;
      margin-top: 4px;
      color: #7586a5;
      font-size: 11px;
      line-height: 1.35;
    }

    .toast {
      position: absolute;
      z-index: 50;
      left: 50%;
      bottom: 116px;
      max-width: 310px;
      padding: 10px 14px;
      border-radius: 999px;
      color: white;
      background: rgba(26, 41, 74, .86);
      box-shadow: 0 16px 38px rgba(18, 32, 58, .24);
      transform: translateX(-50%) translateY(14px);
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s ease, transform .2s ease;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .side-card {
      width: 100%;
      padding: 22px;
    }

    .spec-list {
      display: grid;
      gap: 10px;
      margin-top: 16px;
    }

    .spec {
      min-height: 58px;
      border: 1px solid rgba(214, 226, 246, .82);
      border-radius: 18px;
      padding: 11px;
      display: grid;
      grid-template-columns: 32px 1fr;
      gap: 10px;
      align-items: center;
      background: rgba(255,255,255,.76);
    }

    .spec svg {
      width: 32px;
      height: 32px;
      border-radius: 12px;
      padding: 7px;
      color: var(--blue);
      background: #eef6ff;
    }

    .spec strong {
      display: block;
      color: #233a68;
      font-size: 13px;
    }

    .spec span span {
      display: block;
      margin-top: 2px;
      color: #71809d;
      font-size: 11px;
      line-height: 1.35;
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        transition-duration: .01ms !important;
        animation-duration: .01ms !important;
      }
    }

    @media (max-width: 960px) {
      .board {
        padding: 0;
      }

      .brief,
      .side-panel {
        width: min(390px, 100%);
      }

      .brief h1 { font-size: 24px; }
      .flow-list { grid-template-columns: 1fr 1fr; }
      .side-panel { display: none; }
    }

    @media (max-width: 420px) {
      .board {
        padding: 0;
      }

      .brief,
      .side-panel { display: none; }

      .phone {
        width: 100vw;
        height: 100vh;
        height: 100dvh;
      }
    }

    .board.keyboard-open,
    .board.keyboard-open .phone,
    .board.keyboard-open .screen-shell {
      height: var(--keyboard-height);
      min-height: 0;
    }

    .board.keyboard-open {
      position: fixed;
      top: var(--keyboard-top);
    }

    .keyboard-open .screen[data-panel="entry"] .hero,
    .keyboard-open .screen[data-panel="entry"] .ask-panel { display: none; }
</style>

<script setup lang="ts">
import { createApp, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { createIcons, icons } from "lucide";
import md5 from "crypto-js/md5";
import wx from "weixin-js-sdk";
import MainQaRouteMap from "./MainQaRouteMap.vue";
import MainQaAnswerCards from "./MainQaAnswerCards.vue";
import MainQaTypePicker from "./MainQaTypePicker.vue";
import ItineraryPlanner from "./ItineraryPlanner.vue";
import ChatTimeline from "./ChatTimeline.vue";
import { buildItineraryCollectPayload } from "./itineraryPayload";
import { filterGkhRecords, filterGkhRouteMapData, getGkhTzId, hasGkhTzId } from "./mainQaGkhFilter.js";

const assetBase = `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}kefu/assets/`;
const mascotUpperbody = `${assetBase}huangxiaoxi-3d-upperbody.png`;
const chatTimelineRef = ref<any>(null);
const normalizeServiceBaseUrl = (value: string | undefined, fallback: string) => (value || fallback).replace(/\/+$/, "");
const difyApiBaseUrl = normalizeServiceBaseUrl(
  import.meta.env.VITE_DIFY_API_BASE_URL,
  "https://swarm-brain.aihuangxiaoxi.com/api/hotelAi/dify/hotel/v2"
);
const hxxAuthBaseUrl = normalizeServiceBaseUrl(
  import.meta.env.VITE_HXX_AUTH_BASE_URL,
  "https://glsw-wdgz-libs.aihuangxiaoxi.com/hxx/authAdminService"
);
const kefuApiBaseUrl = normalizeServiceBaseUrl(
  import.meta.env.VITE_KEFU_API_BASE_URL,
  "https://customers.lelv.cn/prod-api"
);

// 同 travel-client/src/config/constant.js 中 h5RoleOverrides.gkh 的问答配置。
// 客服 H5 是独立工程，不能直接引用 travel-client 的别名模块，故在此保留同一份常量。
const MAIN_QA_GKH_CONFIG = Object.freeze({
  baseUrl: difyApiBaseUrl,
  roleCode: import.meta.env.VITE_AI_ROLE_CODE || "gkh_new",
  platformId: "600",
  channelType: "huangxx",
  appKey: import.meta.env.VITE_AI_APP_KEY || "glswxcx_xcx_40afd4",
  appSecret: import.meta.env.VITE_AI_APP_SECRET || "d28c3572d629a5ce87806da8567aff98",
  preview: import.meta.env.VITE_AI_PREVIEW || "production",
  // travel-client 本地 H5 使用 /hxx 代理；部署后保持其正式 H5 登录地址。
  authBaseUrl: import.meta.env.DEV
    ? "/hxx/authAdminService"
    : hxxAuthBaseUrl,
  tenantId: "gkh",
  source: "wechat_app",
  clientId: "e5cd7e4891bf95d1d19206ce24a7b32e",
  grantType: "social",
  language: "zh"
});

let disposeChatViewport = () => {};

onMounted(() => {
  window.lucide = {
    createIcons: (options: Parameters<typeof createIcons>[0]) => createIcons({ ...options, icons }),
  };

const KEFU_IMAGE_DEBUG_STORAGE_KEY = "kefu-image-debug-logs";
    let kefuDebugLogs = [];
    try {
      const savedLogs = JSON.parse(sessionStorage.getItem(KEFU_IMAGE_DEBUG_STORAGE_KEY) || "[]");
      if (Array.isArray(savedLogs)) kefuDebugLogs = savedLogs.slice(-100);
    } catch (error) { /* 调试存储不可用时仍继续运行 */ }

    function imageDebug(stage, detail = {}) {
      const entry = { time: new Date().toISOString(), stage, ...detail };
      kefuDebugLogs.push(entry);
      if (kefuDebugLogs.length > 100) kefuDebugLogs.shift();
      try { sessionStorage.setItem(KEFU_IMAGE_DEBUG_STORAGE_KEY, JSON.stringify(kefuDebugLogs)); } catch (error) { /* noop */ }
      console.info(`[图片诊断] ${stage}`, entry);
    }

    window.getKefuImageDebugLogs = () => [...kefuDebugLogs];
    window.clearKefuImageDebugLogs = () => {
      kefuDebugLogs = [];
      try { sessionStorage.removeItem(KEFU_IMAGE_DEBUG_STORAGE_KEY); } catch (error) { /* noop */ }
    };
    imageDebug("H5脚本启动", {
      url: location.href,
      navigationType: performance.getEntriesByType("navigation")[0]?.type || "unknown"
    });
    window.addEventListener("beforeunload", () => imageDebug("页面beforeunload", { url: location.href }));
    window.addEventListener("pagehide", (event) => imageDebug("页面pagehide", {
      url: location.href,
      persisted: Boolean(event.persisted)
    }));
    window.addEventListener("pageshow", (event) => imageDebug("页面pageshow", {
      url: location.href,
      persisted: Boolean(event.persisted)
    }));

    const screens = document.querySelectorAll(".screen");
    const flowItems = document.querySelectorAll(".flow-item");
    const chatList = document.querySelector("#chatList");
    const imagePreview = document.querySelector("#imagePreview");
    const imagePreviewImage = document.querySelector("#imagePreviewImage");
    const imagePreviewClose = document.querySelector("[data-close-image-preview]");
    const topMenuToggle = document.querySelector("[data-toggle-top-menu]");
    const topMenuToggleText = document.querySelector("#topMenuToggleText");
    const pageInitLoading = document.querySelector("#pageInitLoading");
    function finishPageInitialization() {
      if (!pageInitLoading || pageInitLoading.classList.contains("is-hidden")) return;
      pageInitLoading.classList.add("is-hidden");
      pageInitLoading.setAttribute("aria-hidden", "true");
    }
    const IMAGE_PREVIEW_MIN_SCALE = 1;
    const IMAGE_PREVIEW_MAX_SCALE = 4;
    const IMAGE_PREVIEW_DOUBLE_TAP_SCALE = 2.5;
    const imagePreviewPointers = new Map();
    const imagePreviewGesture = {
      scale: 1,
      translateX: 0,
      translateY: 0,
      startScale: 1,
      startTranslateX: 0,
      startTranslateY: 0,
      startDistance: 0,
      startCenterX: 0,
      startCenterY: 0,
      dragPointerId: null,
      dragStartX: 0,
      dragStartY: 0,
      moved: false,
      hadMultiplePointers: false,
      lastTapAt: 0,
      lastTapX: 0,
      lastTapY: 0,
    };
    const entryScreen = document.querySelector('[data-panel="entry"]');
    const chatScrollViewport = document.querySelector("#chatScrollViewport");
    const orderList = document.querySelector("#orderList");
    const orderSearchInput = document.querySelector("#orderSearchInput");
    const orderFilterButtons = document.querySelectorAll("[data-order-filter]");
    const historyWrap = document.querySelector("#historyWrap");
    const historyToggleText = document.querySelector("#historyToggleText");
    const orderModal = document.querySelector("#orderModal");
    const helpModal = document.querySelector("#helpModal");
    const uploadModal = document.querySelector("#uploadModal");
    const messageBoardModal = document.querySelector("#messageBoardModal");
    const emojiPanel = document.querySelector("#emojiPanel");
    const photoInput = document.querySelector("#photoInput");
    const fileInput = document.querySelector("#fileInput");
    const toast = document.querySelector("#toast");
    const chatInput = document.querySelector("#chatInput");
    const sendButton = document.querySelector(".send");
    const ratingText = document.querySelector("#ratingText");
    const boardName = document.querySelector("#boardName");
    const boardPhone = document.querySelector("#boardPhone");
    const boardContent = document.querySelector("#boardContent");
    const boardImageHint = document.querySelector("#boardImageHint");
    const persistentOrderAction = document.querySelector("#persistentOrderAction");
    const persistentEndSession = document.querySelector("#persistentEndSession");
    const topUserAvatar = document.querySelector("#topUserAvatar");
    const topUserName = document.querySelector("#topUserName");
    const topMemberName = document.querySelector("#topMemberName");
    const topVipLevel = document.querySelector("#topVipLevel");
    let imagePreviewTrigger = null;
    let imagePreviewHistoryActive = false;
    let lastSelectedOrder = null;
    let boardImageFile = null;
    const currentUser = {
      channelUserId: "",
      name: "访客",
      shortName: "访",
      memberName: "贵客荟",
      vipLevel: "会员",
      phone: "",
      integral: 0,
      ledou: 0,
      shopUserId: null,
      memberId: null,
      memberNo: "",
      teamId: null,
      visitorId: null,
      channelCode: "guikehui",
      kefuReady: false,
      kefuInitError: ""
    };

    const kefuEmojiMap = new Map([
      ["[微笑]", "😊"],
      ["[撇嘴]", "😒"],
      ["[色]", "😍"],
      ["[发呆]", "😶"],
      ["[得意]", "😏"],
      ["[流泪]", "😢"],
      ["[害羞]", "😳"],
      ["[闭嘴]", "🤐"],
      ["[睡]", "😴"],
      ["[大哭]", "😭"],
      ["[尴尬]", "😅"],
      ["[发怒]", "😡"],
      ["[调皮]", "😜"],
      ["[呲牙]", "😁"],
      ["[惊讶]", "😮"],
      ["[难过]", "😞"],
      ["[酷]", "😎"],
      ["[冷汗]", "😓"],
      ["[抓狂]", "😫"],
      ["[吐]", "🤮"],
      ["[偷笑]", "🤭"],
      ["[愉快]", "😄"],
      ["[白眼]", "🙄"],
      ["[傲慢]", "😤"],
      ["[饥饿]", "🤤"],
      ["[困]", "🥱"],
      ["[惊恐]", "😱"],
      ["[流汗]", "😰"],
      ["[憨笑]", "😄"],
      ["[大兵]", "🪖"],
      ["[奋斗]", "💪"],
      ["[咒骂]", "🤬"],
      ["[疑问]", "❓"],
      ["[嘘]", "🤫"],
      ["[晕]", "😵‍💫"],
      ["[折磨]", "😖"],
      ["[衰]", "😩"],
      ["[骷髅]", "💀"],
      ["[敲打]", "🔨"],
      ["[再见]", "👋"],
      ["[擦汗]", "😅"],
      ["[抠鼻]", "🤏"],
      ["[鼓掌]", "👏"],
      ["[糗大了]", "🤦"],
      ["[坏笑]", "😈"],
      ["[左哼哼]", "😤"],
      ["[右哼哼]", "😤"],
      ["[哈欠]", "🥱"],
      ["[鄙视]", "😒"],
      ["[委屈]", "🥺"],
      ["[快哭了]", "🥹"],
      ["[阴险]", "😏"],
      ["[亲亲]", "😘"],
      ["[吓]", "😨"],
      ["[可怜]", "🥺"],
      ["[菜刀]", "🔪"],
      ["[西瓜]", "🍉"],
      ["[啤酒]", "🍺"],
      ["[篮球]", "🏀"],
      ["[乒乓]", "🏓"],
      ["[咖啡]", "☕"],
      ["[饭]", "🍚"],
      ["[猪头]", "🐷"],
      ["[玫瑰]", "🌹"],
      ["[凋谢]", "🥀"],
      ["[示爱]", "💝"],
      ["[爱心]", "❤️"],
      ["[心碎]", "💔"],
      ["[蛋糕]", "🎂"],
      ["[闪电]", "⚡"],
      ["[炸弹]", "💣"],
      ["[刀]", "🔪"],
      ["[足球]", "⚽"],
      ["[瓢虫]", "🐞"],
      ["[便便]", "💩"],
      ["[月亮]", "🌙"],
      ["[太阳]", "☀️"],
      ["[礼物]", "🎁"],
      ["[拥抱]", "🤗"],
      ["[强]", "👍"],
      ["[弱]", "👎"],
      ["[握手]", "🤝"],
      ["[胜利]", "✌️"],
      ["[抱拳]", "🙏"],
      ["[勾引]", "🫴"],
      ["[拳头]", "👊"],
      ["[差劲]", "👎"],
      ["[爱你]", "🤟"],
      ["[NO]", "🚫"],
      ["[OK]", "👌"],
      ["[爱情]", "💕"],
      ["[飞吻]", "😘"],
      ["[跳跳]", "🐇"],
      ["[发抖]", "🫨"],
      ["[怄火]", "😤"],
      ["[转圈]", "🌀"],
      ["[磕头]", "🙇"],
      ["[回头]", "👀"],
      ["[跳绳]", "🪢"],
      ["[挥手]", "👋"],
      ["[激动]", "🤩"],
      ["[街舞]", "💃"],
      ["[献吻]", "💋"],
      ["[左太极]", "☯️"],
      ["[右太极]", "☯️"]
    ]);
    const kefuEmojiReverseMap = new Map([
      ["😊", "[微笑]"],
      ["😒", "[鄙视]"],
      ["😍", "[色]"],
      ["😶", "[发呆]"],
      ["😏", "[阴险]"],
      ["😢", "[流泪]"],
      ["😳", "[害羞]"],
      ["🤐", "[闭嘴]"],
      ["😴", "[睡]"],
      ["😭", "[大哭]"],
      ["😅", "[擦汗]"],
      ["😡", "[发怒]"],
      ["😜", "[调皮]"],
      ["😁", "[呲牙]"],
      ["😮", "[惊讶]"],
      ["😞", "[难过]"],
      ["😎", "[酷]"],
      ["😓", "[冷汗]"],
      ["😫", "[抓狂]"],
      ["🤮", "[吐]"],
      ["🤭", "[偷笑]"],
      ["😄", "[憨笑]"],
      ["🙄", "[白眼]"],
      ["😤", "[怄火]"],
      ["🤤", "[饥饿]"],
      ["🥱", "[哈欠]"],
      ["😱", "[惊恐]"],
      ["😰", "[流汗]"],
      ["🪖", "[大兵]"],
      ["💪", "[奋斗]"],
      ["🤬", "[咒骂]"],
      ["❓", "[疑问]"],
      ["🤫", "[嘘]"],
      ["😵‍💫", "[晕]"],
      ["😖", "[折磨]"],
      ["😩", "[衰]"],
      ["💀", "[骷髅]"],
      ["🔨", "[敲打]"],
      ["👋", "[挥手]"],
      ["🤏", "[抠鼻]"],
      ["👏", "[鼓掌]"],
      ["🤦", "[糗大了]"],
      ["😈", "[坏笑]"],
      ["🥺", "[可怜]"],
      ["🥹", "[快哭了]"],
      ["😘", "[飞吻]"],
      ["😨", "[吓]"],
      ["🔪", "[刀]"],
      ["🍉", "[西瓜]"],
      ["🍺", "[啤酒]"],
      ["🏀", "[篮球]"],
      ["🏓", "[乒乓]"],
      ["☕", "[咖啡]"],
      ["🍚", "[饭]"],
      ["🐷", "[猪头]"],
      ["🌹", "[玫瑰]"],
      ["🥀", "[凋谢]"],
      ["💝", "[示爱]"],
      ["❤️", "[爱心]"],
      ["💔", "[心碎]"],
      ["🎂", "[蛋糕]"],
      ["⚡", "[闪电]"],
      ["💣", "[炸弹]"],
      ["⚽", "[足球]"],
      ["🐞", "[瓢虫]"],
      ["💩", "[便便]"],
      ["🌙", "[月亮]"],
      ["☀️", "[太阳]"],
      ["🎁", "[礼物]"],
      ["🤗", "[拥抱]"],
      ["👍", "[强]"],
      ["👎", "[差劲]"],
      ["🤝", "[握手]"],
      ["✌️", "[胜利]"],
      ["🙏", "[抱拳]"],
      ["🫴", "[勾引]"],
      ["👊", "[拳头]"],
      ["🤟", "[爱你]"],
      ["🚫", "[NO]"],
      ["👌", "[OK]"],
      ["💕", "[爱情]"],
      ["🐇", "[跳跳]"],
      ["🫨", "[发抖]"],
      ["🌀", "[转圈]"],
      ["🙇", "[磕头]"],
      ["👀", "[回头]"],
      ["🪢", "[跳绳]"],
      ["🤩", "[激动]"],
      ["💃", "[街舞]"],
      ["💋", "[献吻]"],
      ["☯️", "[右太极]"]
    ]);

    function decodeKefuEmoji(text = "") {
      return [...kefuEmojiMap.entries()].reduce(
        (result, [token, emoji]) => result.replaceAll(token, emoji),
        String(text)
      );
    }

    function encodeKefuEmoji(text = "") {
      return [...kefuEmojiReverseMap.entries()]
        .sort(([left], [right]) => right.length - left.length)
        .reduce(
          (result, [emoji, token]) => result.replaceAll(emoji, token),
          String(text)
        );
    }

    const chatState = {
      conversationId: "",
      userId: "",
      lastQuestion: "",
      conversations: [],
      orders: [],
      orderFilter: "全部",
      orderGuidanceActive: false,
      historySource: "ai",
      historyTotal: 0,
      historyLoadedCount: 0,
      historyBatchSize: 5,
      historyActivated: false,
      historyLoading: false,
      historyArmedAt: 0,
      humanHistoryCurrentConversation: null,
      humanHistoryCursor: 0,
      humanHistoryPendingConversations: [],
      unifiedHistoryMessages: [],
      unifiedHistoryKeys: new Set(),
      unifiedSequence: 0,
      aiHistoryHasMore: false,
      aiHistoryCursor: "",
      aiHistorySeenConversationIds: new Set(),
      aiHistoryLoading: false,
      humanHistoryLoading: false,
      historyLoadErrors: { ai: "", human: "" },
      aiStreaming: false,
      aiAbortController: null,
      aiStreamRenderer: null
    };

    const serviceState = {
      humanActive: false,
      queued: false,
      serviceType: "",
      currentAgent: null,
      queuePosition: 0,
      queueTotal: 0,
      estimatedWaitSeconds: 0,
      queueElapsedSeconds: 0,
      conversationId: "",
      rating: 5,
      ratingSubmitted: false,
      ratingSubmitting: false,
      surveyDismissed: false,
      pendingAfterOrder: "",
      robotHintTimer: null,
      queueTimer: null,
      agentReplyTimers: [],
      postSessionTimers: [],
      sessionEndedAt: 0,
      seenMessageIds: new Set(),
      optimisticMessageKeys: new Set(),
      pendingHumanUploads: [],
      pendingImageUploads: new Map()
    };

    const kefuConfig = {
      baseUrl: kefuApiBaseUrl,
      uploadApiBaseUrl: window.KEFU_RUNTIME_CONFIG?.uploadProxyBaseUrl
        ? `${normalizeServiceBaseUrl(window.KEFU_RUNTIME_CONFIG.uploadProxyBaseUrl, "/football/gkh")}/prod-api`
        : normalizeServiceBaseUrl(import.meta.env.VITE_KEFU_UPLOAD_BASE_URL, kefuApiBaseUrl),
      wsUrl: import.meta.env.VITE_KEFU_WS_URL || "wss://customers.lelv.cn/kefu/ws",
      workStart: 9,
      workEnd: 18,
      surveyUrl: import.meta.env.VITE_KEFU_SURVEY_URL || "https://customers.lelv.cn/survey-fill",
      postSessionTimeoutMs: 15 * 60 * 1000
    };

    const difyConfig = {
      enabled: true,
      ...MAIN_QA_GKH_CONFIG,
      channel: "gkh",
      recentLimit: 20
    };

    const memberApiConfig = {
      accessTokenUrl: import.meta.env.VITE_MEMBER_ACCESS_TOKEN_URL || "https://e.lelv.cn/msvc-shop/v1/api/getCurrentPlatformAccessToken",
      userProfileUrl: import.meta.env.VITE_MEMBER_USER_PROFILE_URL || "https://e.lelv.cn/msvc-shop/v4/order/new/get/user/by/id",
      bootstrapToken: window.KEFU_RUNTIME_CONFIG?.platformAccessBootstrapToken || window.PLATFORM_ACCESS_BOOTSTRAP_TOKEN || "",
      tokenCacheMs: 90 * 60 * 1000
    };

    const platformAccessState = {
      accessToken: "",
      wxAppId: "",
      expiresAt: 0,
      pending: null
    };

    // 与 travel-client 的第三方 H5 登录保持一致：gkh 通过 URL userId 做 SSO 登录。
    // 该登录态仅供非人工问答使用，不能覆盖人工客服的访客登录态。
    const mainQaLoginState = {
      accessToken: "",
      userId: "",
      userName: "",
      pending: null
    };

    function normalizeKnowledgeChannel(value) {
      const channel = String(value || "").trim();
      if (!channel) return "";
      const aliasMap = {
        guikehui: "gkh",
        gkh: "gkh"
      };
      return aliasMap[channel.toLowerCase()] || channel;
    }

    const pageParams = new URLSearchParams(window.location.search);
    const urlUserId = pageParams.get("userId") || pageParams.get("userid") || pageParams.get("uuid") || "";
    const urlChannel = pageParams.get("channel");

    const mockOrders = [
      {
        id: "O798128909905071",
        title: "黔灵山公园-黔灵山公园入园门票",
        merchant: "贵阳市黔灵山公园管理处",
        status: "已完成",
        date: "2026/6/27",
        quantity: 1,
        source: "微信小程序",
        amount: "¥0"
      },
      {
        id: "O798122860117436",
        title: "多彩贵州城极地海洋世界-成人票",
        merchant: "多彩贵州城极地海洋世界",
        status: "已付款",
        date: "2026/7/12",
        quantity: 2,
        source: "微信小程序",
        amount: "¥236"
      },
      {
        id: "O798116302450889",
        title: "黄果树景区观光车票",
        merchant: "黄果树旅游区运营服务中心",
        status: "申请退款",
        date: "2026/7/8",
        quantity: 1,
        source: "微信小程序",
        amount: "¥50"
      },
      {
        id: "O798099271642315",
        title: "贵州伴手礼组合装",
        merchant: "贵州文旅优选商城",
        status: "已退款",
        date: "2026/7/3",
        quantity: 1,
        source: "微信小程序",
        amount: "¥88"
      },
      {
        id: "O798087730571204",
        title: "青岩古镇讲解服务",
        merchant: "青岩古镇景区服务中心",
        status: "已取消",
        date: "2026/6/30",
        quantity: 1,
        source: "微信小程序",
        amount: "¥68"
      }
    ];

    let mockHistoryMessages = [
      { role: "user", date: "2026-07-10", text: "黄果树景区门票当天还能买吗？", time: "09:18" },
      { role: "ai", date: "2026-07-11", text: "可以帮您确认。黄果树景区门票需以详情页库存和可预约日期为准，建议先选择出行日期。", time: "09:18" },
      { role: "user", date: "2026-07-11", text: "儿童票怎么购买？", time: "09:20" },
      { role: "ai", date: "2026-07-11", text: "儿童票通常和身高、年龄或证件规则相关，具体以景区购票页说明为准。您也可以上传证件规则截图，我帮您看。", time: "09:20" },
      { role: "user", date: "2026-07-11", text: "观光车票能退吗？", time: "10:06" },
      { role: "ai", date: "2026-07-11", text: "退票需要结合订单状态和景区退改规则判断。您可以点击下方“订单”选择对应订单，我会带着订单信息继续处理。", time: "10:06" },
      { role: "user", date: "2026-07-12", text: "积分可以抵扣门票吗？", time: "10:42" },
      { role: "ai", date: "2026-07-12", text: "积分是否可抵扣要看会员积分规则、活动规则和结算页展示。您可以选择“积分消耗”，我会继续说明可用范围。", time: "10:42" },
      { role: "user", date: "2026-07-12", text: "贵阳周边有没有亲子线路？", time: "11:15" },
      { role: "ai", date: "2026-07-12", text: "可以关注亲子线路套餐、景区门票组合和酒店民宿产品。您可以输入出行人数、日期和预算，我帮您缩小范围。", time: "11:15" },
      { role: "user", date: "2026-07-12", text: "我想咨询多彩贵州城海洋世界成人票", time: "13:08" },
      { role: "ai", date: "2026-07-13", text: "好的，您可以继续说明想了解入园时间、退改规则、库存价格还是核销方式。", time: "13:08" },
      { role: "user", date: "2026-07-13", text: "订单核销码找不到了", time: "14:26" },
      { role: "ai", date: "2026-07-13", text: "建议先选择对应订单，我会根据订单状态提示查看核销码、入园凭证或转人工处理。", time: "14:26" },
      { role: "user", date: "2026-07-13", text: "我可以上传现场截图吗？", time: "15:02" },
      { role: "ai", date: "2026-07-13", text: "可以，点击输入框左侧附件按钮，可选择拍照上传或相册图片。人工客服仅接收图片 URL。", time: "15:02" }
    ];

    function encodeKefuPacket(command, body = {}) {
      const payload = JSON.stringify({ version: 1, command, ...body });
      const payloadBytes = new TextEncoder().encode(payload);
      const buffer = new ArrayBuffer(12 + payloadBytes.length);
      const view = new DataView(buffer);
      view.setInt32(0, 0x12345678);
      view.setInt8(4, 1);
      view.setInt8(5, 1);
      view.setInt16(6, command);
      view.setInt32(8, payloadBytes.length);
      new Uint8Array(buffer, 12).set(payloadBytes);
      return buffer;
    }

    function decodeKefuPacket(buffer) {
      const view = new DataView(buffer);
      const magic = view.getInt32(0);
      if (magic !== 0x12345678) throw new Error("Invalid kefu packet");
      const length = view.getInt32(8);
      const bytes = new Uint8Array(buffer, 12, length);
      return JSON.parse(new TextDecoder("utf-8").decode(bytes));
    }

    function kefuWsSend(command, body) {
      return kefuSocket.send(command, body);
    }

    function kefuFetch(path, options = {}) {
      const headers = { ...(options.headers || {}) };
      const init = { ...options, headers };
      if (init.body && !(init.body instanceof FormData) && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json;charset=UTF-8";
      }
      return fetch(`${kefuConfig.baseUrl}${path}`, init).then((response) => {
        if (!response.ok) throw new Error(`${path} ${response.status}`);
        return response.json().catch(() => ({}));
      }).then((data) => {
        if (data.code && Number(data.code) !== 200) {
          throw new Error(data.msg || data.message || `接口返回异常：${data.code}`);
        }
        return data;
      });
    }

    function requestCurrentPlatformAccessToken(forceRefresh = false) {
      if (!memberApiConfig.bootstrapToken) {
        return Promise.reject(new Error("未配置平台访问凭证"));
      }
      if (!forceRefresh && platformAccessState.accessToken && Date.now() < platformAccessState.expiresAt) {
        return Promise.resolve({
          accessToken: platformAccessState.accessToken,
          wxAppId: platformAccessState.wxAppId
        });
      }
      if (!forceRefresh && platformAccessState.pending) return platformAccessState.pending;

      platformAccessState.pending = fetch(memberApiConfig.accessTokenUrl, {
        method: "GET",
        headers: { token: memberApiConfig.bootstrapToken }
      }).then((response) => {
        if (!response.ok) throw new Error(`platform access token ${response.status}`);
        return response.json();
      }).then((result) => {
        const data = result.data || result;
        if (!data.accessToken) throw new Error("平台 accessToken 返回为空");
        platformAccessState.accessToken = data.accessToken;
        platformAccessState.wxAppId = data.wxAppId || "";
        platformAccessState.expiresAt = Date.now() + memberApiConfig.tokenCacheMs;
        return {
          accessToken: platformAccessState.accessToken,
          wxAppId: platformAccessState.wxAppId
        };
      }).finally(() => {
        platformAccessState.pending = null;
      });

      return platformAccessState.pending;
    }

    async function queryShopUserProfile(uuid, forceRefresh = false) {
      if (!uuid) throw new Error("缺少用户 UUID");
      let accessToken = "";
      if (memberApiConfig.bootstrapToken) {
        const credentials = await requestCurrentPlatformAccessToken(forceRefresh);
        accessToken = credentials.accessToken;
      }
      const url = `${memberApiConfig.userProfileUrl}?uuid=${encodeURIComponent(uuid)}`;
      const response = await fetch(url, {
        method: "POST",
        headers: accessToken ? { token: accessToken } : {}
      });
      if ([401, 403].includes(response.status) && !forceRefresh && memberApiConfig.bootstrapToken) {
        return queryShopUserProfile(uuid, true);
      }
      if (!response.ok) throw new Error(`user profile ${response.status}`);
      const result = await response.json();
      const profile = result.data?.list?.[0] || result.data || null;
      if (!profile || Array.isArray(profile)) throw new Error("未查询到当前用户资料");
      return profile;
    }

    function applyShopUserProfile(profile = {}) {
      currentUser.shopUserId = profile.id || currentUser.shopUserId;
      currentUser.channelUserId = profile.uuid || currentUser.channelUserId;
      currentUser.phone = profile.phone || currentUser.phone;
      currentUser.integral = Number(profile.integral ?? currentUser.integral ?? 0);
      currentUser.ledou = Number(profile.ledou ?? currentUser.ledou ?? 0);
      currentUser.name = profile.real_name || profile.nick_name || currentUser.name;
      currentUser.shortName = currentUser.name.slice(0, 1) || "访";
      currentUser.vipLevel = profile.name || currentUser.vipLevel;
      currentUser.memberName = profile.qy_name || currentUser.memberName;
      updateTopUserInfo();
    }

    function orderStatusText(status) {
      const map = { 1: "已付款", 2: "已完成", 4: "已退款", 90: "申请退款", 99: "已取消" };
      return map[Number(status)] || String(status || "未知");
    }

    function normalizeOrder(order = {}) {
      return {
        raw: order,
        id: order.orderNum || order.id || order.orderId || "",
        title: order.productName || order.title || "文旅订单",
        merchant: order.company || order.merchant || "平台自营",
        status: order.status || orderStatusText(order.orderStatus),
        date: order.orderDate || order.date || "",
        quantity: order.buyAmount || order.quantity || 1,
        source: order.orderSource || order.order_source || order.source || "微信小程序",
        amount: order.amount || `¥${order.totalFee ?? 0}`
      };
    }

    const kefuSocket = {
      socket: null,
      loginPromise: null,
      loginResolve: null,
      loginReject: null,
      loginTimer: null,
      heartbeatTimer: null,
      reconnectTimer: null,
      reconnectAttempts: 0,
      manualClose: false,
      lastLoginPayload: null,

      connect() {
        if (this.socket && [WebSocket.OPEN, WebSocket.CONNECTING].includes(this.socket.readyState)) {
          return Promise.resolve(this.socket);
        }
        this.manualClose = false;
        this.socket = new WebSocket(kefuConfig.wsUrl);
        this.socket.binaryType = "arraybuffer";
        this.socket.onopen = () => {
          this.reconnectAttempts = 0;
          this.startHeartbeat();
          if (this.lastLoginPayload) this.send(2000, this.lastLoginPayload);
        };
        this.socket.onmessage = (event) => {
          try {
            const packet = decodeKefuPacket(event.data);
            this.handlePacket(packet);
          } catch (error) {
            console.warn("kefu ws decode failed", error);
          }
        };
        this.socket.onerror = () => {
          if (this.loginReject) this.loginReject(new Error("客服连接失败"));
        };
        this.socket.onclose = () => {
          this.stopHeartbeat();
          if (!this.manualClose && (serviceState.humanActive || serviceState.queued)) this.scheduleReconnect();
        };
        return Promise.resolve(this.socket);
      },

      login(payload) {
        this.lastLoginPayload = {
          username: currentUser.memberNo,
          teamId: currentUser.teamId
        };
        this.loginPromise = new Promise((resolve, reject) => {
          this.loginResolve = resolve;
          this.loginReject = reject;
        });
        window.clearTimeout(this.loginTimer);
        this.loginTimer = window.setTimeout(() => {
          if (this.loginReject) this.loginReject(new Error("人工客服连接超时，请稍后重试"));
          this.loginResolve = null;
          this.loginReject = null;
        }, 12000);
        this.connect().then(() => {
          if (this.socket?.readyState === WebSocket.OPEN) this.send(2000, this.lastLoginPayload);
        });
        return this.loginPromise;
      },

      send(command, body = {}) {
        const packet = encodeKefuPacket(command, body);
        if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
          throw new Error("客服连接未建立");
        }
        this.socket.send(packet);
        return packet;
      },

      handlePacket(packet = {}) {
        if (Number(packet.command) === 1001) return;
        if (Number(packet.command) === 2001) {
          console.info("kefu login response", packet);
          window.clearTimeout(this.loginTimer);
          if (packet.success && packet.conversationId) serviceState.conversationId = packet.conversationId;
          if (this.loginResolve && packet.success !== false && serviceState.humanActive) {
            void syncMissingAgentMessages("socket-login");
          }
          if (this.loginResolve) this.loginResolve(packet);
          this.loginResolve = null;
          this.loginReject = null;
          return;
        }
        if (Number(packet.command) === 3001) handleKefuMessagePacket(packet);
      },

      startHeartbeat() {
        this.stopHeartbeat();
        this.heartbeatTimer = window.setInterval(() => {
          if (this.socket?.readyState === WebSocket.OPEN) {
            try { this.send(1000, { version: 1, command: 1000 }); } catch (error) { console.warn(error); }
          }
        }, 30000);
      },

      stopHeartbeat() {
        window.clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
      },

      scheduleReconnect() {
        window.clearTimeout(this.reconnectTimer);
        const delay = Math.min(30000, 1000 * Math.pow(2, this.reconnectAttempts++));
        this.reconnectTimer = window.setTimeout(() => {
          if (!this.manualClose && this.lastLoginPayload) this.login(this.lastLoginPayload).catch(console.warn);
        }, delay);
      },

      close(manual = true) {
        this.manualClose = manual;
        window.clearTimeout(this.reconnectTimer);
        this.stopHeartbeat();
        if (this.socket) {
          try { this.socket.close(); } catch (error) { console.warn(error); }
        }
        this.socket = null;
      }
    };

    function ensureKefuSocketReady() {
      if (kefuSocket.socket?.readyState === WebSocket.OPEN) return Promise.resolve();
      if (!serviceState.humanActive || !serviceState.currentAgent?.id) {
        return Promise.reject(new Error("客服连接已断开，请重新进入人工客服"));
      }
      if (kefuSocket.loginPromise && (kefuSocket.loginResolve || kefuSocket.loginReject)) {
        return kefuSocket.loginPromise.then((packet) => {
          if (packet && packet.success === false) throw new Error(packet.message || "客服连接恢复失败");
          if (kefuSocket.socket?.readyState !== WebSocket.OPEN) throw new Error("客服连接已断开，请稍后重试");
        });
      }
      appendSystem("正在恢复客服连接，请稍候...");
      return kefuSocket.login({}).then((packet) => {
        if (packet && packet.success === false) throw new Error(packet.message || "客服连接恢复失败");
        if (kefuSocket.socket?.readyState !== WebSocket.OPEN) throw new Error("客服连接已断开，请稍后重试");
      });
    }

    window.addEventListener("beforeunload", () => kefuSocket.close(true));

    function getActiveKefuConversation() {
      return api.listKefuConversations(currentUser.visitorId).then((conversations = []) => {
        return conversations.find((item) => item.status !== "closed" && item.toUser?.id > 0) || null;
      });
    }

    async function ensureMainQaLogin() {
      if (mainQaLoginState.accessToken && mainQaLoginState.userId) return mainQaLoginState;
      if (mainQaLoginState.pending) return mainQaLoginState.pending;

      const socialCode = normalizeChannelUserId(urlUserId);
      if (!socialCode) throw new Error("缺少 URL userId，无法登录文旅问答服务");

      mainQaLoginState.pending = fetch(`${difyConfig.authBaseUrl}/oauth/sso/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: difyConfig.clientId,
          grantType: difyConfig.grantType,
          tenantId: difyConfig.tenantId,
          source: difyConfig.source,
          socialCode
        })
      }).then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.code && Number(result.code) !== 200)) {
          throw new Error(result.msg || result.message || `文旅问答登录失败：${response.status}`);
        }
        const loginData = result.data || result;
        const accessToken = loginData.access_token || loginData.accessToken;
        if (!accessToken) throw new Error("文旅问答登录未返回 access_token");
        return accessToken;
      }).then(async (accessToken) => {
        const response = await fetch(`${difyConfig.authBaseUrl}/system/user/getData`, {
          method: "GET",
          headers: {
            Clientid: difyConfig.clientId,
            Authorization: `Bearer ${accessToken}`
          }
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.code && Number(result.code) !== 200)) {
          throw new Error(result.msg || result.message || `文旅问答用户信息获取失败：${response.status}`);
        }
        const userData = result.data || result;
        mainQaLoginState.accessToken = accessToken;
        mainQaLoginState.userId = String(userData.loginUserId || userData.userId || socialCode);
        mainQaLoginState.userName = String(userData.loginUserName || userData.userName || currentUser.name || "贵客荟用户");
        return mainQaLoginState;
      }).finally(() => {
        mainQaLoginState.pending = null;
      });

      return mainQaLoginState.pending;
    }

    function resolveAiUserId(userId = "") {
      return userId
        || mainQaLoginState.userId
        || normalizeChannelUserId(urlUserId)
        || currentUser.channelUserId
        || currentUser.memberNo
        || currentUser.memberId
        || "test";
    }

    function resolveAiUser(user = chatState.userId) {
      if (user) return user;
      // mainQA 的 requestUserQuery 由渠道登录用户构成 `${userId}_${platformId}`。
      // 非人工问答不依赖人工客服访客登录完成，直接使用页面 URL 中的 userId。
      const baseId = resolveAiUserId();
      return `${baseId}_${difyConfig.platformId}`;
    }

    function buildMainQaAccessToken() {
      const loginUserId = mainQaLoginState.userId || normalizeChannelUserId(urlUserId) || currentUser.channelUserId || "test";
      // 这里与 mainQA 中 getAgentHttpRequestHeaders 的签名字段、排序及 URL 编码保持一致。
      const tokenParams = {
        openId: loginUserId,
        uid: loginUserId,
        token: mainQaLoginState.accessToken,
        timestamp: Date.now(),
        roleCode: difyConfig.roleCode,
        platformId: difyConfig.platformId,
        channelType: difyConfig.channelType,
        appkey: difyConfig.appKey
      };
      const signature = `${difyConfig.appSecret}${Object.keys(tokenParams)
        .sort()
        .map((key) => `${key}${tokenParams[key]}`)
        .join("")}${difyConfig.appSecret}`.toUpperCase();
      const signedParams = { ...tokenParams, signcode: md5(signature).toString() };
      return Object.entries(signedParams)
        .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
        .join("&");
    }

    function buildAiAccessToken() {
      return buildMainQaAccessToken();
    }

    function buildAiHeaders(extra = {}) {
      return {
        language: difyConfig.language,
        accesstoken: buildAiAccessToken(),
        ...extra
      };
    }

    function buildAiInputs(tool = {}) {
      const loginUserId = mainQaLoginState.userId || normalizeChannelUserId(urlUserId) || currentUser.channelUserId || "test";
      return {
        platformId: difyConfig.platformId,
        uid: loginUserId,
        // 与 mainQA setParams 一致：问答服务会将该对象透传给黄小西业务接口。
        huangxiaoxi_header: {
          Authorization: `Bearer ${mainQaLoginState.accessToken}`,
          Clientid: difyConfig.clientId
        },
        huangxiaoxi_body: {
          user_id: loginUserId,
          user_name: mainQaLoginState.userName || currentUser.name || "贵客荟用户",
          session_id: crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          sender: "human",
          preview: difyConfig.preview,
          client: "wechatApplet",
          inputs: { channel: difyConfig.channel, ...tool }
        }
      };
    }

    const api = {
      getCurrentPlatformAccessToken(forceRefresh = false) {
        return requestCurrentPlatformAccessToken(forceRefresh);
      },
      queryCurrentUser(payload = {}) {
        const uuid = normalizeChannelUserId(payload.uuid || currentUser.channelUserId);
        if (!uuid) return Promise.reject(new Error("缺少有效用户标识"));
        return queryShopUserProfile(uuid);
      },
      agentChat(payload, handlers = {}) {
        const queryType = Number(payload?.queryType);
        if (queryType !== 1 && queryType !== 2) {
          return Promise.reject(new Error("智能问答请求缺少有效的 queryType"));
        }
        const localResult = builtinAgent(payload.text);
        if (localResult.action === "human") return Promise.resolve(localResult);
        if (!difyConfig.enabled) {
          return new Promise((resolve) => {
            window.setTimeout(() => resolve(localResult), 420);
          });
        }
        return ensureMainQaLogin().then(() => streamDifyChat(payload, handlers)).catch((error) => {
          if (error?.name === "AbortError") throw error;
          console.warn("AI route chat failed", error);
          return {
            html: `<div class="bubble">当前智能问答服务暂时不可用，请稍后再试，或点击“帮助”转人工处理。</div>`
          };
        });
      },
      queryConversations(payload = {}) {
        const limit = encodeURIComponent(payload.limit || difyConfig.recentLimit);
        const lastId = payload.lastId ? `&last_id=${encodeURIComponent(payload.lastId)}` : "&last_id=";
        return ensureMainQaLogin().then(() => {
          const conversationUser = resolveAiUser(payload.user);
          return fetch(`${difyConfig.baseUrl}/conversations?user=${encodeURIComponent(conversationUser)}&userId=${encodeURIComponent(conversationUser)}&limit=${limit}${lastId}`, {
            method: "GET",
            headers: buildAiHeaders()
          });
        }).then((response) => {
          if (!response.ok) throw new Error(`conversations ${response.status}`);
          return response.json();
        });
      },
      queryMessages(payload) {
        const conversationId = encodeURIComponent(payload.conversationId || "");
        const limit = encodeURIComponent(payload.limit || 100);
        const firstId = payload.firstId ? `&first_id=${encodeURIComponent(payload.firstId)}` : "";
        return ensureMainQaLogin().then(() => {
          const messageUser = resolveAiUser(payload.user);
          return fetch(`${difyConfig.baseUrl}/messages?user=${encodeURIComponent(messageUser)}&userId=${encodeURIComponent(messageUser)}&conversation_id=${conversationId}&limit=${limit}${firstId}`, {
            method: "GET",
            headers: buildAiHeaders()
          });
        }).then((response) => {
          if (!response.ok) throw new Error(`messages ${response.status}`);
          return response.json();
        });
      },
      visitorLogin(payload = {}) {
        const resolvedUserId = normalizeChannelUserId(payload.userId || currentUser.channelUserId);
        if (!resolvedUserId) return Promise.reject(new Error("缺少有效用户标识"));
        const userId = encodeURIComponent(resolvedUserId);
        const channel = encodeURIComponent(payload.channel || currentUser.channelCode || "guikehui");
        return kefuFetch(`/kefu/chat/auth/visitor/loginByUserId?userId=${userId}&channel=${channel}`)
          .then((result) => result.data || result);
      },
      listKefuConversations(visitorId = currentUser.visitorId) {
        return kefuFetch(`/kefu/chat/conversation/list/${encodeURIComponent(visitorId)}`)
          .then((result) => result.data || result.rows || []);
      },
      queryKefuMessages(payload = {}) {
        return kefuFetch("/kefu/chat/message/list", {
          method: "POST",
          body: JSON.stringify(payload)
        }).then((result) => result.data || result.rows || []);
      },
      queryOrders(payload) {
        return kefuFetch(`/kefu/chat/member/order/list/${encodeURIComponent(payload.memberId || currentUser.memberId)}`)
          .then((result) => (result.rows || result.data || []).map(normalizeOrder));
      },
      moderateText(text) {
        return kefuFetch("/kefu/chat/moderation/check", {
          method: "POST",
          body: JSON.stringify({ text })
        }).then((result) => result.data || result);
      },
      uploadChatImage(file) {
        const formData = new FormData();
        // 部分 Android WebView 会为相机返回的文件省略文件名，显式提供兜底名，
        // 否则服务端可能把它当作普通字段而不是图片文件。
        formData.append("file", file, file?.name || "chat-image.jpg");
        imageDebug("开始请求上传接口", { name: file?.name || "", type: file?.type || "", size: file?.size || 0 });
        const endpoint = `${kefuConfig.uploadApiBaseUrl}/kefu/chat/messageBoard/uploadImage?timestamp=${Date.now()}`;
        const normalizeUploadResponse = (result = {}) => {
          if (result.code && Number(result.code) !== 200) {
            throw new Error(result.msg || result.message || `接口返回异常：${result.code}`);
          }
          return result.data || result;
        };
        return fetch(endpoint, {
          method: "POST",
          body: formData
        }).then(async (response) => {
          const result = await response.json().catch(() => ({}));
          if (!response.ok) {
            if (response.status === 413) {
              const error = new Error("图片体积过大，单张不能超过 10MB");
              error.code = 413;
              throw error;
            }
            throw new Error(`上传接口 HTTP ${response.status}`);
          }
          return normalizeUploadResponse(result);
        }).then((data) => {
          imageDebug("上传接口响应", { url: data?.url || data?.data?.url || "", keys: Object.keys(data || {}) });
          return data;
        }).catch((error) => {
          imageDebug("上传接口网络失败", {
            endpoint,
            online: navigator.onLine,
            error: error?.message || String(error)
          });
          throw error;
        });
      },
      transferHuman(payload) {
        return kefuSocket.login(payload);
      },
      sendHumanMessage(payload) {
        return new Promise((resolve, reject) => {
          try {
            const packet = { version: 1, command: 3000, ...payload };
            kefuWsSend(3000, packet);
            resolve({
              id: `local-${Date.now()}`,
              status: 1,
              createTime: new Date().toISOString()
            });
          } catch (error) {
            reject(error);
          }
        });
      },
      leaveQueue() {
        return kefuFetch(`/kefu/chat/auth/visitor/queue/leave?visitorId=${encodeURIComponent(currentUser.visitorId)}`, {
          method: "POST"
        });
      },
      endSession(conversationId) {
        return getActiveKefuConversation().then((activeConversation) => {
          const activeId = activeConversation?.id || conversationId;
          if (!activeId) throw new Error("未找到活跃人工会话");
          return kefuFetch(`/kefu/chat/conversation/endSession/${encodeURIComponent(activeId)}`, {
            method: "POST"
          }).then((result) => ({ ...result, conversationId: activeId }));
        });
      },
      createEvaluate(conversationId) {
        return kefuFetch("/kefu/evaluate/create", {
          method: "POST",
          body: JSON.stringify({
            bindId: conversationId,
            bindType: 1,
            customerId: currentUser.visitorId,
            customerName: currentUser.name
          })
        });
      },
      submitEvaluate(payload) {
        return kefuFetch("/kefu/evaluate/updateById", {
          method: "POST",
          body: JSON.stringify(payload)
        });
      },
      checkMessageDuplicate(phone) {
        return kefuFetch(`/kefu/chat/messageBoard/checkDuplicate?phone=${encodeURIComponent(phone)}`)
          .then((result) => Boolean(result.data));
      },
      submitMessageBoard(payload) {
        return kefuFetch("/kefu/chat/messageBoard/submit", {
          method: "POST",
          body: JSON.stringify(payload)
        });
      },
      openProductDetail(productId) {
        console.log("TODO openProductDetail", { productId });
        showToast("已预留产品详情页跳转");
      },
      openSurvey() {
        window.location.assign(kefuConfig.surveyUrl);
      }
    };

    function setScreen(name) {
      screens.forEach((screen) => {
        const wasActive = screen.classList.contains("active");
        const active = screen.dataset.panel === name;
        screen.classList.toggle("active", active);
        if (active && !wasActive) screen.scrollTop = 0;
      });
      flowItems.forEach((item) => item.classList.toggle("active", item.dataset.screen === name));
      if (name === "entry" && serviceState.humanActive) {
        scrollChatBottom();
      }
    }

    let iconsPending = false;
    function iconRefresh() {
      if (iconsPending) return;
      iconsPending = true;
      void nextTick(() => {
        iconsPending = false;
        if (!document.querySelector("i[data-lucide]")) return;
        window.lucide.createIcons({ attrs: { "stroke-width": 2.2 } });
        // Lucide 会把占位属性复制到 SVG，移除后下次刷新只处理新增图标。
        document.querySelectorAll("svg[data-lucide]").forEach(svg => svg.removeAttribute("data-lucide"));
      });
    }

    function updateSendButtonState() {
      if (!sendButton) return;
      const stopMode = Boolean(chatState.aiStreaming && !serviceState.humanActive);
      sendButton.classList.toggle("stop-mode", stopMode);
      sendButton.setAttribute("aria-label", stopMode ? "停止生成" : "发送");
      sendButton.innerHTML = stopMode
        ? '<i data-lucide="square"></i>'
        : '<i data-lucide="send-horizontal"></i>';
      iconRefresh();
    }

    function clearAiStreamingState(controller = chatState.aiAbortController) {
      if (controller && chatState.aiAbortController !== controller) return;
      chatState.aiStreaming = false;
      chatState.aiAbortController = null;
      chatState.aiStreamRenderer = null;
      updateSendButtonState();
    }

    function stopAiStreaming() {
      if (!chatState.aiStreaming) return false;
      chatState.aiStreamRenderer?.stop?.();
      chatState.aiAbortController?.abort();
      return true;
    }

    function showToast(text) {
      toast.textContent = text;
      toast.classList.add("show");
      window.clearTimeout(showToast.timer);
      showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1600);
    }

    function formatDuration(seconds = 0) {
      const safeSeconds = Math.max(0, Math.floor(seconds));
      const minutes = Math.floor(safeSeconds / 60);
      const rest = safeSeconds % 60;
      if (minutes < 60) return `${minutes}分${String(rest).padStart(2, "0")}秒`;
      const hours = Math.floor(minutes / 60);
      return `${hours}小时${String(minutes % 60).padStart(2, "0")}分`;
    }

    function clearRobotHintTimer() {
      window.clearTimeout(serviceState.robotHintTimer);
      serviceState.robotHintTimer = null;
    }

    function startRobotHintTimer() {
      clearRobotHintTimer();
      serviceState.robotHintTimer = window.setTimeout(() => {
        if (!serviceState.humanActive && !serviceState.queued) {
          const timeline = chatTimelineRef.value;
          if (!timeline || timeline.entries.some(entry => entry.key === "idle-hint")) return;
          appendTimelineHtml(systemMessageHtml("仍需帮助？点击“帮助”转人工客服"), "idle-hint");
        }
      }, 90 * 1000);
    }

    function clearAgentReplyWatcher() {
      serviceState.agentReplyTimers.forEach((timer) => window.clearTimeout(timer));
      serviceState.agentReplyTimers = [];
    }

    function startAgentReplyWatcher() {
      clearAgentReplyWatcher();
      const tips = [
        { delay: 60 * 1000, text: "感谢您的耐心等待，客服正在处理您的问题，请稍候..." },
        { delay: 180 * 1000, text: "非常抱歉让您久等了，客服正在积极处理，请再稍等片刻。" },
        { delay: 300 * 1000, text: "感谢您一直以来的耐心，客服将尽快回复；如有紧急需求可优先提交留言或稍后再试。" }
      ];
      serviceState.agentReplyTimers = tips.map(({ delay, text }) => window.setTimeout(() => {
        if (serviceState.humanActive && !serviceState.queued) {
          appendSystem(text);
          scrollChatBottom();
        }
      }, delay));
    }

    function clearQueueTimer() {
      window.clearInterval(serviceState.queueTimer);
      serviceState.queueTimer = null;
    }

    function startQueueTimer() {
      clearQueueTimer();
      serviceState.queueElapsedSeconds = 0;
      serviceState.queueTimer = window.setInterval(() => {
        if (!serviceState.queued) {
          clearQueueTimer();
          return;
        }
        serviceState.queueElapsedSeconds += 1;
        document.querySelectorAll("[data-queue-elapsed]").forEach((node) => {
          node.textContent = formatDuration(serviceState.queueElapsedSeconds);
        });
      }, 1000);
    }

    function clearPostSessionTimers() {
      serviceState.postSessionTimers.forEach((timer) => window.clearTimeout(timer));
      serviceState.postSessionTimers = [];
    }

    function schedulePostSessionTimers() {
      clearPostSessionTimers();
      serviceState.sessionEndedAt = Date.now();
      const delay = kefuConfig.postSessionTimeoutMs;
      serviceState.postSessionTimers.push(window.setTimeout(() => {
        if (!serviceState.ratingSubmitted) {
          serviceState.rating = 5;
          api.createEvaluate(serviceState.conversationId || 10001)
            .catch((error) => {
              console.warn("create evaluate failed, continue submit", error);
              return null;
            })
            .then(() => api.submitEvaluate({
              bindId: serviceState.conversationId || 10001,
              customerId: currentUser.visitorId,
              rating: 5,
              content: ""
            }))
            .then(() => {
              serviceState.ratingSubmitted = true;
              renderRatingStars();
            });
        }
      }, delay));
      serviceState.postSessionTimers.push(window.setTimeout(() => {
        serviceState.surveyDismissed = true;
        document.querySelector("[data-open-survey]")?.closest("button")?.setAttribute("disabled", "disabled");
      }, delay));
    }

    function resetPostSessionState() {
      clearPostSessionTimers();
      serviceState.ratingSubmitted = false;
      serviceState.surveyDismissed = false;
      serviceState.sessionEndedAt = 0;
      serviceState.rating = 5;
      if (ratingText) ratingText.value = "";
      document.querySelector("[data-open-survey]")?.closest("button")?.removeAttribute("disabled");
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function renderInlineMarkdown(value) {
      return escapeHtml(value || "")
        // 部分问答答案使用 HTML 的 b/strong 而不是 Markdown 的 **。先完整转义，
        // 再仅还原这两种无属性的安全格式标签，其他 HTML 一律仍按纯文本展示。
        .replace(/&lt;(?:b|strong)&gt;([\s\S]*?)&lt;\/(?:b|strong)&gt;/gi, "<strong>$1</strong>")
        .replace(/\[([^\]]+)]\((https?:\/\/[^\s)]+)\)/g, '<a class="mainqa-markdown-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/\*\*\s*([^*]+?)\s*\*\*/g, "<strong>$1</strong>")
        .replace(/__\s*([^_]+?)\s*__/g, "<strong>$1</strong>")
        .replace(/(^|[^*])\*\s*([^*\n]+?)\s*\*(?!\*)/g, "$1<em>$2</em>");
    }

    function formatPlainText(value) {
      const lines = String(value || "").replace(/\r\n/g, "\n").split("\n");
      const html = [];
      let listType = "";
      const parseTableRow = (line) => String(line || "").trim()
        .replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
      const isTableDivider = (line) => /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?$/.test(String(line || "").trim());
      const isTableHeader = (line, nextLine) => String(line || "").includes("|") && isTableDivider(nextLine);
      const renderTable = (headers, rows) => `<div class="md-table-wrap"><table class="md-table"><thead><tr>${headers.map((cell) => `<th>${renderInlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${headers.map((_, index) => `<td>${renderInlineMarkdown(row[index] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      const closeList = () => {
        if (!listType) return;
        html.push(`</${listType}>`);
        listType = "";
      };
      const openList = (type) => {
        if (listType === type) return;
        closeList();
        html.push(`<${type}>`);
        listType = type;
      };

      for (let index = 0; index < lines.length; index += 1) {
        const line = lines[index];
        const trimmed = line.trim();
        // GFM 表格：表头下一行由 --- / :---: 组成。先整体消费表格，
        // 防止普通段落逻辑将竖线原样输出。
        if (isTableHeader(line, lines[index + 1])) {
          closeList();
          const headers = parseTableRow(line);
          const rows = [];
          index += 2;
          while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
            rows.push(parseTableRow(lines[index]));
            index += 1;
          }
          index -= 1;
          html.push(renderTable(headers, rows));
          continue;
        }
        if (!trimmed) {
          closeList();
          html.push('<div class="md-gap"></div>');
          continue;
        }

        const headingMatch = trimmed.match(/^#{1,6}\s*(.+)$/);
        if (headingMatch) {
          closeList();
          html.push(`<p class="md-heading">${renderInlineMarkdown(headingMatch[1])}</p>`);
          continue;
        }

        const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
        if (bulletMatch) {
          openList("ul");
          html.push(`<li>${renderInlineMarkdown(bulletMatch[1])}</li>`);
          continue;
        }

        const orderedMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
        if (orderedMatch) {
          openList("ol");
          html.push(`<li>${renderInlineMarkdown(orderedMatch[2])}</li>`);
          continue;
        }

        closeList();
        html.push(`<p>${renderInlineMarkdown(trimmed)}</p>`);
      }

      closeList();
      return html.join("");
    }

    function parseMainQaData(value) {
      // action_answer 在实时流、历史接口中可能被二次 JSON 序列化。
      // 逐层展开，避免 { answer: '"{...}"' } 时建议问题被当作普通文本丢掉。
      let parsed = value;
      for (let index = 0; index < 3 && typeof parsed === "string"; index += 1) {
        try { parsed = JSON.parse(parsed); } catch { break; }
      }
      return parsed;
    }

    const MAIN_QA_REFERENCE_ACTIONS = new Set([
      "roger", "question_analysis", "query_data", "answer_generation", "answer_complete",
      "error", "stop", "gz_travel_homepage_card", "gz_dialogue_entity_info",
      "gz_travel_homepage_text_card", "travel_itinerary_planning_args_templete",
      "travel_itinerary_llm_response", "search_canidates_infos",
      "travel_itinerary_planning_results", "r1_results", "shopping_info",
      "travel_itinerary_planning_candidates", "itinerary_question_suggest",
      "TravelOrderTool-NotSupported", "TravelOrderTool-FinalResult",
      "TravelOrderTool-FinalResultLink", "Final Answer", "finish"
    ]);

    function mainQaActionData(raw = {}) {
      const detail = parseMainQaData(raw?.detail);
      return parseMainQaData(detail?.data ?? raw?.data ?? raw?.answer ?? raw?.payload);
    }

    function mainQaDataSummary(data) {
      const candidateList = Array.isArray(data?.[0]?.candidates)
        ? data[0].candidates
        : (Array.isArray(data?.candidates) ? data.candidates : null);
      return {
        kind: Array.isArray(data) ? "array" : (data === null ? "null" : typeof data),
        length: Array.isArray(data) ? data.length : undefined,
        listLength: Array.isArray(data?.list) ? data.list.length : undefined,
        candidateLength: candidateList?.length,
        entityType: data?.entity_type || data?.[0]?.entity_type || ""
      };
    }

    function logMainQaAction(raw, source = "sse") {
      const action = raw?.event || raw?.action || "(unknown)";
      const data = mainQaActionData(raw);
      const known = MAIN_QA_REFERENCE_ACTIONS.has(action) || ["answer", "intermediate"].includes(action);
      const logger = known ? console.groupCollapsed : console.group;
      logger.call(console, `[MainQA][${source}] ${action}${known ? "" : " ⚠️ 未匹配 action"}`);
      console.log("原始 action", raw);
      console.log("解析后 data", data);
      console.log("数据摘要", mainQaDataSummary(data));
      console.log("进度标记", {
        processHint: typeof data === "string" ? data : (raw?.message?.message || ""),
        answerGenerationActive: action === "answer_generation",
        answerFinished: ["error", "stop", "Final Answer", "finish"].includes(action),
        hideCandidateCards: action === "stop"
      });
      console.groupEnd();
    }

    function normalizeMainQaActionEvents(...groups) {
      const events = [];
      const collect = (value, inheritedSourceId = "") => {
        const parsed = parseMainQaData(value);
        if (Array.isArray(parsed)) {
          parsed.forEach((item) => collect(item, inheritedSourceId));
          return;
        }
        if (!parsed || typeof parsed !== "object") return;
        // 部分网关把 plat_chat_id 放在 action_answer 的外层包装对象上，
        // 内层真正的路线事件不再重复该字段。采纳行程必须使用这个 ID，
        // 因此展开包装层时要将它继续传给所有内层 action。
        const sourceId = parsed.plat_chat_id
          || parsed.platChatId
          || parsed.data?.plat_chat_id
          || parsed.data?.platChatId
          || parsed.detail?.plat_chat_id
          || parsed.detail?.platChatId
          || inheritedSourceId;
        if (parsed.event || parsed.action) {
          events.push(sourceId && !parsed.plat_chat_id
            ? { ...parsed, plat_chat_id: sourceId }
            : parsed);
        }
        // 同一份 action 流在不同网关版本会再包进 data / outputs；全部展开。
        collect(parsed.action_answer, sourceId);
        collect(parsed.actionAnswer, sourceId);
        collect(parsed.data?.action_answer, sourceId);
        collect(parsed.data?.actionAnswer, sourceId);
        collect(parsed.data?.outputs?.action_answer, sourceId);
        collect(parsed.data?.outputs?.actionAnswer, sourceId);
        collect(parsed.detail?.action_answer, sourceId);
        collect(parsed.detail?.actionAnswer, sourceId);
        collect(parsed.detail?.data?.action_answer, sourceId);
        collect(parsed.detail?.data?.actionAnswer, sourceId);
      };
      groups.forEach(collect);
      return events;
    }

    function mainQaTextParts(text) {
      const source = String(text || "");
      const match = source.match(/<think>([\s\S]*?)<\/think>/i);
      return {
        answer: (match ? source.replace(match[0], "") : source).trim(),
        think: match?.[1]?.trim() || ""
      };
    }

    function mainQaSafeUrl(value) {
      try {
        const url = new URL(String(value || ""), window.location.href);
        return ["http:", "https:"].includes(url.protocol) ? url.href : "";
      } catch { return ""; }
    }

    function mainQaItemHtml(item = {}) {
      const name = item.name || item.title || item.entity_name || item.poi_name || item.product_name || item.station_name || item.scenicSpotAlias || item.scenicSpotName || item.specialSpotName || item.specialFood || item.eventName || item.hotelName || item.productName || "文旅推荐";
      const rawImage = item.image || item.imageCompress || item.image_url || item.cover || item.pic || item.picture || item.logo || "";
      const image = mainQaSafeUrl(Array.isArray(rawImage) ? rawImage[0] : rawImage);
      const meta = [item.entity_type || item.nodeType || item.category, item.address || item.district || item.city || item.desc || item.description].filter(Boolean).join(" · ");
      const price = item.slowSeasonPrice || item.cost || item.ticketPrice || item.price;
      const url = mainQaSafeUrl(item.url || item.link || item.detail_url || "");
      const content = `${image ? `<img class="mainqa-card-image" src="${escapeHtml(image)}" alt="">` : '<span class="mainqa-card-image"></span>'}<span><span class="mainqa-card-name">${escapeHtml(name)}</span>${meta ? `<span class="mainqa-card-meta">${escapeHtml(meta)}</span>` : ""}${price ? `<span class="mainqa-card-price">¥${escapeHtml(price)}起</span>` : ""}</span>`;
      return url ? `<a class="mainqa-card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${content}</a>` : `<div class="mainqa-card">${content}</div>`;
    }

    function mainQaImage(item = {}) {
      const raw = item.image || item.imageCompress || item.image_url || item.cover || item.pic || item.picture || "";
      return mainQaSafeUrl(Array.isArray(raw) ? raw[0] : raw);
    }
    function mainQaRecordLink(item, className, content) {
      if (!mainQaRecordTarget(item).miniPath) return `<div class="${className}">${content}</div>`;
      return `<a class="${className}" href="#" data-mainqa-record="${escapeHtml(encodeURIComponent(JSON.stringify(item || {})))}">${content}</a>`;
    }
    function mainQaScenicCardHtml(item = {}, selectable = false) {
      const image = mainQaImage(item);
      const name = item.scenicSpotAlias || item.specialSpotName || item.scenicSpotName || item.name || "景区推荐";
      const tags = (item.scenicSpotTags || item.subjectPreference || []).slice(0, 2);
      const score = item.scenicSpotScore ? Number(item.scenicSpotScore).toFixed(1) : "";
      const body = `${image ? `<img class="mainqa-scenic-image" src="${escapeHtml(image)}" alt="">` : '<span class="mainqa-scenic-image"></span>'}<span><span class="mainqa-scenic-title">${escapeHtml(name)}</span><span class="mainqa-scenic-tags">${score ? `<span>${escapeHtml(score)}分</span>` : ""}${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</span><span class="mainqa-scenic-meta">${item.openingStart || item.openingEnd ? `开放：${escapeHtml(item.openingStart || "")} - ${escapeHtml(item.openingEnd || "")}` : ""}</span><span class="mainqa-scenic-meta">门票：${escapeHtml(item.cost || item.ticketPrice || item.charging || "免费")}　游览：${escapeHtml(item.tourDurationText || item.tourDuration || "")}</span><span class="mainqa-scenic-meta">${escapeHtml(item.addressDetail || item.address || item.city || "")}</span></span>${selectable ? `<input class="mainqa-scenic-check" type="checkbox" value="${escapeHtml(name)}">` : ""}`;
      return selectable ? `<div class="mainqa-scenic-card">${body}</div>` : mainQaRecordLink(item, "mainqa-scenic-card", body);
    }
    function mainQaFolkCardHtml(item = {}) {
      const image = mainQaImage(item) || (item.entity_type === "美食" ? "https://weblibs.rxhui.com/uniapp/intelligent/wdgz/qa/quick_2-min.jpg" : "https://weblibs.rxhui.com/uniapp/intelligent/wdgz/qa/img_no-min.jpg");
      const name = item.specialFood || item.eventName || item.productName || item.name || "文旅推荐";
      return mainQaRecordLink(item, "mainqa-folk-card", `<img class="mainqa-folk-image" src="${escapeHtml(image)}" alt=""><span class="mainqa-folk-copy"><span class="mainqa-folk-title">${escapeHtml(name)}</span><span class="mainqa-folk-desc">${escapeHtml(item.introduction || item.eventDescription || "")}</span></span>`);
    }
    function mainQaHotelCardHtml(item = {}) {
      const image = mainQaImage(item);
      const name = item.hotelName || item.restaurantName || item.name || item.title || "推荐服务";
      const desc = item.introduction || item.description || item.addressDetail || item.address || item.city || "";
      const price = item.price || item.cost || item.lowestPrice || item.minPrice || "";
      return mainQaRecordLink(item, "mainqa-hotel-card", `${image ? `<img class="mainqa-hotel-image" src="${escapeHtml(image)}" alt="">` : '<span class="mainqa-hotel-image"></span>'}<span><span class="mainqa-hotel-title">${escapeHtml(name)}</span><span class="mainqa-hotel-detail">${escapeHtml(desc)}</span>${price ? `<span class="mainqa-hotel-price">¥${escapeHtml(price)}起</span>` : ""}</span>`);
    }

    function mainQaEntityField(type) {
      if (type === "美食") return "specialFood";
      if (type === "酒店") return "hotelName";
      if (type === "餐饮") return "restaurantName";
      if (type === "数字分身") return "nickname";
      if (["plane", "train", "航班", "火车"].includes(type)) return "transportNum";
      return "scenicSpotAlias";
    }

    function mainQaRecordTarget(record = {}) {
      if (record?.sourceFrom === "outside") return { miniPath: "", external: "" };
      const gkh = getGkhTzId(record);
      if (!gkh) return { miniPath: "", external: "" };
      const type = record.entity_type || "";
      let miniPath = "";
      if (["景区", "打卡"].includes(type)) miniPath = `/common/scenic/detail?itemId=${encodeURIComponent(gkh.itemId || "")}&goodsId=${encodeURIComponent(gkh.goodsId || "")}`;
      else if (type === "酒店") miniPath = `/common/hotel/detail?itemId=${encodeURIComponent(gkh.itemId || "")}&goodsId=${encodeURIComponent(gkh.goodsId || "")}`;
      else if (type === "线路") miniPath = `/common/tourist-line/detail?itemId=${encodeURIComponent(gkh.itemId || "")}&goodsId=${encodeURIComponent(gkh.goodsId || "")}`;
      // GKH 问答只允许展示并跳转 tzId 中明确标记为 GKH 的实体。
      return { miniPath, external: "" };
    }

    function logGkhNavigation(stage, detail = {}) {
      console.info(`[GKH_NAV] ${stage}`, {
        timestamp: new Date().toISOString(),
        pageUrl: window.location.href,
        wxEnvironment: window.__wxjs_environment || "",
        userAgent: navigator.userAgent,
        ...detail
      });
    }

    function navigateToGkhMiniProgram(miniPath, context = {}) {
      if (!miniPath) {
        logGkhNavigation("blocked: empty mini program path", { context });
        return false;
      }
      const miniProgram = wx?.miniProgram || window.wx?.miniProgram;
      logGkhNavigation("request", {
        miniPath,
        context,
        bridgeAvailable: Boolean(miniProgram),
        navigateToAvailable: Boolean(miniProgram?.navigateTo),
        getEnvAvailable: Boolean(miniProgram?.getEnv)
      });
      if (!miniProgram?.navigateTo) {
        console.warn("[GKH_NAV] bridge unavailable", { miniPath, context, wx, windowWx: window.wx });
        showToast("请在贵客荟小程序内打开详情");
        return false;
      }
      if (miniProgram.getEnv) {
        try {
          miniProgram.getEnv((environment) => {
            logGkhNavigation("environment", { miniPath, context, environment });
          });
        } catch (error) {
          console.warn("[GKH_NAV] getEnv threw", { miniPath, context, error });
        }
      }
      try {
        miniProgram.navigateTo({
          url: miniPath,
          success(result) {
            logGkhNavigation("navigateTo success", { miniPath, context, result });
          },
          fail(error) {
            console.warn("[GKH_NAV] navigateTo failed", { miniPath, context, error });
            showToast("页面跳转失败，请稍后重试");
          },
          complete(result) {
            logGkhNavigation("navigateTo complete", { miniPath, context, result });
          }
        });
        return true;
      } catch (error) {
        console.warn("[GKH_NAV] navigateTo threw", { miniPath, context, error });
        showToast("页面跳转失败，请稍后重试");
        return false;
      }
    }

    function navigateBackFromKefu() {
      const miniProgram = wx?.miniProgram || window.wx?.miniProgram;
      const browserBack = () => {
        if (window.history.length > 1) window.history.back();
        else showToast("已返回客服首页");
      };
      if (!miniProgram?.getEnv || !miniProgram?.navigateBack) {
        browserBack();
        return;
      }
      let resolved = false;
      const fallbackTimer = window.setTimeout(() => {
        if (!resolved) browserBack();
      }, 500);
      try {
        miniProgram.getEnv((environment) => {
          resolved = true;
          window.clearTimeout(fallbackTimer);
          if (!environment?.miniprogram) {
            browserBack();
            return;
          }
          miniProgram.navigateBack({
            delta: 1,
            fail(error) {
              console.warn("navigate back from GKH customer service failed", error);
              // 客服 WebView 若是小程序页面栈首层，navigateBack 会失败，
              // 此时回到贵客荟首页 tab，避免返回按钮没有任何反应。
              miniProgram.switchTab({
                url: "/pages/index/index",
                fail(switchError) {
                  console.warn("switch to GKH home failed", switchError);
                  showToast("返回失败，请点击右上角关闭");
                }
              });
            }
          });
        });
      } catch (error) {
        resolved = true;
        window.clearTimeout(fallbackTimer);
        console.warn("detect GKH mini program environment failed", error);
        browserBack();
      }
    }

    // 行程详情节点与问答推荐卡使用同一套贵客荟跳转规则。
    function openItineraryNodeDetail(node = {}) {
      const nodeDetail = node?.extendJson?.nodeDetail || node?.detail || {};
      const rawType = nodeDetail.entity_type || node.entity_type || nodeDetail.nodeType || node.nodeType || "";
      const entityType = ({ ATTRACTION: "景区", DINING: "餐饮", ACCOMMODATION: "酒店", ENTERTAINMENT: "文娱" })[rawType] || rawType;
      const record = { ...node, ...nodeDetail, entity_type: entityType };
      const target = mainQaRecordTarget(record);
      if (!target.miniPath) return;
      return navigateToGkhMiniProgram(target.miniPath, { source: "itinerary-node", record })
        ? "正在跳转贵客荟…"
        : "页面跳转失败，请稍后重试";
    }

    function formatMainQaRouteAnswer(answerContent, candidates = []) {
      const source = String(answerContent || "");
      const replacements = [];
      (Array.isArray(candidates) ? candidates : []).forEach((item) => {
        const field = mainQaEntityField(item?.entity_type);
        const canonical = item?.[field];
        if (!canonical) return;
        [canonical, ...(Array.isArray(item.ori_words) ? item.ori_words : [])].forEach((name) => {
          if (!name) return;
          replacements.push({ name: String(name), record: { ...item, [field]: name } });
        });
      });
      const tokens = [];
      let parsed = source;
      replacements.sort((a, b) => b.name.length - a.name.length).forEach((replacement, index) => {
        const token = `MAINQA_ENTITY_LINK_${index}_X`;
        if (!parsed.includes(replacement.name)) return;
        parsed = parsed.split(replacement.name).join(token);
        const target = mainQaRecordTarget(replacement.record);
        const payload = encodeURIComponent(JSON.stringify(replacement.record));
        tokens.push({
          token,
          html: target.miniPath
            ? `<a class="mainqa-entity-link" href="#" data-mainqa-record="${escapeHtml(payload)}">${escapeHtml(replacement.name)}</a>`
            : escapeHtml(replacement.name)
        });
      });
      let html = formatPlainText(parsed);
      tokens.forEach(({ token, html: link }) => { html = html.split(token).join(link); });
      return html;
    }

    const mountedRouteMapApps = new Map();
    const pendingRouteMapNodes = new Set();
    let routeMapObserver = null;
    function getRouteMapObserver() {
      if (routeMapObserver || !window.IntersectionObserver) return routeMapObserver;
      routeMapObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const node = entry.target;
          if (entry.isIntersecting) {
            pendingRouteMapNodes.delete(node);
            mountRouteMap(node);
            return;
          }
          const app = mountedRouteMapApps.get(node);
          if (!app) return;
          // 高德地图实例包含 Canvas、事件系统和大量内部对象。离开可视区后
          // 立即销毁，避免浏览长历史时实例只增不减，最终触发 iOS WebContent
          // 因内存压力被系统回收并以相同 URL 重新创建页面。
          app.unmount();
          mountedRouteMapApps.delete(node);
          node.classList.add("mainqa-route-lazy-placeholder");
          node.setAttribute("aria-label", "行程地图待加载");
          pendingRouteMapNodes.add(node);
        });
      }, { root: chatScrollViewport, rootMargin: "120px 0px", threshold: 0.01 });
      return routeMapObserver;
    }
    function mountRouteMap(node) {
      if (!node || mountedRouteMapApps.has(node)) return;
      try {
        const props = JSON.parse(decodeURIComponent(node.dataset.mainqaRouteMap || ""));
        node.classList.remove("mainqa-route-lazy-placeholder");
        node.removeAttribute("aria-label");
        const app = createApp(MainQaRouteMap, props);
        app.mount(node); mountedRouteMapApps.set(node, app);
      } catch (error) { console.warn("mainQA route map payload invalid", error); }
    }
    const mountedAnswerCardApps = new Map();
    const mountedTypePickerApps = new Map();
    const pendingAnswerCardNodes = new Set();
    const pendingItineraryStatusNodes = new Set();
    let answerCardObserver = null;
    function getAnswerCardObserver() {
      if (answerCardObserver || !window.IntersectionObserver) return answerCardObserver;
      answerCardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          answerCardObserver?.unobserve(node);
          pendingAnswerCardNodes.delete(node);
          mountMainQaAnswerCard(node);
        });
      }, { root: chatScrollViewport, rootMargin: "360px 0px", threshold: 0.01 });
      return answerCardObserver;
    }
    let itineraryStatusObserver = null;
    function getItineraryStatusObserver() {
      if (itineraryStatusObserver || !window.IntersectionObserver) return itineraryStatusObserver;
      itineraryStatusObserver = new IntersectionObserver((entries) => {
        const visibleNodes = [];
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          itineraryStatusObserver?.unobserve(entry.target);
          pendingItineraryStatusNodes.delete(entry.target);
          visibleNodes.push(entry.target);
        });
        if (visibleNodes.length) void syncMainQaItineraryCollectStatus({
          querySelectorAll: () => visibleNodes.flatMap((node) => [...node.querySelectorAll('[data-mainqa-route="collect"][data-mainqa-itinerary]')])
        });
      }, { root: chatScrollViewport, rootMargin: "360px 0px", threshold: 0.01 });
      return itineraryStatusObserver;
    }
    let itineraryPlannerApp = null;
    let itineraryPlannerRequestId = 0;
    let itineraryRouteTransitionId = 0;
    let itineraryHistoryBackPending = false;
    let itineraryRouteRenderedBeforePop = false;

    const appBasePath = String(import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
    const ITINERARY_LIST_PATH = `${appBasePath}/itinerary`;
    const ITINERARY_DETAIL_PATH_PREFIX = `${ITINERARY_LIST_PATH}/`;

    function currentItineraryRoute() {
      const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
      if (pathname === ITINERARY_LIST_PATH) return { name: "list", itineraryId: "" };
      if (!pathname.startsWith(ITINERARY_DETAIL_PATH_PREFIX)) return null;
      const itineraryId = decodeURIComponent(pathname.slice(ITINERARY_DETAIL_PATH_PREFIX.length));
      return itineraryId ? { name: "detail", itineraryId } : { name: "list", itineraryId: "" };
    }

    function itineraryRouteUrl(pathname) {
      const url = new URL(window.location.href);
      url.pathname = pathname;
      url.hash = "";
      return url.toString();
    }

    function clearItineraryRouteTransition() {
      document.querySelectorAll(".itinerary-route-fade-out,.itinerary-route-fade-in")
        .forEach((node) => node.classList.remove("itinerary-route-fade-out", "itinerary-route-fade-in"));
    }

    async function nextPaint() {
      await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
    }

    async function runItineraryRouteTransition(_direction, update) {
      const transitionId = ++itineraryRouteTransitionId;
      clearItineraryRouteTransition();
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      const mountNode = document.querySelector("#itineraryPlannerMount");
      const currentPage = mountNode?.querySelector(".itinerary-overlay") || document.querySelector(".board");
      if (reducedMotion || !currentPage) {
        await update(false);
        return;
      }
      const currentIsItinerary = currentPage.classList.contains("itinerary-overlay");
      // 客服首页始终保留在行程层下面。返回首页时只淡出上层行程页，
      // 不再让已经可见的首页重复淡入，避免出现一次亮度闪动。
      if (currentIsItinerary) {
        currentPage.classList.add("itinerary-route-fade-out");
        await new Promise((resolve) => window.setTimeout(resolve, 110));
        if (transitionId !== itineraryRouteTransitionId) return;
      }
      await update(true);
      if (transitionId !== itineraryRouteTransitionId) return;
      await nextPaint();
      const nextPage = mountNode?.querySelector(".itinerary-overlay") || document.querySelector(".board");
      if (!nextPage) return;
      const nextIsItinerary = nextPage.classList.contains("itinerary-overlay");
      nextPage.classList.remove("itinerary-route-fade-out");
      if (!nextIsItinerary) return;
      nextPage.classList.add("itinerary-route-fade-in");
      await new Promise((resolve) => window.setTimeout(resolve, 150));
      nextPage.classList.remove("itinerary-route-fade-in");
    }

    function closeItineraryPlanner() {
      itineraryPlannerRequestId += 1;
      const mountNode = document.querySelector("#itineraryPlannerMount");
      // Vite 热更新会重建当前闭包，旧的 itineraryPlannerApp 引用会丢失；
      // 以 Vue 挂载节点保存的实例为准，避免多个列表实例同时请求和渲染。
      const mountedApp = mountNode?.__vue_app__;
      if (mountedApp && mountedApp !== itineraryPlannerApp) mountedApp.unmount();
      itineraryPlannerApp?.unmount();
      itineraryPlannerApp = null;
      mountNode?.replaceChildren();
    }

    function returnFromItineraryRoute(alreadyRendered = false) {
      if (!currentItineraryRoute()) {
        closeItineraryPlanner();
        return;
      }
      itineraryRouteRenderedBeforePop = Boolean(alreadyRendered);
      itineraryHistoryBackPending = true;
      window.history.back();
    }

    function closeItineraryRoute() {
      if (!currentItineraryRoute()) {
        closeItineraryPlanner();
        return;
      }
      itineraryHistoryBackPending = true;
      window.history.back();
    }

    function recordItineraryDetailRoute(itineraryId) {
      const id = String(itineraryId || "");
      const current = currentItineraryRoute();
      if (!id || (current?.name === "detail" && current.itineraryId === id)) return;
      window.history.pushState(
        { ...(window.history.state || {}), kefuItineraryRoute: "detail", kefuItineraryFromList: current?.name === "list" },
        "",
        itineraryRouteUrl(`${ITINERARY_DETAIL_PATH_PREFIX}${encodeURIComponent(id)}`)
      );
    }

    async function openItineraryListRoute() {
      const current = currentItineraryRoute();
      await runItineraryRouteTransition("forward", async (nativeTransition) => {
        if (current?.name !== "list") {
          window.history.pushState(
            { ...(window.history.state || {}), kefuItineraryRoute: "list", kefuItineraryFromList: false },
            "",
            itineraryRouteUrl(ITINERARY_LIST_PATH)
          );
        }
        await openItineraryPlanner({ routeManaged: true, routeDirection: nativeTransition ? "none" : "forward" });
      });
    }

    async function openItineraryDetailRoute(itineraryId, previewDetail = null) {
      const id = String(itineraryId || (previewDetail ? "preview" : ""));
      if (!id) return;
      const current = currentItineraryRoute();
      await runItineraryRouteTransition("forward", async (nativeTransition) => {
        window.history.pushState(
          {
            ...(window.history.state || {}),
            kefuItineraryRoute: "detail",
            kefuItineraryFromList: current?.name === "list",
            ...(previewDetail ? { kefuItineraryPreview: previewDetail } : {})
          },
          "",
          itineraryRouteUrl(`${ITINERARY_DETAIL_PATH_PREFIX}${encodeURIComponent(id)}`)
        );
        await openItineraryPlanner({
          routeManaged: true,
          routeDirection: nativeTransition ? "none" : "forward",
          ...(previewDetail ? { previewDetail } : { initialItineraryId: id })
        });
      });
    }

    async function syncItineraryRoute(routeDirection = "none") {
      const route = currentItineraryRoute();
      if (!route) {
        closeItineraryPlanner();
        return;
      }
      if (route.name === "list") {
        await openItineraryPlanner({ routeManaged: true, routeDirection });
        return;
      }
      const previewDetail = route.itineraryId === "preview" ? window.history.state?.kefuItineraryPreview : null;
      if (route.itineraryId === "preview" && !previewDetail) {
        window.history.replaceState(
          { ...(window.history.state || {}), kefuItineraryRoute: "list" },
          "",
          itineraryRouteUrl(ITINERARY_LIST_PATH)
        );
        await openItineraryPlanner({ routeManaged: true, routeDirection });
        return;
      }
      await openItineraryPlanner({
        routeManaged: true,
        routeDirection,
        ...(previewDetail ? { previewDetail } : { initialItineraryId: route.itineraryId })
      });
    }

    async function openItineraryPlanner(options = {}) {
      if (itineraryPlannerApp) closeItineraryPlanner();
      const requestId = ++itineraryPlannerRequestId;
      const mountNode = document.querySelector("#itineraryPlannerMount");
      if (!mountNode) return;
      try {
        // 除当前模块记录的实例外，亦清理热更新前遗留的 Vue 实例。
        if (mountNode.__vue_app__) mountNode.__vue_app__.unmount();
        mountNode.replaceChildren();
        await ensureMainQaLogin();
        if (requestId !== itineraryPlannerRequestId) return;
        itineraryPlannerApp = createApp(ItineraryPlanner, {
          authorization: mainQaLoginState.accessToken,
          clientId: MAIN_QA_GKH_CONFIG.clientId,
          apiBase: import.meta.env.DEV
            ? "/hxx/authAdminService"
            : hxxAuthBaseUrl,
          onClose: options.routeManaged ? closeItineraryRoute : closeItineraryPlanner,
          onRouteBack: options.routeManaged ? returnFromItineraryRoute : undefined,
          onOpenDetail: options.routeManaged ? recordItineraryDetailRoute : (itineraryId) => console.info("open itinerary detail", { itineraryId }),
          nodeOpen: openItineraryNodeDetail,
          ...options,
        });
        itineraryPlannerApp.mount(mountNode);
      } catch (error) {
        console.warn("open itinerary planner failed", error);
        closeItineraryPlanner();
        showToast(error?.message || "行程服务暂不可用，请稍后重试");
      }
    }

    function getMainQaItineraryContext(element) {
      try {
        return JSON.parse(decodeURIComponent(element?.dataset?.mainqaItinerary || ""));
      } catch (error) {
        console.warn("mainQA itinerary payload invalid", error);
        return null;
      }
    }

    function itineraryApiBaseUrl() {
      return import.meta.env.DEV
        ? "/hxx/authAdminService"
        : hxxAuthBaseUrl;
    }

    async function syncMainQaItineraryCollectStatus(scope = chatList) {
      const buttons = [...(scope?.querySelectorAll?.('[data-mainqa-route="collect"][data-mainqa-itinerary]') || [])];
      const sourceIds = [...new Set(buttons.map((button) => getMainQaItineraryContext(button)?.sourceId).filter(Boolean).map(String))];
      if (!sourceIds.length) return;
      try {
        await ensureMainQaLogin();
        const response = await fetch(`${itineraryApiBaseUrl()}/api/itinerary/collect/batch-check`, {
          method: "POST",
          headers: { "Content-Type": "application/json", clientId: MAIN_QA_GKH_CONFIG.clientId, Authorization: `Bearer ${mainQaLoginState.accessToken}` },
          body: JSON.stringify({ sourceIds, sourceType: "CHAT" })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.code != null && ![0, 200].includes(Number(result.code)))) throw new Error(result.msg || "查询行程采纳状态失败");
        const data = result.data || result;
        const collectedSourceIds = new Set((data.collectedSourceIds || []).map(String));
        const idMap = data.sourceIdToItineraryIdMap || {};
        buttons.forEach((button) => {
          const sourceId = String(getMainQaItineraryContext(button)?.sourceId || "");
          const itineraryId = idMap[sourceId];
          // 只有存在可打开的行程记录时，才允许显示“已采纳”。
          const isCollected = collectedSourceIds.has(sourceId) && itineraryId != null;
          button.classList.toggle("is-collected", isCollected);
          if (isCollected) {
            button.dataset.itineraryId = String(itineraryId);
            button.textContent = "✓ 已采纳";
          } else {
            delete button.dataset.itineraryId;
            button.textContent = "采纳行程";
          }
        });
      } catch (error) {
        console.warn("sync mainQA itinerary collect status failed", error);
      }
    }

    async function collectMainQaItinerary(button, context) {
      if (!context || button.dataset.collecting === "true") return;
      // 与 travel-client/packageMainQA 保持一致：CHAT 行程只能使用服务端
      // action 事件下发的 plat_chat_id 作为幂等来源，不能拿 conversationId 代替。
      if (!context.sourceId) {
        showToast("该行程缺少会话标识，请重新生成后再采纳");
        return;
      }
      button.dataset.collecting = "true";
      const originalText = button.textContent;
      button.textContent = "采纳中…";
      try {
        await ensureMainQaLogin();
        if (button.dataset.itineraryId) {
          const response = await fetch(`${itineraryApiBaseUrl()}/api/itinerary/collect/cancel`, {
            method: "POST",
            headers: { "Content-Type": "application/json", clientId: MAIN_QA_GKH_CONFIG.clientId, Authorization: `Bearer ${mainQaLoginState.accessToken}` },
            body: JSON.stringify({ itineraryId: button.dataset.itineraryId }),
          });
          const result = await response.json();
          if (!response.ok || (result.code != null && ![0, 200].includes(Number(result.code)))) throw new Error(result.msg || "取消采纳失败");
          delete button.dataset.itineraryId;
          button.classList.remove("is-collected");
          button.textContent = "采纳行程";
          showToast("已取消采纳行程");
          return;
        }
        const payload = buildItineraryCollectPayload(context);
        const response = await fetch(`${itineraryApiBaseUrl()}/api/itinerary/collect`, {
          method: "POST",
          headers: { "Content-Type": "application/json", clientId: MAIN_QA_GKH_CONFIG.clientId, Authorization: `Bearer ${mainQaLoginState.accessToken}` },
          body: JSON.stringify(payload),
        });
        const result = await response.json();
        if (!response.ok || (result.code != null && ![0, 200].includes(Number(result.code)))) throw new Error(result.msg || "采纳行程失败");
        const collectData = result?.data;
        const itineraryId = collectData?.itineraryId || collectData?.id || result?.itineraryId || result?.id
          || (typeof collectData === "string" || typeof collectData === "number" ? collectData : null);
        if (itineraryId == null || itineraryId === "") {
          throw new Error("采纳结果未返回行程 ID，请稍后重试");
        }
        button.dataset.itineraryId = String(itineraryId);
        button.classList.add("is-collected");
        button.textContent = "✓ 已采纳";
        showToast("采纳行程成功");
        await openItineraryDetailRoute(itineraryId);
      } catch (error) {
        console.warn("collect mainQA itinerary failed", error);
        button.textContent = originalText || "采纳行程";
        showToast(error?.message || "采纳行程失败，请稍后重试");
      } finally {
        delete button.dataset.collecting;
      }
    }
    function unmountMainQaRouteMaps(scope) {
      if (!scope) return;
      [...pendingRouteMapNodes].forEach((node) => {
        if (scope === node || scope.contains?.(node)) {
          routeMapObserver?.unobserve(node);
          pendingRouteMapNodes.delete(node);
        }
      });
      [...mountedRouteMapApps.entries()].forEach(([node, app]) => {
        if (scope === node || scope.contains?.(node)) {
          routeMapObserver?.unobserve(node);
          app.unmount();
          mountedRouteMapApps.delete(node);
        }
      });
    }
    function mountMainQaRouteMaps(scope) {
      if (!scope) return;
      scope.querySelectorAll?.("[data-mainqa-route-map]").forEach((node) => {
        if (mountedRouteMapApps.has(node) || pendingRouteMapNodes.has(node)) return;
        const observer = getRouteMapObserver();
        // 不支持 IntersectionObserver 的旧 WebView 保持立即挂载，避免地图永久空白。
        if (!observer) { mountRouteMap(node); return; }
        node.classList.add("mainqa-route-lazy-placeholder");
        node.setAttribute("aria-label", "行程地图待加载");
        pendingRouteMapNodes.add(node);
        observer.observe(node);
      });
    }
    function unmountMainQaAnswerCards(scope) {
      if (!scope) return;
      [...pendingItineraryStatusNodes].forEach((node) => {
        if (scope === node || scope.contains?.(node)) {
          itineraryStatusObserver?.unobserve(node);
          pendingItineraryStatusNodes.delete(node);
        }
      });
      [...pendingAnswerCardNodes].forEach((node) => {
        if (scope === node || scope.contains?.(node)) {
          answerCardObserver?.unobserve(node);
          pendingAnswerCardNodes.delete(node);
        }
      });
      [...mountedAnswerCardApps.entries()].forEach(([node, app]) => {
        if (scope === node || scope.contains?.(node)) { app.unmount(); mountedAnswerCardApps.delete(node); }
      });
      [...mountedTypePickerApps.entries()].forEach(([node, app]) => {
        if (scope === node || scope.contains?.(node)) { app.unmount(); mountedTypePickerApps.delete(node); }
      });
    }
    function openMainQaRecord(record) {
      const target = mainQaRecordTarget(record);
      if (target.miniPath) navigateToGkhMiniProgram(target.miniPath, { source: "answer-card", record });
    }
    function mountMainQaAnswerCard(node) {
      if (!node || mountedAnswerCardApps.has(node)) return;
      try {
        const props = JSON.parse(decodeURIComponent(node.dataset.mainqaAnswerCards || ""));
        const app = createApp(MainQaAnswerCards, {
          ...props,
          onOpen: openMainQaRecord,
          onAsk: (question) => sendPrompt(question),
          onGenerate: ({ city, items }) => {
            if (!items?.length) { showToast("请先选择至少一个目的地或景点"); return; }
            const names = items.map((item) => city ? (item.shortName || item.name) : (item.scenicSpotAlias || item.specialSpotName || item.name)).filter(Boolean);
            const tool = city ? { travel_itinerary_planning: { title: "", type: "", detail: { args_templete: { trip_info: { destination_choosed: items } } } } } : { travel_itinerary_planning: { title: "", type: "", detail: { args_templete: { scenic_spots: { optional_stops_choosed: items } } } } };
            submitQuestion(`${names.join("、")}路线规划`, "mainqa_card", { tool });
          }
        });
        app.mount(node); mountedAnswerCardApps.set(node, app);
      } catch (error) { console.warn("mainQA card payload invalid", error); }
    }
    function mountMainQaTypePicker(node) {
      if (!node || mountedTypePickerApps.has(node)) return;
      try {
        const props = JSON.parse(decodeURIComponent(node.dataset.mainqaTypePicker || ""));
        const app = createApp(MainQaTypePicker, {
          ...props,
          onChange: (type) => {
            const answerRoot = node.closest(".mainqa-answer");
            if (!answerRoot) return;
            answerRoot.dataset.mainqaCandidateType = type;
            answerRoot.dispatchEvent(new CustomEvent("mainqa-candidate-type-change", { detail: { type } }));
          }
        });
        app.mount(node); mountedTypePickerApps.set(node, app);
      } catch (error) { console.warn("mainQA type picker payload invalid", error); }
    }
    function mountMainQaAnswerCards(scope, options = {}) {
      if (!scope) return;
      if (!options.skipItineraryStatus) {
        scope.querySelectorAll?.("[data-unified-message-key]").forEach((node) => {
          if (pendingItineraryStatusNodes.has(node)) return;
          const observer = getItineraryStatusObserver();
          if (!observer) { void syncMainQaItineraryCollectStatus(node); return; }
          pendingItineraryStatusNodes.add(node);
          observer.observe(node);
        });
      }
      scope.querySelectorAll?.("[data-mainqa-type-picker]").forEach(mountMainQaTypePicker);
      scope.querySelectorAll?.("[data-mainqa-answer-cards]").forEach((node) => {
        if (mountedAnswerCardApps.has(node) || pendingAnswerCardNodes.has(node)) return;
        const observer = getAnswerCardObserver();
        // 旧 WebView 没有 IntersectionObserver 时保持可用性，直接挂载。
        if (!observer) { mountMainQaAnswerCard(node); return; }
        pendingAnswerCardNodes.add(node);
        observer.observe(node);
      });
    }

    function buildMainQaAnswerState(events = []) {
      // 逐项复刻 chat-qa-item.vue 的 setData 状态转移；这里不将不同 action 粗暴合并成同一种卡片。
      const state = {
        processHint: "", candidates: [], planningCandidates: null, argsTemplate: null, mapData: null,
        routeDetail: null, r1DayPlans: [], isR1: false, isRoutePlan: false, showShopping: false,
        suggestions: [], cue: "", guide: "", cardType: "", cardData: [], filteredCardData: [],
        orderSupported: false, showMainAnswer: true, selectedArea: "贵州省", checkedIds: [],
        answerGenerationActive: false, hasReceivedAnswerGeneration: false, forceAnswerFinished: false,
        hideCandidateCards: false, progressAction: "", searchCandidates: null, entityLink: null,
        finalAnswer: "", r1ExtractAnswer: ""
      };
      (Array.isArray(events) ? events : []).forEach((raw) => {
        const action = raw?.event || raw?.action || "";
        // chat-qa-item.vue 的 setData 读取 detail.data。旧 mainQA 实时流同时带
        // answer 时，不能优先取 answer，否则 itinerary_question_suggest 的
        // { cue_text, questions } 会被覆盖成普通答案文本。
        const data = mainQaActionData(raw);
        state.progressAction = action || state.progressAction;
        // 与 chat-qa-item.vue 一致：intermediate 是工具调用轨迹，不应覆盖面向用户的 processHint。
        if (["roger", "question_analysis", "query_data", "answer_generation", "answer_complete"].includes(action)) {
          state.processHint = typeof data === "string" ? data : (raw?.message?.message || state.processHint);
        }
        if (action === "answer_generation") {
          state.answerGenerationActive = true;
          state.hasReceivedAnswerGeneration = true;
        }
        if (action === "error") {
          const detail = parseMainQaData(raw?.detail);
          state.processHint = detail?.message?.message || raw?.message?.message || (typeof data === "string" ? data : "回答生成失败");
          state.forceAnswerFinished = true;
          state.answerGenerationActive = false;
        }
        if (action === "stop") {
          state.processHint = typeof data === "string" ? data : "停止输出";
          state.forceAnswerFinished = true;
          state.answerGenerationActive = false;
          state.hideCandidateCards = true;
        }
        if (action === "r1_answer_extract_llm_result" && typeof data === "string") state.r1ExtractAnswer = data;
        if (action === "answer" && typeof data === "string") state.finalAnswer = data;
        if (action === "gz_travel_homepage_card") {
          state.showMainAnswer = false;
          const list = filterGkhRecords(Array.isArray(data) ? data : (data?.list || []));
          const type = data?.entity_type || list[0]?.entity_type || "";
          state.cardData = list.map((item) => ({ ...item, checked: false, checkAble: true }));
          state.cardType = type === "启发" ? "city" : (["景区", "打卡"].includes(type) ? "area" : ({ "美食": "food", "文娱": "holiday", "酒店": "hotel", "餐饮": "restaurant" }[type] || ""));
          const detail = parseMainQaData(raw?.detail);
          const options = raw?.cardOptions || detail?.cardOptions || data?.cardOptions;
          if (options) { state.selectedArea = options.selectedArea || state.selectedArea; state.checkedIds = options.checkedIds || []; }
        }
        if (action === "gz_dialogue_entity_info" && data && typeof data === "object" && hasGkhTzId(data)) state.candidates.push({ ...data, checked: false, checkAble: true });
        if (action === "gz_travel_homepage_text_card" && Array.isArray(data)) {
          state.candidates.push(...filterGkhRecords(data).map((item) => ({ ...item, checked: false, checkAble: true })));
        }
        if (action === "travel_itinerary_planning_args_templete" && Array.isArray(data)) state.argsTemplate = data[0] || null;
        if (action === "travel_itinerary_llm_response" && Array.isArray(data) && data[0]) {
          state.candidates = filterGkhRecords(data[0].candidates || []); state.isRoutePlan = false;
        }
        if (action === "search_canidates_infos") state.searchCandidates = data;
        if (action === "travel_itinerary_planning_results" && Array.isArray(data) && data[0]) {
          const item = data[0]; state.mapData = filterGkhRouteMapData(item.detail || {}); state.routeDetail = filterGkhRouteMapData(item.detail || {});
          state.candidates = filterGkhRecords(item.candidates || []);
          // 对齐 chat-qa-item.vue：路线是否生成成功只取决于 detail.result，
          // 不能再依赖经过 GKH tzId 过滤后的 candidates 是否还有数据。
          state.isRoutePlan = Boolean(item.detail?.result?.length);
        }
        if (action === "r1_results" && Array.isArray(data) && data[0]) {
          const item = data[0]; const incoming = filterGkhRecords(item.candidates || []);
          const missing = state.candidates.filter((old) => !incoming.some((next) => next?.id === old?.id));
          state.candidates = incoming.concat(missing); state.mapData = filterGkhRouteMapData(item.day_plans || []); state.routeDetail = { ...item, candidates: incoming, day_plans: filterGkhRouteMapData(item.day_plans || []) };
          state.r1DayPlans = filterGkhRouteMapData(item.day_plans || []); state.isR1 = true; state.isRoutePlan = Boolean(state.r1DayPlans.length);
        }
        if (action === "shopping_info" && Array.isArray(data) && data.length) state.showShopping = true;
        // 基准组件仅缓存该 action，不在这一步过滤，便于后续 action 使用完整数据。
        if (action === "travel_itinerary_planning_candidates") state.planningCandidates = data;
        if (action === "itinerary_question_suggest") {
          const directQuestions = Array.isArray(data) && data.every((item) => typeof item === "string") ? data : null;
          const suggestionData = Array.isArray(data) ? (data[0] || {}) : (data?.data || data || {});
          state.cue = suggestionData.cue_text || suggestionData.cueText || state.cue || "";
          const questions = directQuestions || suggestionData.questions || suggestionData.question_list || suggestionData.suggestions || [];
          state.suggestions = (Array.isArray(questions) ? questions : [questions]).filter(Boolean);
        }
        if (action === "TravelOrderTool-NotSupported") {
          state.guide = typeof data === "string" ? data : "暂不支持该订购服务";
          state.orderSupported = false;
        }
        if (action === "TravelOrderTool-FinalResult" && Array.isArray(data) && data.length) {
          state.showMainAnswer = false; state.orderSupported = true;
          const filteredData = filterGkhRecords(data);
          const type = filteredData[0]?.entity_type || "";
          state.cardType = ["景区", "打卡"].includes(type) ? "area" : ({ "美食": "food", "文娱": "holiday", "酒店": "hotel", "餐饮": "restaurant", "火车票订购": "train", "飞机票订购": "airplane", "本地活动订购": "activity" }[type] || "");
          if (["area", "food", "holiday"].includes(state.cardType)) state.filteredCardData = filteredData;
          else state.cardData = filteredData;
        }
        if (action === "TravelOrderTool-FinalResultLink") {
          state.showMainAnswer = false;
          const item = Array.isArray(data) ? data[0] : data;
          if (item && typeof item === "object") {
            const [linkName, rawLink] = Object.entries(item)[0] || [];
            state.entityLink = linkName ? {
              linkName,
              linkUrl: String(rawLink || "").replace("glsw-wd.enterprise.gafzcloud.com", "glsw-wd.aihuangxiaoxi.com")
            } : null;
            if (state.entityLink && !state.cardType && !state.cardData.length && !state.filteredCardData.length) state.cardType = "link";
          }
        }
        if (action === "Final Answer" || action === "finish") {
          state.forceAnswerFinished = true;
          state.answerGenerationActive = false;
          state.processHint = "";
          if (typeof data === "string" && data && data !== "不总结") state.finalAnswer = data;
        }
      });
      state.candidates = filterGkhRecords(state.candidates);
      state.cardData = filterGkhRecords(state.cardData);
      state.filteredCardData = filterGkhRecords(state.filteredCardData);
      if (!state.cardData.length && !state.filteredCardData.length && !state.candidates.length && !state.entityLink) state.cardType = "";
      return state;
    }

    function renderMainQaAnswer(text, events = [], streaming = false, question = "") {
      const state = buildMainQaAnswerState(events);
      // /messages 的最终正文通常在 message.answer；缺失时回退 action_answer 中 event=answer。
      const { answer, think } = mainQaTextParts(text || state.finalAnswer);
      const unique = (list) => list.filter((item, index, all) => {
        if (!item) return false;
        const key = item.id || item.name || item.title || item.entity_name || item.product_name || JSON.stringify(item);
        return all.findIndex((other) => {
          if (!other) return false;
          return (other.id || other.name || other.title || other.entity_name || other.product_name || JSON.stringify(other)) === key;
        }) === index;
      }).slice(0, 12);
      const routeDays = state.isR1 ? state.r1DayPlans : (state.routeDetail?.result || []);
      const mapPayload = escapeHtml(encodeURIComponent(JSON.stringify({ mapData: state.mapData || (state.isR1 ? state.r1DayPlans : state.routeDetail), isR1: state.isR1 })));
      // Keep the same preview/collect context used by packageMainQA's chat-qa-item.
      const eventSourceId = events.find((event) => event?.plat_chat_id || event?.data?.plat_chat_id)?.plat_chat_id
        || events.find((event) => event?.data?.plat_chat_id)?.data?.plat_chat_id;
      const sourceTitle = question || chatState.lastQuestion || "黄小西智能行程规划";
      const itineraryPayload = escapeHtml(encodeURIComponent(JSON.stringify({
        // 历史回答重新渲染时，不能使用全局的最后一次提问：那会让采纳的
        // 行程丢失原始标题，并以“黄小西智能行程规划”这个兜底标题入库。
        query: sourceTitle,
        sourceId: String(eventSourceId || ""),
        isR1: state.isR1,
        routeDetail: state.routeDetail,
        r1DayPlans: state.r1DayPlans,
      })));
      // 流式阶段会因每个 SSE 事件重绘回答 DOM。路线数据尚未稳定时不创建地图，
      // 避免同一张地图被卸载/初始化多次；回答完成后仅挂载一次。
      const excludedCandidateTypes = ["支支串飞", "小车小团", "自驾", "火车", "航班"];
      const cards = unique(state.candidates.filter((item) => !excludedCandidateTypes.includes(item?.entity_type)));
      const candidateTypes = [...new Set(cards.map((item) => item?.entity_type || item?.nodeType || "推荐").filter(Boolean))];
      const typePickerPayload = escapeHtml(encodeURIComponent(JSON.stringify({ types: candidateTypes })));
      const typePickerHtml = candidateTypes.length ? `<div data-mainqa-type-picker="${typePickerPayload}"></div>` : "";
      const routeHtml = !streaming && state.isRoutePlan ? `<section class="mainqa-section"><div data-mainqa-route-map="${mapPayload}"></div><div class="mainqa-actions mainqa-actions--route"><div class="mainqa-actions__primary"><button type="button" data-mainqa-route="view" data-mainqa-itinerary="${itineraryPayload}">查看行程规划</button><button type="button" data-mainqa-route="collect" data-mainqa-itinerary="${itineraryPayload}">采纳行程</button></div>${typePickerHtml}</div></section>` : "";
      const cardSource = state.filteredCardData.length ? state.filteredCardData : state.cardData;
      const hasOrderCards = state.orderSupported && Boolean(cardSource.length) && state.cardType !== "link";
      // chat-qa-item.vue 的 candidate-cards-block 在路线结果完成后仍展示候选横向卡片；
      // 路线地图和 candidates 不是互斥关系。
      const cardPayload = escapeHtml(encodeURIComponent(JSON.stringify({ cardType: state.cardType, cardData: cardSource, candidates: cards, orderSupported: state.orderSupported })));
      const normalCards = state.cardType === "city" ? cardSource.map((item, index) => `<details class="mainqa-city-card"><summary>${escapeHtml(item.shortName || item.name || `目的地${index + 1}`)}<label><input type="checkbox" value="${escapeHtml(item.shortName || item.name || "")}">选择</label></summary><p><b>推荐景点：</b>${escapeHtml(item.recommendedAttractions || "暂无")}</p><p><b>小众推荐：</b>${escapeHtml(item.nicheAttractions || "暂无")}</p><p><b>当地美食：</b>${escapeHtml(item.specialFood || "暂无")}</p></details>`).join("")
        : ["food", "holiday"].includes(state.cardType) ? `<div class="mainqa-folk-grid">${cardSource.map(mainQaFolkCardHtml).join("")}</div>`
        : ["train", "airplane", "activity"].includes(state.cardType) ? cardSource.map((item) => { const url = mainQaSafeUrl(item.url); const cls = state.cardType; const title = item.starting_name ? `${item.starting_name}${item.arriving_name ? ` - ${item.arriving_name}` : ""}` : (item.category_name ? `${item.category_name}订购` : item.entity_type); const body = `<span class="mainqa-order-title">${escapeHtml(title || "订购服务")}</span><span class="mainqa-order-meta">${escapeHtml(item.starting_date || "点击查看详情")}</span>`; return url ? `<a class="mainqa-order ${cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${body}</a>` : `<div class="mainqa-order ${cls}">${body}</div>`; }).join("")
        : state.cardType === "area" ? `<div class="mainqa-card-row">${cardSource.map((item) => mainQaScenicCardHtml(item, !state.orderSupported)).join("")}</div>`
        : ["hotel", "restaurant"].includes(state.cardType) ? `<div class="mainqa-card-row">${cardSource.map(mainQaHotelCardHtml).join("")}</div>`
        : state.cardType ? `<div class="mainqa-card-row">${cardSource.map(mainQaItemHtml).join("")}</div>` : "";
      const planButton = state.cardType === "city" || (state.cardType === "area" && !state.orderSupported) ? '<div class="mainqa-actions"><button type="button" data-mainqa-generate-plan>生成路线规划</button></div>' : "";
      // processHint 与 chat-qa-item.vue 同源：它才是后端 action 推进时的真实进度文案。
      // answer_complete 表示后端已完成，不代表前端打字队列已追平。
      // 可见文字仍在输出时，不提前对用户显示“回答完成”。
      const processHint = streaming && state.progressAction === "answer_complete"
        ? "正在整理回答..."
        : (state.processHint || (state.answerGenerationActive ? "答案正在生成中..." : "正在理解您的问题"));
      const stage = streaming && !state.forceAnswerFinished
        ? `<div class="mainqa-loading ${state.hasReceivedAnswerGeneration ? "mainqa-loading--generation" : "mainqa-loading--dispatch"}" role="status" data-mainqa-progress="${escapeHtml(state.progressAction || "initial")}"><span class="mainqa-loading-orbit"></span><div class="mainqa-loading-copy"><b>${escapeHtml(processHint)}</b><span>黄小西正在为您整理信息</span></div><span class="mainqa-loading-dots"><i></i><i></i><i></i></span></div>`
        : "";
      // 订购结果只展示业务卡片；工具链携带的思考文本和通用答案不再形成聊天气泡。
      const answerHtml = state.showMainAnswer && !hasOrderCards ? formatMainQaRouteAnswer(answer || (streaming ? "" : "已收到，请继续说明您的问题。"), state.candidates) : "";
      const shouldMountAnswerCards = !streaming && (state.cardType !== "link" && (state.cardType || cards.length));
      // 与 chat-qa-item 的 outer-down 一致：只要 afterAnswerSuggest 有数据就渲染，
      // 不依赖回答结束状态，也不受 stop 时 hideCandidateCards 的影响。
      const suggestionsHtml = state.suggestions.length ? `<section class="mainqa-trip-suggest"><div>${escapeHtml(state.cue || "您可以这样问")}</div>${state.suggestions.map((question) => { const value = typeof question === "string" ? question : (question?.question || question?.title || question?.text || "继续咨询"); return `<button type="button" data-mainqa-question="${escapeHtml(value)}">${escapeHtml(value)}</button>`; }).join("")}</section>` : "";
      const entityLinkUrl = mainQaSafeUrl(state.entityLink?.linkUrl);
      // 订购结果已经返回具体卡片时，卡片本身就是完整入口，不再追加
      // “更多…请点击查看”。仅链接结果没有任何卡片时保留兜底入口。
      const entityLinkHtml = state.entityLink && !hasOrderCards
        ? `<div class="mainqa-guide">更多 <b>${escapeHtml(state.entityLink.linkName)}</b> 请${entityLinkUrl ? `<a class="mainqa-markdown-link" href="${escapeHtml(entityLinkUrl)}" target="_blank" rel="noopener noreferrer">点击查看</a>` : "稍后查看"}</div>`
        : "";
      // TravelOrderTool-NotSupported 的提示还会进入最终正常答案，避免再以黄色 guide 重复展示。
      const answerBlocks = state.hideCandidateCards ? "" : `${routeHtml}${shouldMountAnswerCards ? `<div data-mainqa-answer-cards="${cardPayload}"></div>` : ""}${entityLinkHtml}`;
      const cardOnly = hasOrderCards || (shouldMountAnswerCards && !stage && !think && !answerHtml && !routeHtml && !suggestionsHtml);
      const hasVisibleStreamingText = streaming && Boolean(String(answer || "").trim());
      const className = cardOnly ? "mainqa-answer mainqa-card-answer" : `bubble${streaming ? " streaming" : ""} mainqa-answer${hasVisibleStreamingText ? " mainqa-answer--typing" : ""}`;
      if (!streaming) {
        console.info("[MainQA][final-state]", {
          actions: events.map((event) => event?.event || event?.action || "(unknown)"),
          progress: {
            action: state.progressAction,
            processHint: state.processHint,
            answerGenerationActive: state.answerGenerationActive,
            hasReceivedAnswerGeneration: state.hasReceivedAnswerGeneration,
            forceAnswerFinished: state.forceAnswerFinished,
            hideCandidateCards: state.hideCandidateCards
          },
          candidatesBeforeDisplayFilter: state.candidates,
          candidatesForHorizontalList: cards,
          cardType: state.cardType,
          cardData: cardSource,
          planningCandidates: state.planningCandidates,
          searchCandidates: state.searchCandidates,
          entityLink: state.entityLink
        });
      }
      return `<div class="${className}">${stage}<div class="mainqa-text">${think && !hasOrderCards ? `<details class="mainqa-think"><summary>深度思考</summary><div class="mainqa-think-content">${escapeHtml(think)}</div></details>` : ""}${answerHtml}</div>${answerBlocks}${suggestionsHtml}</div>`;
    }

    function formatClock(date = new Date()) {
      return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    }

    function formatConversationTime(date, now = new Date()) {
      if (!(date instanceof Date) || Number.isNaN(date.getTime())) return formatClock(now);
      const isToday = date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate();
      if (isToday) return formatClock(date);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day} ${formatClock(date)}`;
    }

    function formatDateTime(seconds) {
      if (!seconds) return "";
      const date = new Date(seconds * 1000);
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${month}-${day} ${formatClock(date)}`;
    }

    function resolveMessageTimeRaw(message = {}, conversation = {}) {
      return message.created_at ??
        message.createdAt ??
        message.created_time ??
        message.createdTime ??
        message.createTime ??
        message.created ??
        message.timestamp ??
        message.time ??
        message.updated_at ??
        message.updatedAt ??
        conversation.last_message_at ??
        conversation.lastMessageAt ??
        conversation.updated_at ??
        conversation.updatedAt ??
        conversation.created_at ??
        conversation.createdAt ??
        "";
    }

    function parseFlexibleDate(raw) {
      if (!raw) return null;
      if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : raw;
      const normalized = typeof raw === "string" && /^\d+$/.test(raw.trim())
        ? Number(raw.trim())
        : raw;
      if (typeof normalized === "number") {
        const date = new Date(normalized > 100000000000 ? normalized : normalized * 1000);
        return Number.isNaN(date.getTime()) ? null : date;
      }
      const direct = new Date(normalized);
      if (!Number.isNaN(direct.getTime())) return direct;
      if (typeof normalized === "string") {
        const fallback = new Date(normalized.replace(/-/g, "/"));
        if (!Number.isNaN(fallback.getTime())) return fallback;
      }
      return null;
    }

    function historyTimestamp(message = {}, conversation = {}) {
      return parseFlexibleDate(resolveMessageTimeRaw(message, conversation))?.getTime() || 0;
    }

    function formatMessageTime(message = {}, conversation = {}) {
      const date = parseFlexibleDate(resolveMessageTimeRaw(message, conversation));
      return date ? formatConversationTime(date) : formatClock();
    }

    function aiMessageHtml(innerHtml, time = formatClock()) {
      return `
        <div class="message ai">
          <div class="msg-avatar"><img src="${mascotUpperbody}" alt="黄小西"></div>
          <div class="msg-body">
            <div class="msg-meta"><span>黄小西</span><span>${time}</span></div>
            ${innerHtml}
          </div>
        </div>
      `;
    }

    function userMessageHtml(text, time = formatClock()) {
      const imageUrl = isImageUrl(text) ? String(text).trim() : "";
      const content = imageUrl
        ? `<img class="chat-image" src="${escapeHtml(imageUrl)}" alt="已发送图片">`
        : escapeHtml(text);
      return `
        <div class="message user">
          <div class="msg-body">
            <div class="msg-meta"><span>${time}</span><span>${escapeHtml(currentUser.name)}</span></div>
            <div class="bubble">${content}</div>
          </div>
          <div class="msg-avatar">${escapeHtml(currentUser.shortName)}</div>
        </div>
      `;
    }

    function orderCardInnerHtml(order, options = {}) {
      const footerText = options.footerText || "已同步给人工客服";
      return `
        <div class="order-card">
          <div class="order-tagbar">
            <span class="order-label">服务单</span>
            <span class="status-badge">${escapeHtml(order.status || "订单")}</span>
          </div>
          <div class="order-card-head">
            <strong>${escapeHtml(order.title || "文旅订单")}</strong>
          </div>
          <div class="order-card-meta">
            <div class="order-card-code"><i data-lucide="receipt-text"></i>${escapeHtml(order.id || "")}</div>
          </div>
          <div class="order-body">
            <div class="info-grid">
              <div class="info-row"><span>商户</span><strong>${escapeHtml(order.merchant || "平台自营")}</strong></div>
              <div class="info-row"><span>日期数量</span><strong>${escapeHtml(order.date || "-")} · ${escapeHtml(String(order.quantity || 1))}份</strong></div>
              <div class="info-row"><span>订单来源</span><strong>${escapeHtml(order.source || "微信小程序")}</strong></div>
              <div class="info-row"><span>订单金额</span><strong>${escapeHtml(order.amount || "¥0")}</strong></div>
            </div>
            <div class="order-info-foot">
              <span>${escapeHtml(footerText)}</span>
              <strong>${escapeHtml(order.amount || "¥0")}</strong>
            </div>
          </div>
        </div>
      `;
    }

    function userOrderMessageHtml(order, time = formatClock(), options = {}) {
      return `
        <div class="message user">
          <div class="msg-body">
            <div class="msg-meta"><span>${time}</span><span>${escapeHtml(currentUser.name)}</span></div>
            ${orderCardInnerHtml(order, options)}
          </div>
          <div class="msg-avatar">${escapeHtml(currentUser.shortName)}</div>
        </div>
      `;
    }

    function parseOrderTransferText(text = "") {
      const value = String(text || "").trim();
      if (!value.startsWith("【订单】")) return null;
      const match = value.match(/^【订单】(.+?)\s+单号:(.+?)\s+商家:(.+?)\s+日期:(.+?)\s+数量:(.+?)\s+金额:(.+?)\s+状态:(.+?)\s+来源:(.+)$/);
      if (!match) return null;
      return {
        title: match[1],
        id: match[2],
        merchant: match[3],
        date: match[4],
        quantity: match[5],
        amount: match[6],
        status: match[7],
        source: match[8]
      };
    }

    function systemMessageHtml(text) {
      return `<div class="system-note">${escapeHtml(text)}</div>`;
    }

    function updateTopUserInfo() {
      if (topUserAvatar) topUserAvatar.textContent = currentUser.shortName || "访";
      if (topUserName) topUserName.textContent = currentUser.name || "访客";
      if (topMemberName) topMemberName.textContent = currentUser.memberName || "贵客荟";
      if (topVipLevel) topVipLevel.textContent = currentUser.vipLevel || "会员";
    }

    function formatAgentDisplay(agent = {}) {
      const workNumber = agent.workNo || agent.agentNo || agent.userWorkNo || agent.userNo || agent.id;
      return workNumber ? `客服 ${workNumber}` : "人工客服";
    }

    function updateSessionControls() {
      document.body.classList.toggle("human-chat-active", Boolean(serviceState.humanActive));
      if (!persistentEndSession || !persistentOrderAction) return;
      // Human connection is authoritative. Some presale responses can retain a
      // stale queue flag briefly after the agent has already joined.
      const visible = Boolean(serviceState.humanActive);
      persistentOrderAction.classList.toggle("show", visible);
      persistentOrderAction.setAttribute("aria-hidden", String(!visible));
      persistentEndSession.classList.toggle("show", visible);
      persistentEndSession.setAttribute("aria-hidden", String(!visible));
    }

    function setEndSessionPending(pending) {
      document.querySelectorAll("[data-end-session]").forEach((button) => {
        button.disabled = pending;
        button.innerHTML = pending
          ? '<i data-lucide="loader-circle"></i>结束中'
          : '<i data-lucide="log-out"></i>结束会话';
      });
      iconRefresh();
    }

    function humanAgentBubbleHtml(innerHtml, time = formatClock(), agentOverride = serviceState.currentAgent, messageId = "") {
      const agent = agentOverride || { nickname: "人工客服" };
      const avatar = agent.avatar || mascotUpperbody;
      return `
        <div class="message ai human-agent" data-agent-message-id="${escapeHtml(String(messageId))}">
          <div class="msg-avatar"><img src="${escapeHtml(avatar)}" alt="${escapeHtml(formatAgentDisplay(agent))}"></div>
          <div class="msg-body">
            <div class="msg-meta"><span>${escapeHtml(formatAgentDisplay(agent))}</span><span>${time}</span></div>
            ${innerHtml}
          </div>
        </div>
      `;
    }

    function humanAgentMessageHtml(text, time = formatClock(), agentOverride = serviceState.currentAgent, messageId = "") {
      return humanAgentBubbleHtml(`<div class="bubble">${escapeHtml(decodeKefuEmoji(text))}</div>`, time, agentOverride, messageId);
    }

    function humanAgentImageMessageHtml(url, time = formatClock(), agentOverride = serviceState.currentAgent, messageId = "") {
      return humanAgentBubbleHtml(`<div class="bubble"><img class="chat-image" src="${escapeHtml(url)}" alt="客服发送的图片"></div>`, time, agentOverride, messageId);
    }

    function appendHumanAgentMessage(text, time = formatClock(), agentOverride = serviceState.currentAgent, messageId = "") {
      clearAgentReplyWatcher();
      const node = appendTimelineHtml(humanAgentMessageHtml(text, time, agentOverride, messageId),
        messageId ? "live:human:id:" + messageId : undefined);
      iconRefresh();
      return node;
    }

    function kefuHistoryMessageHtml(message = {}) {
      if (Number(message.type) === 99) return "";
      const time = message.createTime ? formatClock(new Date(message.createTime)) : formatClock();
      const fromVisitor = String(message.fromUserId) === String(currentUser.visitorId);
      if (Number(message.type) === 3) {
        return systemMessageHtml(message.content || "").replace('class="system-note"', 'class="system-note history-loaded"');
      }
      if (Number(message.type) === 2) {
        const html = fromVisitor
          ? userImageMessageHtml(message.content, time)
          : humanAgentImageMessageHtml(message.content, time, {
            id: message.fromUserId,
            username: message.fromUserUserName || message.fromUserUsername || message.fromUserAgentNo || message.fromUserWorkNo,
            nickname: message.fromUserNickName || "人工客服",
            avatar: message.fromUserAvatar || ""
          });
        return html.replace('class="message ', 'class="message history-loaded ');
      }
      if (fromVisitor) {
        const order = parseOrderTransferText(message.content);
        const html = order ? userOrderMessageHtml(order, time) : userMessageHtml(message.content || "", time);
        return html.replace('class="message ', 'class="message history-loaded ');
      }
      return humanAgentMessageHtml(message.content || "", time, {
        id: message.fromUserId,
        username: message.fromUserUserName || message.fromUserUsername || message.fromUserAgentNo || message.fromUserWorkNo,
        nickname: message.fromUserNickName || "人工客服",
        avatar: message.fromUserAvatar || ""
      }).replace('class="message ', 'class="message history-loaded ');
    }

    function appendKefuHistoryMessage(message = {}) {
      if (trackSeenKefuMessage(message.id)) return;
      const html = kefuHistoryMessageHtml(message).replaceAll(" history-loaded", "");
      if (!html) return;
      appendTimelineHtml(html);
    }

    function userImageMessageHtml(url, time = formatClock(), fallbackUrl = "") {
      return `
        <div class="message user">
          <div class="msg-body">
            <div class="msg-meta"><span>${time}</span><span>${escapeHtml(currentUser.name)}</span></div>
            <div class="bubble"><img class="chat-image" src="${escapeHtml(url)}" data-image-fallback-src="${escapeHtml(fallbackUrl)}" alt="已上传图片"></div>
          </div>
          <div class="msg-avatar">${escapeHtml(currentUser.shortName)}</div>
        </div>
      `;
    }

    function humanImageUploadId() {
      return `human-image-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    }

    function humanImageUploadMessageHtml(record = {}) {
      const state = record.state || "uploading";
      const statusText = state === "failed"
        ? "上传失败"
        : state === "success"
          ? (record.sentToAgent ? "已发送" : "已上传")
          : state === "restored"
            ? "图片已恢复"
          : "上传中";
      const detailText = state === "failed"
        ? (record.errorMessage || "点击重试继续发送")
        : state === "success"
          ? (record.sentToAgent ? "已发送到客服" : "图片已上传，正在提交智能问答")
        : state === "restored"
          ? (record.errorMessage || "正在恢复人工会话")
          : "正在上传图片";
      const iconName = state === "failed" ? "triangle-alert" : (state === "success" ? "check-circle-2" : (state === "restored" ? "image" : "loader-circle"));
      const previewUrl = record.previewUrl || record.remoteUrl || "";
      return `
        <div class="message user image-upload" data-upload-id="${escapeHtml(record.id)}" data-upload-state="${escapeHtml(state)}">
          <div class="msg-body">
            <div class="msg-meta"><span>${escapeHtml(record.time || formatClock())}</span><span>${escapeHtml(currentUser.name)}</span></div>
            <div class="bubble image-upload-card" data-upload-state="${escapeHtml(state)}">
              <div class="image-upload-media">
                <img class="chat-image image-upload-preview" src="${escapeHtml(previewUrl)}" alt="待发送图片">
                <div class="image-upload-state-layer">
                  <span class="image-upload-state-pill"><i data-lucide="${iconName}"></i><span data-image-upload-state-text>${escapeHtml(statusText)}</span></span>
                  <span class="image-upload-state-detail" data-image-upload-state-detail>${escapeHtml(detailText)}</span>
                </div>
              </div>
              <div class="image-upload-footer">
                <div class="image-upload-filename">${escapeHtml(record.fileName || "图片")}</div>
                <button class="image-upload-retry" type="button" data-image-upload-retry data-upload-id="${escapeHtml(record.id)}" ${!record.nonRetryable && (state === "failed" || state === "restored") ? "" : "hidden"}>
                  <i data-lucide="rotate-cw"></i><span>重试</span>
                </button>
              </div>
            </div>
          </div>
          <div class="msg-avatar">${escapeHtml(currentUser.shortName)}</div>
        </div>
      `;
    }

    function getHumanImageUploadRecord(uploadId) {
      if (!uploadId) return null;
      return serviceState.pendingImageUploads.get(uploadId) || null;
    }

    function updateHumanImageUploadRecord(uploadId, patch = {}) {
      const record = getHumanImageUploadRecord(uploadId);
      if (!record || !record.node) return null;
      Object.assign(record, patch);
      const node = record.node;
      node.dataset.uploadState = record.state || "uploading";
      const card = node.querySelector(".image-upload-card");
      const preview = node.querySelector(".image-upload-preview");
      const stateText = node.querySelector("[data-image-upload-state-text]");
      const stateDetail = node.querySelector("[data-image-upload-state-detail]");
      const retryButton = node.querySelector("[data-image-upload-retry]");
      if (card) card.dataset.uploadState = record.state || "uploading";
      if (preview && record.previewUrl && preview.src !== record.previewUrl && record.state !== "success") {
        preview.src = record.previewUrl;
      }
      if (stateText) {
        stateText.textContent = record.state === "failed"
          ? "上传失败"
          : record.state === "success"
            ? (record.sentToAgent ? "已发送" : "已上传")
            : record.state === "restored"
              ? "图片已恢复"
            : "上传中";
      }
      if (stateDetail) {
        stateDetail.textContent = record.state === "failed"
          ? (record.errorMessage || "点击重试继续发送")
          : record.state === "success"
            ? (record.sentToAgent ? "已发送到客服" : "图片已上传，正在提交智能问答")
            : record.state === "restored"
              ? (record.errorMessage || "正在恢复人工会话")
            : "正在上传图片";
      }
      if (retryButton) retryButton.hidden = Boolean(record.nonRetryable) || (record.state !== "failed" && record.state !== "restored");
      if (record.state === "success" && record.remoteUrl) {
        const remoteUrl = record.remoteUrl;
        if (preview) {
          preview.onload = () => {
            if (record.previewUrl?.startsWith("blob:")) {
              try { URL.revokeObjectURL(record.previewUrl); } catch (error) { /* noop */ }
              record.previewUrl = "";
            }
          };
          preview.onerror = () => {
            if (record.previewUrl && preview.src !== record.previewUrl) preview.src = record.previewUrl;
          };
          preview.src = remoteUrl;
        }
      }
      iconRefresh();
      return record;
    }

    function createHumanImageUploadRecord(file, uploadId = humanImageUploadId()) {
      const id = uploadId;
      const record = {
        id,
        file,
        fileName: file?.name || "图片",
        previewUrl: URL.createObjectURL(file),
        remoteUrl: "",
        unifiedKey: `human:local:${id}`,
        state: "uploading",
        errorMessage: "",
        time: formatClock(),
        node: null
      };
      appendTimelineHtml(humanImageUploadMessageHtml(record), record.unifiedKey);
      void nextTick(() => {
        record.node = chatList.querySelector(`[data-timeline-key="${CSS.escape(record.unifiedKey)}"]`);
      });
      serviceState.pendingImageUploads.set(id, record);
      registerUnifiedRealtimeMessage({
        source: "human",
        role: "user",
        type: "image",
        content: record.previewUrl,
        localPreviewUrl: record.previewUrl,
        conversationId: serviceState.conversationId,
        timestamp: Date.now(),
        key: record.unifiedKey
      });
      imageDebug("已创建本地预览消息", { uploadId: id, fileName: record.fileName, previewUrl: record.previewUrl, messageCount: chatList.children.length });
      iconRefresh();
      scrollChatBottom();
      return record;
    }

    function retryHumanImageUpload(uploadId) {
      const record = getHumanImageUploadRecord(uploadId);
      if (!record?.file) return Promise.resolve(false);
      if (record.state === "uploading") return Promise.resolve(false);
      return sendHumanImageFile(record.file, { uploadId });
    }

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function imagePreviewPointerPair() {
      return [...imagePreviewPointers.values()].slice(0, 2);
    }

    function pointerDistance(first, second) {
      return Math.hypot(second.x - first.x, second.y - first.y);
    }

    function pointerCenter(first, second) {
      return {
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
      };
    }

    function imagePreviewAvailableSize() {
      const styles = window.getComputedStyle(imagePreview);
      return {
        width: imagePreview.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight),
        height: imagePreview.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom),
      };
    }

    function constrainImagePreviewTransform(scale, translateX, translateY) {
      if (!imagePreviewImage || !imagePreview) {
        return { translateX: 0, translateY: 0 };
      }
      const available = imagePreviewAvailableSize();
      const maxX = Math.max(0, (imagePreviewImage.offsetWidth * scale - available.width) / 2);
      const maxY = Math.max(0, (imagePreviewImage.offsetHeight * scale - available.height) / 2);
      return {
        translateX: clamp(translateX, -maxX, maxX),
        translateY: clamp(translateY, -maxY, maxY),
      };
    }

    function applyImagePreviewTransform({ scale, translateX, translateY }, { animate = false } = {}) {
      if (!imagePreviewImage) return;
      const nextScale = clamp(scale, IMAGE_PREVIEW_MIN_SCALE, IMAGE_PREVIEW_MAX_SCALE);
      const constrained = constrainImagePreviewTransform(nextScale, translateX, translateY);
      imagePreviewGesture.scale = nextScale;
      imagePreviewGesture.translateX = nextScale === 1 ? 0 : constrained.translateX;
      imagePreviewGesture.translateY = nextScale === 1 ? 0 : constrained.translateY;
      imagePreviewImage.classList.toggle("animating", animate);
      imagePreviewImage.style.transform = `translate3d(${imagePreviewGesture.translateX}px, ${imagePreviewGesture.translateY}px, 0) scale(${imagePreviewGesture.scale})`;
      if (animate) {
        window.setTimeout(() => imagePreviewImage?.classList.remove("animating"), 220);
      }
    }

    function resetImagePreviewGesture({ animate = false } = {}) {
      imagePreviewPointers.clear();
      imagePreviewGesture.dragPointerId = null;
      imagePreviewGesture.startDistance = 0;
      imagePreviewGesture.moved = false;
      imagePreviewGesture.hadMultiplePointers = false;
      imagePreviewGesture.lastTapAt = 0;
      imagePreviewImage?.classList.remove("dragging");
      applyImagePreviewTransform({ scale: 1, translateX: 0, translateY: 0 }, { animate });
    }

    function toggleImagePreviewZoom(clientX, clientY) {
      if (imagePreviewGesture.scale > IMAGE_PREVIEW_MIN_SCALE) {
        resetImagePreviewGesture({ animate: true });
        return;
      }
      const previewRect = imagePreview.getBoundingClientRect();
      const centerX = previewRect.left + previewRect.width / 2;
      const centerY = previewRect.top + previewRect.height / 2;
      const targetScale = IMAGE_PREVIEW_DOUBLE_TAP_SCALE;
      applyImagePreviewTransform({
        scale: targetScale,
        translateX: -(clientX - centerX) * (targetScale - 1),
        translateY: -(clientY - centerY) * (targetScale - 1),
      }, { animate: true });
    }

    function startImagePreviewPinch() {
      const [first, second] = imagePreviewPointerPair();
      if (!first || !second) return;
      const center = pointerCenter(first, second);
      imagePreviewGesture.startDistance = Math.max(1, pointerDistance(first, second));
      imagePreviewGesture.startScale = imagePreviewGesture.scale;
      imagePreviewGesture.startTranslateX = imagePreviewGesture.translateX;
      imagePreviewGesture.startTranslateY = imagePreviewGesture.translateY;
      imagePreviewGesture.startCenterX = center.x;
      imagePreviewGesture.startCenterY = center.y;
      imagePreviewGesture.hadMultiplePointers = true;
    }

    function finishImagePreviewPointer(event) {
      const wasSinglePointer = imagePreviewPointers.size === 1;
      imagePreviewPointers.delete(event.pointerId);
      if (imagePreviewImage?.hasPointerCapture?.(event.pointerId)) {
        imagePreviewImage.releasePointerCapture(event.pointerId);
      }
      imagePreviewImage?.classList.remove("dragging");
      if (imagePreviewPointers.size >= 2) {
        startImagePreviewPinch();
        return;
      }
      if (imagePreviewPointers.size === 1) {
        const [remaining] = imagePreviewPointerPair();
        const [remainingId] = imagePreviewPointers.keys();
        imagePreviewGesture.dragPointerId = remainingId;
        imagePreviewGesture.dragStartX = remaining.x;
        imagePreviewGesture.dragStartY = remaining.y;
        imagePreviewGesture.startTranslateX = imagePreviewGesture.translateX;
        imagePreviewGesture.startTranslateY = imagePreviewGesture.translateY;
        return;
      }
      imagePreviewGesture.startDistance = 0;
      imagePreviewGesture.dragPointerId = null;
      if (!wasSinglePointer || imagePreviewGesture.hadMultiplePointers || imagePreviewGesture.moved) {
        imagePreviewGesture.hadMultiplePointers = false;
        return;
      }
      const now = Date.now();
      const isDoubleTap = now - imagePreviewGesture.lastTapAt < 300
        && Math.hypot(event.clientX - imagePreviewGesture.lastTapX, event.clientY - imagePreviewGesture.lastTapY) < 28;
      if (isDoubleTap) {
        toggleImagePreviewZoom(event.clientX, event.clientY);
        imagePreviewGesture.lastTapAt = 0;
      } else {
        imagePreviewGesture.lastTapAt = now;
        imagePreviewGesture.lastTapX = event.clientX;
        imagePreviewGesture.lastTapY = event.clientY;
      }
    }

    function openImagePreview(image) {
      if (!imagePreview || !imagePreviewImage || !image?.src) return;
      imagePreviewTrigger = image;
      resetImagePreviewGesture();
      imagePreviewImage.src = image.currentSrc || image.src;
      imagePreviewImage.alt = image.alt || "会话图片预览";
      imagePreview.classList.add("open");
      imagePreview.setAttribute("aria-hidden", "false");
      document.body.classList.add("image-preview-open");
      if (!imagePreviewHistoryActive) {
        window.history.pushState({ ...(window.history.state || {}), kefuImagePreview: true }, "");
        imagePreviewHistoryActive = true;
      }
      imagePreviewClose?.focus({ preventScroll: true });
    }

    function closeImagePreview({ fromPopState = false } = {}) {
      if (!imagePreview?.classList.contains("open")) return;
      imagePreview.classList.remove("open");
      imagePreview.setAttribute("aria-hidden", "true");
      document.body.classList.remove("image-preview-open");
      resetImagePreviewGesture();
      imagePreviewImage.removeAttribute("src");
      if (imagePreviewHistoryActive && !fromPopState) {
        imagePreviewHistoryActive = false;
        window.history.back();
      } else {
        imagePreviewHistoryActive = false;
      }
      imagePreviewTrigger?.focus?.({ preventScroll: true });
      imagePreviewTrigger = null;
    }

    function appendTimelineHtml(html, key, turnKey) {
      return chatTimelineRef.value?.append(html, key, turnKey);
    }

    function prependTimelineHtml(html, key) {
      return chatTimelineRef.value?.prepend(html, key);
    }

    function appendUser(text, turnKey) {
      return appendTimelineHtml(userMessageHtml(text), undefined, turnKey);
    }

    function appendAi(html, turnKey) {
      const node = appendTimelineHtml(aiMessageHtml(html), undefined, turnKey);
      iconRefresh();
      return node;
    }

    function appendSystem(text) {
      return appendTimelineHtml(systemMessageHtml(text));
    }

    function completeQaTurn(turnKey, delay = 0) {
      if (!turnKey) return;
      const complete = () => chatTimelineRef.value?.completeTurn(turnKey);
      if (delay > 0) window.setTimeout(complete, delay);
      else complete();
    }

    let streamingAutoFollowEnabled = true;

    function appendStreamingAi(turnKey) {
      // 新问答对固定从聊天视口顶部开始；流式更新不再把它拉回视觉底部。
      streamingAutoFollowEnabled = !turnKey;
      const id = `stream-${Date.now()}`;
      appendTimelineHtml(aiMessageHtml(`<div class="mainqa-stream-host" id="${id}"></div>`), id, turnKey);
      const TYPEWRITER_INTERVAL_MS = 32;
      // 基础速度约 94 字/秒；后端完成后最多提高到约 1.5 倍，
      // 不再用固定时限强行清空长答案。
      const TYPEWRITER_CHARS_PER_TICK = 3;
      const TYPEWRITER_FINAL_CHARS_PER_TICK = 4;
      let currentText = "";
      let targetText = "";
      let targetCharacters = [];
      let displayedCharacterCount = 0;
      let currentEvents = [];
      let targetEvents = [];
      let completedRenderSignature = "";
      let typewriterFrame = 0;
      let lastTypewriterFrameAt = 0;
      let typewriterElapsed = 0;
      let typewriterPauseUntil = 0;
      let finalRequested = false;
      let finalPromise = null;
      let resolveFinal = null;
      let removed = false;
      const render = (streaming) => {
        const currentHost = document.getElementById(id);
        const shouldFollowLatest = streamingAutoFollowEnabled && isChatAtBottom();
        if (currentHost) {
          unmountMainQaRouteMaps(currentHost);
          unmountMainQaAnswerCards(currentHost);
        }
        chatTimelineRef.value?.update(
          id,
          aiMessageHtml(`<div class="mainqa-stream-host" id="${id}">${renderMainQaAnswer(currentText, currentEvents, streaming)}</div>`)
        );
        void nextTick(() => {
          const nextHost = document.getElementById(id);
          mountMainQaRouteMaps(nextHost);
          mountMainQaAnswerCards(nextHost);
          if (!streaming) void syncMainQaItineraryCollectStatus(nextHost);
          iconRefresh();
          if (shouldFollowLatest) scrollChatBottom();
        });
      };
      const replaceTargetText = (text) => {
        const nextText = String(text || "");
        // 正常 SSE 的 fullText 只会增长；若网关返回修订后的最终答案，
        // 从头重新排队，避免把两个版本拼接在一起。
        if (currentText && !nextText.startsWith(currentText)) {
          currentText = "";
          displayedCharacterCount = 0;
        }
        targetText = nextText;
        targetCharacters = Array.from(targetText);
        displayedCharacterCount = Array.from(currentText).length;
      };
      const ensureFinalPromise = () => {
        if (finalPromise) return finalPromise;
        finalPromise = new Promise((resolve) => { resolveFinal = resolve; });
        return finalPromise;
      };
      const completeRender = () => {
        if (removed) {
          resolveFinal?.(currentText);
          resolveFinal = null;
          return;
        }
        currentEvents = targetEvents;
        const signature = `${currentText}\u0000${JSON.stringify(currentEvents)}`;
        if (signature !== completedRenderSignature) {
          completedRenderSignature = signature;
          render(false);
        }
        resolveFinal?.(currentText);
        resolveFinal = null;
      };
      const typewriterStep = (frameTime) => {
        typewriterFrame = 0;
        if (removed) return;
        if (frameTime < typewriterPauseUntil) {
          typewriterFrame = window.requestAnimationFrame(typewriterStep);
          return;
        }
        const elapsed = lastTypewriterFrameAt
          ? Math.min(TYPEWRITER_INTERVAL_MS, frameTime - lastTypewriterFrameAt)
          : TYPEWRITER_INTERVAL_MS;
        lastTypewriterFrameAt = frameTime;
        typewriterElapsed += Math.max(0, elapsed);
        if (displayedCharacterCount < targetCharacters.length) {
          if (typewriterElapsed < TYPEWRITER_INTERVAL_MS) {
            typewriterFrame = window.requestAnimationFrame(typewriterStep);
            return;
          }
          typewriterElapsed %= TYPEWRITER_INTERVAL_MS;
          const maxCharsThisTick = finalRequested ? TYPEWRITER_FINAL_CHARS_PER_TICK : TYPEWRITER_CHARS_PER_TICK;
          const candidateEnd = Math.min(targetCharacters.length, displayedCharacterCount + maxCharsThisTick);
          const candidateChars = targetCharacters.slice(displayedCharacterCount, candidateEnd);
          // 一次最多输出到第一个标点，让停顿真正发生在语义边界。
          const punctuationIndex = candidateChars.findIndex((char) => /[\n，、；：。！？,;:!?]/.test(char));
          const charsThisTick = punctuationIndex >= 0 ? punctuationIndex + 1 : candidateChars.length;
          displayedCharacterCount = Math.min(targetCharacters.length, displayedCharacterCount + charsThisTick);
          currentText = targetCharacters.slice(0, displayedCharacterCount).join("");
          const lastChar = targetCharacters[displayedCharacterCount - 1] || "";
          const previousChar = targetCharacters[displayedCharacterCount - 2] || "";
          if (lastChar === "\n") {
            typewriterPauseUntil = frameTime + (previousChar === "\n" ? 240 : 110);
          } else if (/[。！？.!?]/.test(lastChar)) {
            typewriterPauseUntil = frameTime + 140;
          } else if (/[，、；：,;:]/.test(lastChar)) {
            typewriterPauseUntil = frameTime + 70;
          }
          if (displayedCharacterCount >= targetCharacters.length && finalRequested) {
            completeRender();
            return;
          }
          render(true);
          if (displayedCharacterCount < targetCharacters.length) {
            typewriterFrame = window.requestAnimationFrame(typewriterStep);
          }
          return;
        }
        if (finalRequested) completeRender();
      };
      const scheduleTypewriter = () => {
        if (removed || typewriterFrame) return;
        if (displayedCharacterCount >= targetCharacters.length) {
          if (finalRequested) completeRender();
          return;
        }
        lastTypewriterFrameAt = 0;
        typewriterElapsed = 0;
        typewriterFrame = window.requestAnimationFrame(typewriterStep);
      };
      // 请求刚发出、SSE 还没有首包时也必须先把 AI 气泡画出来；
      // 后续 setEvents / setText 只是在同一个气泡内更新阶段和答案。
      render(true);
      return {
        setText(text) {
          replaceTargetText(text);
          completedRenderSignature = "";
          scheduleTypewriter();
        },
        setEvents(events) {
          targetEvents = Array.isArray(events) ? events : [];
          // processHint 必须跟随 action 实时刷新。流式阶段本来就不会挂载
          // 地图和结构化卡片，因此可以安全使用最新 events 重画进度文案。
          // answer/finish 属于终态数据，等可见打字队列追平后再渲染；
          // answer_complete 仍保留，用于将 processHint 切换为收尾中。
          currentEvents = targetEvents.filter((event) => !["answer", "finish", "Final Answer"].includes(event?.event || event?.action));
          completedRenderSignature = "";
          if (!finalRequested) render(true);
        },
        finish(text, events) {
          replaceTargetText(text || targetText || currentText);
          if (events) targetEvents = events;
          finalRequested = true;
          const completion = ensureFinalPromise();
          scheduleTypewriter();
          return completion;
        },
        text() {
          return currentText;
        },
        stop() {
          replaceTargetText(currentText || "已停止生成");
          targetEvents = currentEvents;
          finalRequested = true;
          const completion = ensureFinalPromise();
          scheduleTypewriter();
          return completion;
        },
        remove() {
          removed = true;
          window.cancelAnimationFrame(typewriterFrame);
          typewriterFrame = 0;
          resolveFinal?.(currentText);
          resolveFinal = null;
          chatTimelineRef.value?.remove(id);
        }
      };
    }

    async function streamDifyChat(payload, handlers = {}) {
      const queryType = Number(payload.queryType);
      if (queryType !== 1 && queryType !== 2) {
        throw new Error("智能问答请求缺少有效的 queryType");
      }
      const messageUser = resolveAiUser();
      const response = await fetch(`${difyConfig.baseUrl}/chat-messages`, {
        method: "POST",
        headers: buildAiHeaders({ "Content-Type": "application/json" }),
        signal: handlers.signal,
        body: JSON.stringify({
          inputs: {
            ...buildAiInputs(payload.tool || {}),
            queryType
          },
          query: payload.text,
          response_mode: "streaming",
          conversation_id: chatState.conversationId,
          user: messageUser,
          userId: messageUser,
          files: []
        })
      });

      if (!response.ok) throw new Error(`chat-messages ${response.status}`);
      if (!response.body) {
        const data = await response.json();
        const answer = data.answer || data.data?.outputs?.answer || "";
        if (data.conversation_id) chatState.conversationId = data.conversation_id;
        return { streamed: true, answer };
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";
      let answer = "";
      let finalAnswer = "";
      let retrieverResources = [];
      const answerEvents = [];

      const consumeEvent = (event) => {
        if (event.conversation_id) chatState.conversationId = event.conversation_id;
        if ((event.event === "message" || event.event === "agent_message") && typeof event.answer === "string") {
          answer += event.answer;
          handlers.onDelta?.(event.answer, answer, event);
        }
        if (event.event === "workflow_finished" && event.data?.outputs?.answer) finalAnswer = event.data.outputs.answer;
        if (event.event === "message_end" && event.metadata?.retriever_resources) retrieverResources = event.metadata.retriever_resources;
        // 实时协议可能直接下发 action，也可能把完整 action_answer 数组包在事件里。
        const nestedActionEvents = normalizeMainQaActionEvents({
          plat_chat_id: event.plat_chat_id || event.platChatId || event.data?.plat_chat_id || event.data?.platChatId,
          action_answer: event.action_answer,
          actionAnswer: event.actionAnswer,
          data: {
            action_answer: event.data?.action_answer,
            actionAnswer: event.data?.actionAnswer,
            outputs: event.data?.outputs
          }
        });
        // mainQA 原实时协议使用 action，Dify 使用 event；两个字段都必须作为直接 action 处理。
        const actionName = event.action || event.event;
        const directActionEvent = actionName && !["message", "agent_message", "workflow_finished", "message_end", "ping_pong"].includes(actionName)
          && (Object.prototype.hasOwnProperty.call(event, "answer")
            || Object.prototype.hasOwnProperty.call(event, "data")
            || Object.prototype.hasOwnProperty.call(event, "detail")
            || Object.prototype.hasOwnProperty.call(event, "payload"))
          ? [event] : [];
        const nextEvents = nestedActionEvents.concat(directActionEvent);
        if (nextEvents.length) {
          nextEvents.forEach((actionEvent) => logMainQaAction(actionEvent, "sse"));
          answerEvents.push(...nextEvents);
          handlers.onEvent?.(nextEvents[nextEvents.length - 1], answerEvents);
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split(/\n\n/);
        buffer = chunks.pop() || "";

        for (const chunk of chunks) {
          const lines = chunk.split(/\n/).filter((line) => line.startsWith("data:"));
          if (!lines.length) continue;
          const raw = lines.map((line) => line.replace(/^data:\s?/, "")).join("\n").trim();
          if (!raw || raw === "[DONE]") continue;

          let event;
          try {
            event = JSON.parse(raw);
          } catch (error) {
            console.warn("Skip invalid SSE chunk", raw, error);
            continue;
          }

          consumeEvent(event);
        }
      }

      if (buffer.trim().startsWith("data:")) {
        const raw = buffer.replace(/^data:\s?/, "").trim();
        try {
          const event = JSON.parse(raw);
          consumeEvent(event);
        } catch (error) {
          console.warn("Skip trailing SSE chunk", raw, error);
        }
      }

      const normalizedAnswer = answer || finalAnswer;
      handlers.onDone?.(normalizedAnswer, { retrieverResources, events: answerEvents });
      return { streamed: true, answer: normalizedAnswer, retrieverResources, events: answerEvents };
    }

    function appendTyping(turnKey) {
      const id = `typing-${Date.now()}`;
      appendTimelineHtml(aiMessageHtml(`<div class="bubble typing-bubble" id="${id}"><span></span><span></span><span></span></div>`), id, turnKey);
      if (!turnKey) scrollChatBottom();
      return id;
    }

    function removeTyping(id) {
      chatTimelineRef.value?.remove(id);
    }

    function keepScreenScroll(screen, top) {
      if (!screen) return;
      screen.scrollTop = top;
      window.requestAnimationFrame(() => {
        screen.scrollTop = top;
      });
    }

    let followBottom = true;
    function isChatAtBottom(threshold = 24) {
      return chatScrollViewport.scrollHeight - chatScrollViewport.clientHeight - chatScrollViewport.scrollTop <= threshold;
    }

    function setChatScrollTop(top, options = {}) {
      followBottom = false;
      const target = Math.max(0, top);
      if (options.smooth && chatScrollViewport.scrollTo) {
        chatScrollViewport.scrollTo({ top: target, behavior: "smooth" });
      } else {
        chatScrollViewport.scrollTop = target;
      }
    }

    function alignChatBottom() {
      if (!isChatAtBottom(1)) chatScrollViewport.scrollTop = chatScrollViewport.scrollHeight;
    }

    function scrollChatBottom() {
      followBottom = true;
      void nextTick(() => { if (followBottom) alignChatBottom(); });
    }

    // 翻页或后台补入历史时，保持第一条可见消息在屏幕上的相对位置。
    function captureChatPosition() {
      if (followBottom && isChatAtBottom()) return alignChatBottom;
      const top = chatScrollViewport.getBoundingClientRect().top;
      const anchor = [...chatList.children].find(node => node.getBoundingClientRect().bottom > top);
      const offset = anchor?.getBoundingClientRect().top;
      const previous = chatScrollViewport.scrollTop;
      return () => {
        if (anchor?.isConnected) {
          chatScrollViewport.scrollTop += anchor.getBoundingClientRect().top - offset;
        } else {
          chatScrollViewport.scrollTop = previous;
        }
      };
    }

    function installChatViewport() {
      const board = chatScrollViewport.closest(".board");
      const viewport = window.visualViewport;
      let restingHeight = viewport?.height || window.innerHeight;
      let lastLayout = "";
      const syncKeyboard = () => {
        const height = viewport?.height || window.innerHeight;
        const focused = document.activeElement === chatInput;
        if (!focused && height >= window.innerHeight - 60) restingHeight = height;
        const open = focused && Math.abs((viewport?.scale || 1) - 1) < 0.05 &&
          Math.max(restingHeight, window.innerHeight) - height > 80;
        const layout = [window.innerWidth, window.innerHeight, open, open ? height : 0, open ? viewport?.offsetTop : 0].join(":");
        if (lastLayout === layout) return;
        lastLayout = layout;
        board.classList.toggle("keyboard-open", open);
        if (open) {
          board.style.setProperty("--keyboard-height", height + "px");
          board.style.setProperty("--keyboard-top", (viewport?.offsetTop || 0) + "px");
        }
        updateQaTurnViewportHeight();
        if (followBottom) alignChatBottom();
      };
      const trackScroll = () => {
        followBottom = isChatAtBottom() && !(chatState.aiStreaming && !streamingAutoFollowEnabled);
      };
      const realign = () => { if (followBottom) alignChatBottom(); };
      const observer = typeof ResizeObserver === "function" ? new ResizeObserver(realign) : null;
      observer?.observe(chatList);
      observer?.observe(chatScrollViewport);
      chatList.addEventListener("load", realign, true);
      chatScrollViewport.addEventListener("scroll", trackScroll, { passive: true });
      const events = [[viewport, "resize"], [viewport, "scroll"], [window, "resize"],
        [window, "pageshow"], [chatInput, "focus"], [chatInput, "blur"]];
      events.forEach(([target, type]) => target?.addEventListener(type, syncKeyboard));
      disposeChatViewport = () => {
        observer?.disconnect();
        chatList.removeEventListener("load", realign, true);
        chatScrollViewport.removeEventListener("scroll", trackScroll);
        events.forEach(([target, type]) => target?.removeEventListener(type, syncKeyboard));
      };
    }

    function activateChatReadingMode() {
      entryScreen?.classList.add("chat-expanded");
      topMenuToggle?.setAttribute("aria-expanded", "false");
      if (topMenuToggleText) topMenuToggleText.textContent = "展开顶部";
    }

    function expandTopMenu() {
      entryScreen?.classList.remove("chat-expanded");
      topMenuToggle?.setAttribute("aria-expanded", "true");
      if (topMenuToggleText) topMenuToggleText.textContent = "收起顶部";
    }

    function toggleTopMenu() {
      if (entryScreen?.classList.contains("chat-expanded")) expandTopMenu();
      else activateChatReadingMode();
    }

    const TOP_MENU_COLLAPSE_MS = 340;
    let questionPresentationPending = false;
    function collapseTopMenuBeforeQuestion() {
      if (entryScreen?.classList.contains("chat-expanded")) {
        updateQaTurnViewportHeight();
        return Promise.resolve();
      }
      activateChatReadingMode();
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
        updateQaTurnViewportHeight();
        return Promise.resolve();
      }
      const hero = entryScreen?.querySelector(".hero");
      return new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          hero?.removeEventListener("transitionend", onTransitionEnd);
          updateQaTurnViewportHeight();
          resolve();
        };
        const onTransitionEnd = (event) => {
          if (event.target === hero && event.propertyName === "min-height") finish();
        };
        hero?.addEventListener("transitionend", onTransitionEnd);
        window.setTimeout(finish, TOP_MENU_COLLAPSE_MS + 60);
      });
    }

    let qaTurnSequence = 0;
    function updateQaTurnViewportHeight() {
      if (!chatList || !chatScrollViewport) return;
      const style = window.getComputedStyle(chatScrollViewport);
      const verticalPadding = (Number.parseFloat(style.paddingTop) || 0) + (Number.parseFloat(style.paddingBottom) || 0);
      const height = Math.max(1, chatScrollViewport.clientHeight - verticalPadding);
      chatList.style.setProperty("--qa-turn-viewport-height", `${height}px`);
    }

    function createQaTurn() {
      qaTurnSequence += 1;
      return `qa-turn-${Date.now()}-${qaTurnSequence}`;
    }

    function focusQaTurnStart(turnKey, options = {}) {
      if (!turnKey) return;
      const turn = chatList.querySelector(`[data-qa-turn="${CSS.escape(turnKey)}"]`);
      if (!turn) return;
      // 使用布局坐标，避免把入场动画的 translateY 算进滚动距离。
      setChatScrollTop(turn.offsetTop, options);
    }

    function presentQaTurn(turnKey) {
      streamingAutoFollowEnabled = false;
      void nextTick(() => {
        updateQaTurnViewportHeight();
        focusQaTurnStart(turnKey, { smooth: true });
      });
    }

    function focusChatMessage(messageNode) {
      if (!messageNode) return;
      if (typeof messageNode === "string") {
        void nextTick(() => focusChatMessage(chatList.querySelector(`[data-timeline-key="${CSS.escape(messageNode)}"]`)));
        return;
      }
      window.requestAnimationFrame(() => {
        const chatRect = chatScrollViewport.getBoundingClientRect();
        const messageRect = messageNode.getBoundingClientRect();
        const currentTop = chatScrollViewport.scrollTop;
        const offsetTop = messageRect.top - chatRect.top;
        const offsetBottom = messageRect.bottom - chatRect.bottom;

        if (offsetTop < 12) {
          setChatScrollTop(currentTop + offsetTop - 12);
          return;
        }

        if (offsetBottom > -12) {
          setChatScrollTop(currentTop + offsetBottom + 12);
        }
      });
    }

    function closeEmojiPanel() {
      emojiPanel?.classList.remove("show");
    }

    function toggleEmojiPanel() {
      uploadModal.classList.remove("show");
      uploadModal.setAttribute("aria-hidden", "true");
      emojiPanel?.classList.toggle("show");
    }

    function insertEmoji(emoji) {
      const start = chatInput.selectionStart ?? chatInput.value.length;
      const end = chatInput.selectionEnd ?? chatInput.value.length;
      chatInput.value = `${chatInput.value.slice(0, start)}${emoji}${chatInput.value.slice(end)}`;
      const nextIndex = start + emoji.length;
      chatInput.focus();
      chatInput.setSelectionRange(nextIndex, nextIndex);
    }

    function openUploadModal() {
      closeEmojiPanel();
      helpModal.classList.remove("show");
      helpModal.setAttribute("aria-hidden", "true");
      orderModal.classList.remove("show");
      orderModal.setAttribute("aria-hidden", "true");
      uploadModal.classList.add("show");
      uploadModal.setAttribute("aria-hidden", "false");
    }

    function closeUploadModal() {
      uploadModal.classList.remove("show");
      uploadModal.setAttribute("aria-hidden", "true");
    }

    function openNativeFilePicker(input) {
      if (!input) return;
      input.value = "";
      try {
        if (typeof input.showPicker === "function") {
          input.showPicker();
          return;
        }
      } catch (error) {
        console.warn("showPicker failed", error);
      }
      input.click();
    }

    function resetAttachmentInputs() {
      if (photoInput) photoInput.value = "";
      if (fileInput) fileInput.value = "";
    }

    function uploadImageName(name = "chat-image") {
      const baseName = String(name || "chat-image").replace(/\.[^.]+$/, "").trim() || "chat-image";
      return `${baseName}.jpg`;
    }

    function isImageFile(file) {
      if (!file) return false;
      // Android 相机/部分相册选择器会返回空 MIME type，不能仅依赖 file.type。
      if (String(file.type || "").toLowerCase().startsWith("image/")) return true;
      return /\.(?:avif|bmp|gif|heic|heif|jpe?g|png|webp)$/i.test(String(file.name || ""));
    }

    function isImageUrl(value) {
      try {
        const url = new URL(String(value || "").trim());
        return /^https?:$/.test(url.protocol)
          && /\.(?:avif|bmp|gif|heic|heif|jpe?g|png|webp)$/i.test(url.pathname);
      } catch (error) {
        return false;
      }
    }

    function loadImageFromFile(file) {
      return new Promise((resolve, reject) => {
        const objectUrl = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
          URL.revokeObjectURL(objectUrl);
          resolve(image);
        };
        image.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("图片读取失败"));
        };
        image.src = objectUrl;
      });
    }

    async function optimizeUploadImage(file) {
      if (!file?.type?.startsWith("image/") || file.type === "image/gif") return file;
      const image = await loadImageFromFile(file);
      const width = image.naturalWidth || image.width || 0;
      const height = image.naturalHeight || image.height || 0;
      const maxEdge = Math.max(width, height);
      if (!maxEdge) return file;
      if (maxEdge <= 800 && file.size <= 1.2 * 1024 * 1024) return file;

      const scale = Math.min(1, 800 / maxEdge);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      const context = canvas.getContext("2d");
      if (!context) return file;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((result) => {
          if (result) {
            resolve(result);
            return;
          }
          reject(new Error("图片压缩失败"));
        }, "image/jpeg", 0.7);
      });

      if (!(blob instanceof Blob)) return file;
      if (blob.size >= file.size && maxEdge <= 800) return file;
      return new File([blob], uploadImageName(file.name), {
        type: "image/jpeg",
        lastModified: Date.now()
      });
    }

    function queuePendingHumanUpload(file, uploadId = "") {
      serviceState.pendingHumanUploads.push({ file, uploadId });
      appendSystem(`已为您保存图片“${file.name}”，客服接入后会自动同步。`);
      scrollChatBottom();
    }

    function isImageTooLargeError(error) {
      return Number(error?.code) === 413 || /(?:HTTP\s*413|图片体积过大)/i.test(String(error?.message || ""));
    }

    function resetHumanUploadState() {
      serviceState.pendingHumanUploads = [];
      for (const record of serviceState.pendingImageUploads.values()) {
        if (record?.previewUrl?.startsWith("blob:")) {
          try { URL.revokeObjectURL(record.previewUrl); } catch (error) { /* noop */ }
        }
      }
      serviceState.pendingImageUploads = new Map();
    }

    async function sendHumanImageFile(file, options = {}) {
      if (!serviceState.humanActive || !serviceState.currentAgent?.id) {
        throw new Error("当前未接入人工客服");
      }

      const uploadId = options.uploadId || humanImageUploadId();
      const conversationSnapshot = serviceState.conversationId;
      const agentIdSnapshot = serviceState.currentAgent.id;
      let record = getHumanImageUploadRecord(uploadId);
      if (!record) {
        record = createHumanImageUploadRecord(file, uploadId);
      } else {
        record.file = file;
        record.fileName = file?.name || record.fileName || "图片";
        record.errorMessage = "";
        updateHumanImageUploadRecord(uploadId, { state: "uploading", nonRetryable: false });
      }

      try {
        imageDebug("等待Socket连接", { uploadId, readyState: kefuSocket?.socket?.readyState });
        await ensureKefuSocketReady();
        imageDebug("Socket已就绪，开始上传", { uploadId });
        const image = await api.uploadChatImage(file);
        const imageUrl = image?.url || image?.data?.url || "";
        if (!imageUrl) throw new Error("图片上传成功但未返回可用地址");
        imageDebug("获得远程图片地址", { uploadId, imageUrl });
        if (!serviceState.humanActive || !serviceState.currentAgent?.id || serviceState.conversationId !== conversationSnapshot || serviceState.currentAgent.id !== agentIdSnapshot) {
          throw new Error("会话状态已变化，请重新发送");
        }
        const optimisticKey = `${currentUser.visitorId}|2|${imageUrl}`;
        serviceState.optimisticMessageKeys.add(optimisticKey);
        await ensureKefuSocketReady();
        await api.sendHumanMessage({
          version: 1,
          command: 3000,
          content: imageUrl,
          type: 2,
          toUserId: serviceState.currentAgent.id
        });
        imageDebug("图片消息已发送到Socket", { uploadId, imageUrl });
        record.remoteUrl = imageUrl;
        record.state = "success";
        record.sentToAgent = true;
        record.errorMessage = "";
        updateHumanImageUploadRecord(uploadId, {
          state: "success",
          remoteUrl: imageUrl,
          sentToAgent: true,
          errorMessage: ""
        });
        // 使用同一个 key 原位更新本地预览消息，避免异步历史重绘时把刚发送的图片丢掉。
        mergeUnifiedHistoryMessages([{
          source: "human",
          role: "user",
          type: "image",
          content: imageUrl,
          localPreviewUrl: record.previewUrl,
          conversationId: serviceState.conversationId,
          timestamp: Date.now(),
          key: record.unifiedKey
        }]);
        imageDebug("上传成功，已更新消息", { uploadId, imageUrl });
        serviceState.pendingImageUploads.delete(uploadId);
        startAgentReplyWatcher();
        scrollChatBottom();
        return imageUrl;
      } catch (error) {
        record.state = "failed";
        record.errorMessage = error?.message || "图片发送失败，请稍后重试";
        updateHumanImageUploadRecord(uploadId, {
          state: "failed",
          errorMessage: record.errorMessage,
          nonRetryable: isImageTooLargeError(error)
        });
        imageDebug("上传失败", { uploadId, error: record.errorMessage });
        throw error;
      }
    }

    async function flushPendingHumanUploads() {
      if (!serviceState.humanActive || !serviceState.currentAgent?.id || !serviceState.pendingHumanUploads.length) return;
      const pendingUploads = [...serviceState.pendingHumanUploads];
      serviceState.pendingHumanUploads = [];
      for (const pending of pendingUploads) {
        const file = pending?.file || pending;
        try {
          await sendHumanImageFile(file, { uploadId: pending?.uploadId || undefined });
        } catch (error) {
          console.warn("flush pending human image failed", error);
          appendSystem(`图片“${file.name}”同步失败，请重新发送。`);
        }
      }
    }

    async function sendAiAttachmentFile(file, source) {
      const uploadId = humanImageUploadId();
      const record = createHumanImageUploadRecord(file, uploadId);
      try {
        const uploadResult = await api.uploadChatImage(file);
        const imageUrl = uploadResult?.url || uploadResult?.data?.url || "";
        if (!imageUrl) throw new Error("图片上传成功但未返回可用地址");
        updateHumanImageUploadRecord(uploadId, {
          state: "success",
          remoteUrl: imageUrl,
          errorMessage: ""
        });
        mergeUnifiedHistoryMessages([{
          source: "ai",
          role: "user",
          type: "image",
          content: imageUrl,
          localPreviewUrl: record.previewUrl,
          conversationId: chatState.conversationId,
          timestamp: Date.now(),
          key: record.unifiedKey
        }]);
        serviceState.pendingImageUploads.delete(uploadId);
        await submitQuestion(imageUrl, source === "photo" ? "camera" : "album", {
          queryType: 2,
          attachmentUrl: imageUrl,
          skipUserMessage: true
        });
      } catch (error) {
        console.warn("send AI attachment failed", error);
        updateHumanImageUploadRecord(uploadId, {
          state: "failed",
          errorMessage: error.message || "图片上传失败，请重新选择图片",
          nonRetryable: true
        });
        showToast(error.message || "图片上传失败，请稍后重试");
      }
    }

    async function handleAttachmentSelected(file, type) {
      resetAttachmentInputs();
      if (!file) return;
      closeUploadModal();
      closeEmojiPanel();
      imageDebug("已选择文件", {
        source: type,
        name: file.name || "",
        type: file.type || "(empty)",
        size: file.size || 0,
        humanActive: serviceState.humanActive
      });
      if (!isImageFile(file)) {
        showToast("人工客服仅支持图片上传");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        if (serviceState.humanActive && !messageBoardModal.classList.contains("show")) {
          const uploadId = humanImageUploadId();
          createHumanImageUploadRecord(file, uploadId);
          updateHumanImageUploadRecord(uploadId, {
            state: "failed",
            nonRetryable: true,
            errorMessage: "图片体积过大，单张不能超过 10MB"
          });
        }
        showToast("图片不能超过 10MB");
        return;
      }
      // 先插入本地预览。安卓端在等待 Socket 或读取相册图片时可能较慢；此前
      // 预览创建得太晚，任一步失败都会让这条聊天记录完全消失。
      const uploadId = serviceState.humanActive && !messageBoardModal.classList.contains("show")
        ? humanImageUploadId()
        : "";
      if (uploadId) {
        createHumanImageUploadRecord(file, uploadId);
      }

      let uploadFile = file;
      try {
        uploadFile = await optimizeUploadImage(file);
        imageDebug("图片压缩完成", { uploadId, originalSize: file.size || 0, uploadSize: uploadFile?.size || 0, uploadType: uploadFile?.type || "" });
      } catch (error) {
        console.warn("optimize upload image failed", error);
        imageDebug("图片压缩失败，改用原文件", { uploadId, error: error?.message || String(error) });
      }
      if (uploadId) {
        const record = getHumanImageUploadRecord(uploadId);
        if (record) record.file = uploadFile;
      }
      if (messageBoardModal.classList.contains("show")) {
        boardImageFile = uploadFile;
        boardImageHint.textContent = `已选择：${file.name}`;
        return;
      }
      if (serviceState.humanActive) {
        try {
          await sendHumanImageFile(uploadFile, { uploadId });
        } catch (error) {
          console.warn("send human image failed", error);
          showToast(error.message || "图片发送失败，请稍后重试");
        }
        return;
      }
      if (serviceState.queued) {
        queuePendingHumanUpload(uploadFile);
        return;
      }
      await sendAiAttachmentFile(uploadFile, type);
    }

    function productCard() {
      return `
        <div class="product-list">
          <article class="product-row" data-product-id="P20260709001">
            <img alt="景区门票产品" src="https://img3.wallspic.com/attachments/originals/3/2/0/5/3/135023-paysage_naturel-le_parc_national_de-cours_deau-riviere-cascade-5760x3840.jpg">
            <span><strong>景区门票服务说明</strong><small>查看入园规则、适用日期和购买入口</small></span>
            <span class="cta">查看</span>
          </article>
        </div>
      `;
    }

    function promptList(items = []) {
      return `
        <div class="prompt-list">
          ${items.map((item) => `
            <button class="prompt-card" type="button" data-prompt="${escapeHtml(item.question)}">
              <i data-lucide="${escapeHtml(item.icon)}"></i>
              <span class="prompt-copy">
                <span class="prompt-category">${escapeHtml(item.category)}</span>
                <span class="prompt-question">${escapeHtml(item.question)}</span>
              </span>
              <span class="prompt-ask" aria-hidden="true"><i data-lucide="chevron-right"></i></span>
            </button>
          `).join("")}
        </div>
      `;
    }

    function orderServiceGuideCardHtml(options = {}) {
      const selectedOrder = Boolean(options.selectedOrder && lastSelectedOrder);
      return `
        <div class="queue-card">
          <div class="queue-top">
            <span>${selectedOrder ? "当前订单已带入会话" : "订单问题建议先选订单"}</span>
            <span class="tag orange">更高效</span>
          </div>
          <div class="handoff-list">
            <div class="handoff"><i data-lucide="ticket-check"></i><span>${selectedOrder ? "转人工时会自动带入订单编号、使用日期和当前状态。" : "先选择要咨询的订单，我会同步订单编号、使用日期和当前状态。"}</span></div>
            <div class="handoff"><i data-lucide="headphones"></i><span>${selectedOrder ? "下单前规则、使用前说明可选售前咨询；退款、改期、核销异常等处理问题可选售后咨询。" : "核销、退款、改期、出票异常等订单问题，由人工客服结合订单状态处理会更专业。"}</span></div>
          </div>
          <div class="service-actions">
            ${selectedOrder
              ? `
                <button class="ghost-btn" type="button" data-transfer-type="售前咨询"><i data-lucide="message-square-text"></i>售前咨询</button>
                <button class="primary-btn" type="button" data-transfer-type="售后服务"><i data-lucide="headphones"></i>售后咨询</button>
              `
              : `
                <button class="ghost-btn" type="button" data-open-orders><i data-lucide="ticket-check"></i>选择订单</button>
                <button class="primary-btn" type="button" data-transfer-type="售后服务"><i data-lucide="headphones"></i>转人工处理</button>
              `}
          </div>
        </div>
      `;
    }

    function orderConsultationIntroHtml() {
      return `
        <div class="bubble">抱歉，这类订单问题需要结合具体订单为您进一步核实。您可以先选择对应订单，我会带上订单信息，并协助您转人工客服继续处理。</div>
        ${orderServiceGuideCardHtml()}
      `;
    }

    function orderSelectionFollowupHtml() {
      return `
        <div class="bubble">已收到这笔订单。您可以直接按问题类型选择咨询入口，转人工时我会自动带入当前订单信息。</div>
        ${orderServiceGuideCardHtml({ selectedOrder: true })}
      `;
    }

    function orderFollowupHumanHtml() {
      const orderSummary = lastSelectedOrder
        ? `您当前咨询的订单是“${escapeHtml(lastSelectedOrder.title)}”。`
        : "";
      return `
        <div class="bubble">${orderSummary}抱歉，这类订单问题更适合由人工客服结合订单详情为您进一步处理，我已把对应咨询入口放在下方。</div>
        ${orderServiceGuideCardHtml({ selectedOrder: Boolean(lastSelectedOrder) })}
      `;
    }

    function orderHumanDeclineGuideHtml() {
      if (lastSelectedOrder) {
        return `
          <div class="bubble">抱歉，这类订单问题仅凭当前问答还无法给您准确结论，建议由人工客服结合这笔订单继续为您处理。您可以直接选择售前咨询或售后咨询，我会自动带入当前订单信息。</div>
          ${orderServiceGuideCardHtml({ selectedOrder: true })}
        `;
      }
      return `
        <div class="bubble">抱歉，这类订单问题仅凭当前描述我还不能直接判断，还是需要结合具体订单为您核实。您可以先选择对应订单，我会整理好订单信息，并继续协助您转人工客服处理。</div>
        ${orderServiceGuideCardHtml()}
      `;
    }

    function startOrderConsultationFlow(options = {}) {
      chatState.orderGuidanceActive = true;
      setScreen("entry");
      closeEmojiPanel();
      closeUploadModal();
      openOrders();
    }

    async function clarifyIntent(type) {
      setScreen("entry");
      if (questionPresentationPending) return;
      questionPresentationPending = true;
      try {
        await collapseTopMenuBeforeQuestion();
      } finally {
        questionPresentationPending = false;
      }
      if (type === "points") {
        chatState.orderGuidanceActive = false;
        const turnKey = createQaTurn();
        appendUser("积分规则", turnKey);
        registerUnifiedRealtimeMessage({ source: "ai", role: "user", type: "text", content: "积分规则", conversationId: chatState.conversationId });
        const answerHtml = `
          <div class="bubble">您可以直接点选下面的问题，我会按贵客荟现有规则为您说明。</div>
          ${promptList([
            { icon: "plus-circle", category: "积分获得", question: "贵客荟会员积分怎么获得？" },
            { icon: "badge-percent", category: "不积分范围", question: "贵客荟哪些商品或服务不产生积分？" },
            { icon: "receipt-text", category: "积分查询", question: "贵客荟下单时在哪里查看预计获得积分？" },
            { icon: "gift", category: "活动积分", question: "贵客荟打卡送积分等活动积分规则在哪里查看？" }
          ])}
        `;
        const aiNode = appendAi(answerHtml, turnKey);
        registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "html", content: answerHtml, conversationId: chatState.conversationId });
        presentQaTurn(turnKey);
        completeQaTurn(turnKey, 420);
        return;
      }

      if (type === "product") {
        chatState.orderGuidanceActive = false;
        const turnKey = createQaTurn();
        appendUser("产品咨询", turnKey);
        registerUnifiedRealtimeMessage({ source: "ai", role: "user", type: "text", content: "产品咨询", conversationId: chatState.conversationId });
        const answerHtml = `
          <div class="bubble">您想了解哪类服务或商品规则？我可以先帮您说明贵客荟服务范围，以及常见文旅商品是否产生积分。</div>
          ${promptList([
            { icon: "sparkles", category: "平台服务", question: "贵客荟是什么？提供哪些服务？" },
            { icon: "bed", category: "住宿线路", question: "贵客荟酒店民宿和旅游线路消费可以获得积分吗？" },
            { icon: "ticket", category: "餐饮门票", question: "贵客荟餐饮和景点门票消费可以获得积分吗？" },
            { icon: "plane", category: "会员积分范围", question: "贵客荟会员消费哪些产品可以获得积分？机票、火车票和电影票是否属于不积分范围？" }
          ])}
        `;
        const aiNode = appendAi(answerHtml, turnKey);
        registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "html", content: answerHtml, conversationId: chatState.conversationId });
        presentQaTurn(turnKey);
        completeQaTurn(turnKey, 420);
        chatInput.placeholder = "请输入想咨询的服务或商品名称";
      }
    }

    function builtinAgent(text) {
      const raw = String(text || "").trim();
      const question = raw.toLowerCase();
      const has = (...keys) => keys.some((key) => question.includes(key));
      const orderFlowKeywords = ["订单", "核销", "退款", "退票", "售后", "发票", "投诉", "异常", "改期", "改签", "出票", "取消", "二维码", "凭证", "退款到账", "退改", "订单状态", "订单详情"];
      const orderFollowupKeywords = ["怎么", "如何", "为什么", "能否", "可以", "是否", "无法", "不能", "没有", "没收到", "帮我", "帮忙", "处理", "使用", "预约", "入园", "多久", "何时", "什么时候", "查询", "查一下", "查下", "核实", "联系", "到账", "找回", "失败"];
      const nonOrderDomains = ["积分", "成长值", "会员分", "商品", "产品", "景区", "酒店", "民宿", "线路", "套餐", "文创", "特产", "活动"];
      const declineHumanKeywords = ["不要人工", "不用人工", "不转人工", "不需要人工", "别转人工", "先不转人工", "不要客服", "不用客服", "不找人工", "别找人工", "不用转接", "不需要转人工", "我就要你回答", "你直接回答", "直接回答我", "你回答", "先回答我", "我不要人工", "我不要客服"];
      const orderGuidanceContextActive = Boolean(lastSelectedOrder || chatState.orderGuidanceActive);
      const shouldEscalateOrderFollowup = (lastSelectedOrder || chatState.orderGuidanceActive)
        && !has(...nonOrderDomains)
        && (has(...orderFlowKeywords) || has(...orderFollowupKeywords));

      if (orderGuidanceContextActive && has(...declineHumanKeywords)) {
        return { html: orderHumanDeclineGuideHtml(), localOnly: true };
      }

      if (has("转人工", "人工", "客服", "真人")) {
        return { action: "human", type: has("售后", "退款", "退票") ? "售后服务" : "售前咨询" };
      }

      if (shouldEscalateOrderFollowup) {
        chatState.orderGuidanceActive = true;
        return { html: orderFollowupHumanHtml(), localOnly: true };
      }

      if (has(...orderFlowKeywords)) {
        chatState.orderGuidanceActive = true;
        return { html: orderConsultationIntroHtml(), localOnly: true };
      }

      if (has("积分", "成长值", "会员分")) {
        return {
          html: `
            <div class="bubble">您可以先选择一个常见问题，我会按贵客荟现有积分规则继续说明。</div>
            ${promptList([
              { icon: "plus-circle", category: "积分获得", question: "贵客荟会员积分怎么获得？" },
              { icon: "badge-percent", category: "不积分范围", question: "贵客荟哪些商品或服务不产生积分？" }
            ])}
          `
        };
      }

      if (has("活动", "规则", "优惠", "券", "价格", "怎么买", "购买")) {
        return {
          html: `
            <div class="bubble">文旅活动是否可用，以活动页、产品详情页和结算页展示为准。我可以帮您确认适用景区/线路、适用时间、使用条件和是否可叠加。</div>
            ${productCard()}
          `
        };
      }

      if (has("商品", "产品", "门票", "景区", "酒店", "民宿", "线路", "套餐", "详情", "怎么玩", "推荐", "文创", "特产")) {
        return {
          html: `
            <div class="bubble">可以，我先为您展示一个可查看详情的文旅产品入口。进入详情页后，智能客服也可以继续结合当前产品页面回答入园规则、可用日期、库存和购买问题。</div>
            ${productCard()}
          `
        };
      }

      return {
        html: `
          <div class="bubble">您可以继续补充订单、景区、线路、酒店民宿或文创特产信息；如果问题涉及具体订单，建议先点下方“订单”选择订单，我会结合订单数据继续答复。</div>
          <div class="prompt-list">
            <button class="prompt-card" type="button" data-order-consult="inline">
              <i data-lucide="ticket-check"></i>
              <span class="prompt-copy">
                <span class="prompt-category">订单服务</span>
                <span class="prompt-question">选择一笔订单继续咨询</span>
              </span>
              <span class="prompt-ask" aria-hidden="true"><i data-lucide="chevron-right"></i></span>
            </button>
            <button class="prompt-card" type="button" data-clarify="points">
              <i data-lucide="badge-percent"></i>
              <span class="prompt-copy">
                <span class="prompt-category">积分规则</span>
                <span class="prompt-question">贵客荟会员积分怎么获得？</span>
              </span>
              <span class="prompt-ask" aria-hidden="true"><i data-lucide="chevron-right"></i></span>
            </button>
            <button class="prompt-card" type="button" data-open-help>
              <i data-lucide="headphones"></i>
              <span class="prompt-copy">
                <span class="prompt-category">人工服务</span>
                <span class="prompt-question">选择售前或售后客服</span>
              </span>
              <span class="prompt-ask" aria-hidden="true"><i data-lucide="chevron-right"></i></span>
            </button>
          </div>
        `
      };
    }

    function renderAgentResult(result, turnKey) {
      if (result.action === "human") {
        const html = `<div class="bubble">好的，正在为您准备转人工，会把当前问题摘要同步给客服。</div>`;
        appendAi(html, turnKey);
        registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "html", content: html, conversationId: chatState.conversationId });
        completeQaTurn(turnKey, 420);
        window.setTimeout(() => openHelp(result.type, false), 360);
        return;
      }

      const html = result.html || `<div class="bubble">已收到，请继续说明您的问题。</div>`;
      appendAi(html, turnKey);
      registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "html", content: html, conversationId: chatState.conversationId });
      completeQaTurn(turnKey, 420);
      if (!turnKey) scrollChatBottom();
    }

    async function submitQuestion(text, source = "input", options = {}) {
      const question = String(text || "").trim();
      const queryType = Number(options.queryType ?? 1);
      if (!question) return;
      if (queryType !== 1 && queryType !== 2) {
        throw new Error("智能问答请求缺少有效的 queryType");
      }
      if (serviceState.humanActive) {
        sendHumanTextMessage(question);
        return;
      }
      if (chatState.aiStreaming || questionPresentationPending) return;

      clearRobotHintTimer();
      closeEmojiPanel();
      closeUploadModal();
      setScreen("entry");
      questionPresentationPending = true;
      try {
        // 严格分两段：先等顶部收起完成，再插入问题并发起请求，
        // 避免顶部高度与问答页高度同时动画造成拉扯。
        await collapseTopMenuBeforeQuestion();
      } finally {
        questionPresentationPending = false;
      }
      if (serviceState.humanActive || chatState.aiStreaming) return;

      chatState.lastQuestion = question;
      const turnKey = createQaTurn();

      const imageUrl = queryType === 2 && options.attachmentUrl
        ? options.attachmentUrl
        : (isImageUrl(question) ? question : "");
      if (!options.skipUserMessage) {
        if (imageUrl) {
          appendTimelineHtml(userImageMessageHtml(imageUrl), undefined, turnKey);
          registerUnifiedRealtimeMessage({
            source: "ai",
            role: "user",
            type: "image",
            content: imageUrl,
            conversationId: chatState.conversationId
          });
        } else {
          appendUser(question, turnKey);
          registerUnifiedRealtimeMessage({ source: "ai", role: "user", type: "text", content: question, conversationId: chatState.conversationId });
        }
      }
      presentQaTurn(turnKey);

      const localResult = builtinAgent(question);
      if (localResult.action === "human" || localResult.localOnly) {
        renderAgentResult(localResult, turnKey);
        return;
      }

      const streamBubble = difyConfig.enabled ? appendStreamingAi(turnKey) : null;
      const typingId = streamBubble ? "" : appendTyping(turnKey);
      const abortController = difyConfig.enabled ? new AbortController() : null;
      if (abortController) {
        chatState.aiAbortController = abortController;
        chatState.aiStreamRenderer = streamBubble;
        chatState.aiStreaming = true;
        updateSendButtonState();
      }
      api.agentChat(
        { text: question, source, queryType, tool: options.tool || {} },
        {
          signal: abortController?.signal,
          onDelta(delta, fullText) {
            streamBubble?.setText(fullText);
          },
          onEvent(event, events) {
            streamBubble?.setEvents(events);
          },
          onDone(fullText, metadata) {
            streamBubble?.finish(fullText, metadata?.events);
          }
        }
      ).then(async (result) => {
        if (typingId) removeTyping(typingId);
        if (result.streamed) {
          const renderedAnswer = streamBubble
            ? await streamBubble.finish(result.answer, result.events)
            : result.answer;
          registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "mainqa", content: renderedAnswer, events: result.events || [], conversationId: chatState.conversationId });
          completeQaTurn(turnKey);
          if (!serviceState.humanActive && !serviceState.queued) startRobotHintTimer();
          return;
        }
        streamBubble?.remove();
        renderAgentResult(result, turnKey);
        if (!serviceState.humanActive && !serviceState.queued) startRobotHintTimer();
      }).catch(async (error) => {
        if (error?.name === "AbortError") {
          if (typingId) removeTyping(typingId);
          const stoppedText = streamBubble?.text() || "已停止生成";
          if (streamBubble) await streamBubble.finish(stoppedText);
          completeQaTurn(turnKey);
          registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "text", content: stoppedText, conversationId: chatState.conversationId });
          return;
        }
        console.warn("agentChat failed", error);
        if (typingId) removeTyping(typingId);
        if (streamBubble) await streamBubble.finish("当前智能问答服务暂时不可用，请稍后再试，或点击“帮助”转人工处理。");
        completeQaTurn(turnKey);
        registerUnifiedRealtimeMessage({ source: "ai", role: "ai", type: "text", content: "当前智能问答服务暂时不可用，请稍后再试，或点击“帮助”转人工处理。", conversationId: chatState.conversationId });
        if (!serviceState.humanActive && !serviceState.queued) startRobotHintTimer();
      }).finally(() => {
        clearAiStreamingState(abortController);
      });
    }

    function sendPrompt(text) {
      submitQuestion(text, "scene_card");
    }

    function hasMoreHumanHistory() {
      return Boolean(chatState.humanHistoryCursor > 0 || chatState.humanHistoryPendingConversations.length);
    }

    function hasMoreUnifiedHistory() {
      return hasMoreHumanHistory()
        || chatState.historyLoadedCount < mockHistoryMessages.length
        || chatState.aiHistoryHasMore;
    }

    function isHistoryFullyLoaded() {
      return !hasMoreUnifiedHistory();
    }

    function updateHistoryToggleText() {
      const total = chatState.unifiedHistoryMessages.length;
      if (!total) {
        historyToggleText.textContent = "暂无历史消息";
        return;
      }
      if (!hasMoreUnifiedHistory()) {
        historyToggleText.textContent = `已加载全部历史消息（${total}条）`;
        return;
      }
      historyToggleText.textContent = chatState.historyActivated
        ? `点击加载更早消息（已显示${total}条）`
        : `点击查看历史消息（已显示${total}条）`;
    }

    function renderHistoryList(conversations = []) {
      chatState.conversations = conversations;
      chatState.historyTotal = mockHistoryMessages.length;
      updateHistoryToggleText();
      iconRefresh();
    }

    function historyInlineStatusHtml(text, loading = false) {
      return `<div class="history-inline-status${loading ? " loading" : ""}" data-history-status>${escapeHtml(text)}</div>`;
    }

    function localDateKey(date = new Date()) {
      return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
      ].join("-");
    }

    function isTodayDate(dateKey) {
      return dateKey === localDateKey();
    }

    function offsetDateKey(offsetDays) {
      const date = new Date();
      date.setDate(date.getDate() + offsetDays);
      return localDateKey(date);
    }

    function formatHistoryDate(dateKey) {
      const [year, month, day] = String(dateKey || "").split("-").map(Number);
      if (!year || !month || !day) return "";
      const fullDate = `${year}年${month}月${day}日`;
      if (dateKey === localDateKey()) return `今天 ${fullDate}`;
      if (dateKey === offsetDateKey(-1)) return `昨天 ${fullDate}`;
      return fullDate;
    }

    function parseAiHistoryDate(raw) {
      return parseFlexibleDate(raw) || new Date();
    }

    function aiHistoryDateKey(message = {}, conversation = {}) {
      const date = parseAiHistoryDate(resolveMessageTimeRaw(message, conversation));
      return localDateKey(date);
    }

    function unifiedContentFingerprint(value) {
      const source = typeof value === "string" ? value : JSON.stringify(value || "");
      let hash = 0;
      for (let index = 0; index < source.length; index += 1) {
        hash = ((hash << 5) - hash + source.charCodeAt(index)) | 0;
      }
      return Math.abs(hash).toString(36);
    }

    function unifiedHistoryMessageKey(message = {}) {
      if (message.messageId) return `${message.source}:id:${message.messageId}`;
      return [
        message.source || "unknown",
        message.conversationId || "conversation",
        message.role || "system",
        message.type || "text",
        message.timestamp || 0,
        unifiedContentFingerprint({ content: message.content, events: message.events || [] })
      ].join(":");
    }

    const unifiedRoleOrder = { user: 0, system: 1, ai: 2, agent: 2 };

    function compareUnifiedHistoryMessages(first, second) {
      const timeDiff = (first.timestamp || 0) - (second.timestamp || 0);
      if (timeDiff) return timeDiff;
      const roleDiff = (unifiedRoleOrder[first.role] ?? 9) - (unifiedRoleOrder[second.role] ?? 9);
      if (roleDiff) return roleDiff;
      return (first.sequence || 0) - (second.sequence || 0);
    }

    function mergeUnifiedHistoryMessages(messages = []) {
      const merged = new Map(chatState.unifiedHistoryMessages.map((message) => [message.key, message]));
      messages.forEach((message) => {
        if (!message) return;
        const normalized = {
          ...message,
          sequence: message.sequence || ++chatState.unifiedSequence
        };
        normalized.key = normalized.key || unifiedHistoryMessageKey(normalized);
        const existing = merged.get(normalized.key);
        merged.set(normalized.key, existing
          ? { ...existing, ...normalized, sequence: existing.sequence }
          : normalized);
      });
      chatState.unifiedHistoryMessages = [...merged.values()].sort(compareUnifiedHistoryMessages);
      chatState.unifiedHistoryKeys = new Set(chatState.unifiedHistoryMessages.map((message) => message.key));
      return chatState.unifiedHistoryMessages;
    }

    function normalizeAiHistoryMessages(messages = [], conversation = {}) {
      const conversationId = conversation.conversationId || conversation.id || "";
      return messages.flatMap((message) => {
        const date = aiHistoryDateKey(message, conversation);
        const time = formatMessageTime(message, conversation);
        const timestamp = historyTimestamp(message, conversation);
        const rows = [];
        if (message.query) rows.push({
          source: "ai",
          role: "user",
          type: "text",
          content: message.query,
          conversationId,
          messageId: message.id ? `${message.id}:query` : "",
          date,
          time,
          timestamp,
          sequence: ++chatState.unifiedSequence
        });
        // mainQA 的历史接口在不同版本中将事件放在 event/events、answer.event，
        // 或 data.outputs.event。统一解包后交给与实时流完全相同的渲染器。
        const events = normalizeMainQaActionEvents({
          // 实际 /messages 接口使用 action_answer；这是历史结构化答案的主字段。
          // plat_chat_id 可能位于消息/会话包装层，需在解包时传给内层 action。
          plat_chat_id: message.plat_chat_id || message.platChatId
            || message.data?.plat_chat_id || message.data?.platChatId
            || conversation.plat_chat_id || conversation.platChatId,
          action_answer: message.action_answer,
          actionAnswer: message.actionAnswer,
          data: {
            action_answer: message.data?.action_answer,
            actionAnswer: message.data?.actionAnswer,
            outputs: message.data?.outputs
          }
        }, message.event, message.events, message.answer_event, message.answer?.event,
        message.answer?.events, message.data?.event, message.data?.events, message.data?.outputs?.event);
        events.forEach((actionEvent) => logMainQaAction(actionEvent, "history"));
        const answerContent = typeof message.answer === "object"
          ? (message.answer.text || message.answer.answer || message.answer.content || "")
          : message.answer;
        if (answerContent || events.length) rows.push({
          source: "ai",
          role: "ai",
          type: events.length ? "mainqa" : "text",
          content: answerContent || message.data?.outputs?.answer || "",
          // 与该条 AI 回答一一对应的用户问题，供历史回答的行程采纳使用。
          query: message.query || conversation.query || "",
          events,
          conversationId,
          messageId: message.id ? `${message.id}:answer` : "",
          date,
          time,
          timestamp: timestamp ? timestamp + 1 : 0,
          sequence: ++chatState.unifiedSequence
        });
        return rows;
      });
    }

    function humanHistoryMessageType(message = {}) {
      if (Number(message.type) === 2) return "image";
      if (message.order || message.orderInfo || parseOrderTransferText(message.content)) return "order";
      if (Number(message.type) === 3) return "system";
      return "text";
    }

    function normalizeHumanHistoryMessages(messages = [], conversation = {}) {
      const conversationId = conversation.id || conversation.conversationId || serviceState.conversationId || "";
      return normalizeKefuHistoryMessages(messages).map((message) => {
        const fromUserId = Number(message.fromUserId || message.fromUser?.id || 0);
        const isUser = fromUserId === Number(currentUser.visitorId) || fromUserId < 0;
        const type = humanHistoryMessageType(message);
        const timestamp = parseFlexibleDate(message.createTime || message.timestamp)?.getTime() || 0;
        return {
          source: "human",
          role: type === "system" ? "system" : (isUser ? "user" : "agent"),
          type,
          content: (() => {
            const content = message.order || message.orderInfo || (type === "order" ? parseOrderTransferText(message.content) : message.content) || "";
            return type === "text" || type === "system" ? decodeKefuEmoji(content) : content;
          })(),
          timestamp,
          sequence: ++chatState.unifiedSequence,
          conversationId,
          messageId: message.id || message.messageId || "",
          agent: message.fromUser || {
            id: message.fromUserId,
            username: message.fromUserUserName || message.fromUserUsername || message.fromUserAgentNo || message.fromUserWorkNo,
            nickname: message.fromUserNickName || "人工客服",
            avatar: message.fromUserAvatar || ""
          },
          raw: message
        };
      }).filter((message) => message.type === "system" || message.content);
    }

    function setAiHistoryMessages(messages = [], pagination = {}) {
      chatState.historySource = "ai";
      mockHistoryMessages = [...messages].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      chatState.historyTotal = mockHistoryMessages.length;
      chatState.historyLoadedCount = mockHistoryMessages.length;
      chatState.historyLoading = false;
      chatState.historyActivated = false;
      chatState.aiHistoryHasMore = Boolean(pagination.hasMore);
      chatState.aiHistoryCursor = pagination.cursor || "";
      chatState.aiHistorySeenConversationIds = new Set(pagination.seenConversationIds || []);
      updateHistoryToggleText();
    }

    function historyDateDividerHtml(dateKey) {
      const label = formatHistoryDate(dateKey);
      return label ? `<div class="history-date-divider" data-history-date="${escapeHtml(dateKey)}">${escapeHtml(label)}</div>` : "";
    }

    function historyMessageHtml(message) {
      const localMessageDate = /^\d{2}:\d{2}$/.test(message.time || "") && message.date
        ? parseFlexibleDate(`${message.date}T${message.time}:00`)
        : null;
      const displayTime = localMessageDate
        ? formatConversationTime(localMessageDate)
        : message.time;
      const html = message.role === "user"
        ? userMessageHtml(message.text, displayTime)
        : aiMessageHtml(`<div class="bubble">${formatPlainText(message.text)}</div>`, displayTime);
      return html.replace('class="message ', 'class="message history-loaded ');
    }

    function renderUnifiedHistoryMessage(message = {}) {
      const time = message.timestamp ? formatConversationTime(new Date(message.timestamp)) : "";
      const pendingUpload = [...serviceState.pendingImageUploads.values()]
        .find((record) => record.unifiedKey === message.key);
      if (pendingUpload) return humanImageUploadMessageHtml(pendingUpload);
      let html = "";
      if (message.role === "system") {
        html = systemMessageHtml(String(message.content || ""));
      } else if (message.role === "user") {
        if (message.type === "image") {
          html = userImageMessageHtml(String(message.content || ""), time, String(message.localPreviewUrl || ""));
        }
        else if (message.type === "order") html = userOrderMessageHtml(message.content || {}, time, { footerText: "历史发送记录" });
        else html = userMessageHtml(String(message.content || ""), time);
      } else if (message.role === "agent") {
        html = message.type === "image"
          ? humanAgentImageMessageHtml(String(message.content || ""), time, message.agent, message.messageId)
          : humanAgentMessageHtml(String(message.content || ""), time, message.agent, message.messageId);
      } else {
        html = message.type === "html"
          ? aiMessageHtml(String(message.content || ""), time)
          : message.type === "mainqa"
            ? aiMessageHtml(renderMainQaAnswer(String(message.content || ""), message.events || [], false, message.query), time)
          : aiMessageHtml(`<div class="bubble">${formatPlainText(String(message.content || ""))}</div>`, time);
      }
      return html
        .replace('class="message ', 'class="message history-loaded ')
        .replace('class="system-note"', 'class="system-note history-loaded"');
    }

    function unifiedSourceTransitionHtml(previous, current) {
      if (!previous || !current || previous.source === current.source) return "";
      if (previous.source === "ai" && current.source === "human") {
        return systemMessageHtml("已转接人工客服").replace('class="system-note"', 'class="system-note history-loaded"');
      }
      if (previous.source === "human" && current.source === "ai") {
        return systemMessageHtml("人工服务已结束，继续由黄小西为您服务").replace('class="system-note"', 'class="system-note history-loaded"');
      }
      return "";
    }

    function unifiedHistoryMessageContainerHtml(message) {
      return `<div data-unified-message-key="${escapeHtml(message.key)}" data-conversation-id="${escapeHtml(message.conversationId || "")}">${renderUnifiedHistoryMessage(message)}</div>`;
    }

    function unifiedHistoryTimelineEntries(messages = chatState.unifiedHistoryMessages) {
      let previous = null;
      let previousDate = "";
      const entries = [];
      messages.forEach((message) => {
        const date = message.timestamp ? localDateKey(new Date(message.timestamp)) : "";
        if (date && date !== previousDate) {
          entries.push({ key: `date:${date}:${message.key}`, html: historyDateDividerHtml(date) });
        }
        const transition = unifiedSourceTransitionHtml(previous, message);
        if (transition) {
          entries.push({ key: `transition:${previous?.key || "start"}:${message.key}`, html: transition });
        }
        entries.push({ key: `message:${message.key}`, html: unifiedHistoryMessageContainerHtml(message) });
        previous = message;
        if (date) previousDate = date;
      });
      return entries;
    }

    function renderUnifiedHistoryTimeline({ preserveScroll = true } = {}) {
      const restorePosition = preserveScroll ? captureChatPosition() : alignChatBottom;
      if (chatState.unifiedHistoryMessages.length) {
        chatTimelineRef.value?.replace(unifiedHistoryTimelineEntries());
      } else {
        chatTimelineRef.value?.clear();
      }
      void nextTick(() => {
        for (const record of serviceState.pendingImageUploads.values()) {
          const messageNode = [...chatList.querySelectorAll("[data-unified-message-key]")]
            .find((node) => node.dataset.unifiedMessageKey === record.unifiedKey)
            ?.querySelector(".message");
          if (messageNode) record.node = messageNode;
        }
        iconRefresh();
        mountMainQaRouteMaps(chatList);
        // 历史消息中的行程可能早已采纳。列表更新后立即恢复按钮状态。
        mountMainQaAnswerCards(chatList, { skipItineraryStatus: true });
        void syncMainQaItineraryCollectStatus(chatList);
        restorePosition();
        imageDebug("聊天列表历史重绘完成", {
          messages: chatState.unifiedHistoryMessages.length,
          pendingImages: serviceState.pendingImageUploads.size,
          scrollTop: chatScrollViewport.scrollTop,
          preservedScroll: preserveScroll
        });
      });
    }

    function reconcileUnifiedHistoryTimeline({ preserveScroll = true, background = null } = {}) {
      if (!chatState.unifiedHistoryMessages.length) {
        renderUnifiedHistoryTimeline({ preserveScroll });
        return;
      }

      const restorePosition = preserveScroll ? captureChatPosition() : alignChatBottom;
      const existingMessageKeys = new Set(
        [...chatList.querySelectorAll(":scope > [data-unified-message-key]")]
          .map((node) => node.dataset.unifiedMessageKey)
      );
      const newMessageNodes = [];
      if (background) {
        // 后到的历史只更新历史区，保留实时气泡、上传预览、排队卡和正在流式生成的问答。
        const timeline = chatTimelineRef.value;
        if (!timeline) return;
        const live = timeline.entries.filter(entry => !/^(message|transition|date):/.test(entry.key));
        const keys = new Set(background.map(message => message.key || unifiedHistoryMessageKey(message)));
        // Vue 可能尚未提交同一轮微任务中先到的另一批历史，以响应式列表为准。
        for (const entry of timeline.entries) {
          if (entry.key.startsWith("message:")) keys.add(entry.key.slice("message:".length));
        }
        const history = chatState.unifiedHistoryMessages.filter(message => keys.has(message.key));
        timeline.replace([...unifiedHistoryTimelineEntries(history), ...live]);
      } else {
        chatTimelineRef.value?.replace(unifiedHistoryTimelineEntries());
      }
      void nextTick(() => {
        chatList.querySelectorAll(":scope > [data-unified-message-key]").forEach((node) => {
          if (!existingMessageKeys.has(node.dataset.unifiedMessageKey)) newMessageNodes.push(node);
        });
        for (const record of serviceState.pendingImageUploads.values()) {
          const messageNode = [...chatList.querySelectorAll("[data-unified-message-key]")]
            .find((node) => node.dataset.unifiedMessageKey === record.unifiedKey)
            ?.querySelector(".message");
          if (messageNode) record.node = messageNode;
        }
        iconRefresh();
        newMessageNodes.forEach((node) => {
          mountMainQaRouteMaps(node);
          mountMainQaAnswerCards(node, { skipItineraryStatus: true });
          void syncMainQaItineraryCollectStatus(node);
        });
        restorePosition();
        imageDebug("聊天历史增量更新完成", {
          total: chatState.unifiedHistoryMessages.length,
          added: newMessageNodes.length,
          reused: existingMessageKeys.size,
          scrollTop: chatScrollViewport.scrollTop
        });
      });
    }

    function scrollToUnifiedConversation(conversationId) {
      const target = [...chatList.querySelectorAll("[data-conversation-id]")]
        .find((node) => node.dataset.conversationId === String(conversationId));
      if (!target) return false;
      focusChatMessage(target.querySelector(".message, .system-note") || target);
      target.classList.add("history-focus");
      window.setTimeout(() => target.classList.remove("history-focus"), 1200);
      return true;
    }

    function getConversationSortTime(conversation = {}) {
      return parseFlexibleDate(conversation.updateTime || conversation.createTime)?.getTime() || 0;
    }

    function normalizeKefuHistoryMessages(messages = []) {
      return [...messages].filter(Boolean).sort((a, b) => {
        const timeDiff = (parseFlexibleDate(a.createTime)?.getTime() || 0) - (parseFlexibleDate(b.createTime)?.getTime() || 0);
        if (timeDiff) return timeDiff;
        return (Number(a.id) || 0) - (Number(b.id) || 0);
      });
    }

    function getOldestKefuMessageId(messages = []) {
      const ids = messages
        .map((message) => Number(message.id))
        .filter((id) => Number.isFinite(id) && id > 0);
      return ids.length ? Math.min(...ids) : 0;
    }

    function setHumanHistoryContext(conversations = [], activeConversation = null, messages = []) {
      if (!activeConversation?.id) return;
      chatState.historySource = "human";
      chatState.historyLoading = false;
      chatState.historyActivated = false;
      chatState.humanHistoryCurrentConversation = activeConversation;
      chatState.humanHistoryCursor = messages.length >= 300 ? getOldestKefuMessageId(messages) : 0;
      chatState.humanHistoryPendingConversations = (conversations || [])
        .filter((item) => item?.toUser?.id > 0 && item.id !== activeConversation.id)
        .sort((a, b) => getConversationSortTime(b) - getConversationSortTime(a));
      const history = normalizeHumanHistoryMessages(messages, activeConversation);
      mergeUnifiedHistoryMessages(history);
      renderUnifiedHistoryTimeline({ preserveScroll: false });
      scrollChatBottom();
      traceAgentRender("active", history);
      void nextTick(finishPageInitialization);
      updateHistoryToggleText();
    }

    function kefuHistoryDateKey(message = {}) {
      return localDateKey(parseFlexibleDate(message.createTime) || new Date());
    }

    function trackSeenKefuMessage(messageId) {
      if (!messageId && messageId !== 0) return false;
      const key = String(messageId);
      if (serviceState.seenMessageIds.has(key)) return true;
      serviceState.seenMessageIds.add(key);
      return false;
    }

    function historyBatchHtml(batch) {
      let lastDate = "";
      return batch.map((message) => {
        const dateDivider = message.date && message.date !== lastDate
          ? historyDateDividerHtml(message.date)
          : "";
        if (message.date) lastDate = message.date;
        return `${dateDivider}${historyMessageHtml(message)}`;
      }).join("");
    }

    function normalizeHistoryDateDividers() {
      const seenDates = new Set();
      chatList.querySelectorAll("[data-history-date]").forEach((node) => {
        const date = node.dataset.historyDate || "";
        if (seenDates.has(date)) {
          node.remove();
          return;
        }
        seenDates.add(date);
      });
    }

    function kefuConversationHtml(messages = []) {
      let lastDate = "";
      return messages.map((message) => {
        const html = kefuHistoryMessageHtml(message).replaceAll(" history-loaded", "");
        if (!html) return "";
        const date = kefuHistoryDateKey(message);
        const dateDivider = date && date !== lastDate
          ? historyDateDividerHtml(date)
          : "";
        if (date) lastDate = date;
        return `${dateDivider}${html}`;
      }).join("");
    }

    function collectUnseenKefuMessages(messages = []) {
      return normalizeKefuHistoryMessages(messages).filter((message) => !trackSeenKefuMessage(message.id));
    }

    function appendKefuConversationMessages(messages = []) {
      const unseenMessages = collectUnseenKefuMessages(messages);
      if (!unseenMessages.length) return [];
      appendTimelineHtml(kefuConversationHtml(unseenMessages));
      normalizeHistoryDateDividers();
      iconRefresh();
      return unseenMessages;
    }

    function humanHistoryBatchHtml(batch = []) {
      let lastDate = "";
      return batch.map((message) => {
        if (trackSeenKefuMessage(message.id)) return "";
        const html = kefuHistoryMessageHtml(message);
        if (!html) return "";
        const date = kefuHistoryDateKey(message);
        const dateDivider = date && date !== lastDate
          ? historyDateDividerHtml(date)
          : "";
        if (date) lastDate = date;
        return `${dateDivider}${html}`;
      }).join("");
    }

    async function fetchOlderHumanHistoryBatch() {
      while (true) {
        const currentConversation = chatState.humanHistoryCurrentConversation;
        if (currentConversation?.id && chatState.humanHistoryCursor > 0) {
          const messages = normalizeKefuHistoryMessages(await api.queryKefuMessages({
            userId: currentUser.visitorId,
            contactUserId: currentConversation.toUser?.id,
            conversationId: currentConversation.id,
            lessMessageId: chatState.humanHistoryCursor
          }));
          chatState.humanHistoryCursor = messages.length >= 300 ? getOldestKefuMessageId(messages) : 0;
          if (messages.length) return messages;
          chatState.humanHistoryCursor = 0;
          continue;
        }

        const nextConversation = chatState.humanHistoryPendingConversations.shift();
        if (!nextConversation?.id) {
          chatState.humanHistoryCursor = 0;
          return [];
        }

        chatState.humanHistoryCurrentConversation = nextConversation;
        const messages = normalizeKefuHistoryMessages(await api.queryKefuMessages({
          userId: currentUser.visitorId,
          contactUserId: nextConversation.toUser?.id,
          conversationId: nextConversation.id,
          lessMessageId: 0
        }));
        chatState.humanHistoryCursor = messages.length >= 300 ? getOldestKefuMessageId(messages) : 0;
        if (messages.length) return messages;
      }
    }

    async function loadOlderHumanHistoryMessages(options = {}) {
      if (!options.force && Date.now() < chatState.historyArmedAt) return;
      if (!hasMoreHumanHistory()) return [];
      chatState.humanHistoryLoading = true;
      try {
        const batch = await fetchOlderHumanHistoryBatch();
        const normalized = normalizeHumanHistoryMessages(batch, chatState.humanHistoryCurrentConversation);
        mergeUnifiedHistoryMessages(normalized);
        return normalized;
      } finally {
        chatState.humanHistoryLoading = false;
      }
    }

    async function loadOlderAiHistoryMessages() {
      if (chatState.aiHistoryLoading || !chatState.aiHistoryHasMore) return [];
      chatState.aiHistoryLoading = true;
      try {
        const loadedMessages = [];
        // 一次点击只加载一页，避免连续请求几十页并反复改变聊天区高度。
        const page = await api.queryConversations({ lastId: chatState.aiHistoryCursor });
        const rawConversations = Array.isArray(page?.data) ? page.data : [];
        const nextCursor = conversationCursor(rawConversations[rawConversations.length - 1]);
        const conversations = rawConversations.filter((conversation) => {
          const id = conversationCursor(conversation);
          if (!id || chatState.aiHistorySeenConversationIds.has(id)) return false;
          chatState.aiHistorySeenConversationIds.add(id);
          return true;
        });

        chatState.conversations = [...chatState.conversations, ...conversations];
        chatState.aiHistoryCursor = nextCursor;
        chatState.aiHistoryHasMore = Boolean(page?.has_more && rawConversations.length && nextCursor);
        if (!conversations.length && rawConversations.length) {
          console.warn("conversations pagination cursor did not return new data", { cursor: nextCursor });
          chatState.aiHistoryHasMore = false;
        }

        const results = await Promise.allSettled(conversations.map(queryAllAiConversationMessages));
        results.forEach((result, index) => {
          if (result.status !== "fulfilled") return;
          const conversation = result.value.conversation || conversations[index] || {};
          const messages = result.value.data?.length
            ? result.value.data
            : (conversation.query || conversation.answer ? [conversation] : []);
          loadedMessages.push(...normalizeAiHistoryMessages(messages, conversation));
        });
        return loadedMessages;
      } finally {
        chatState.aiHistoryLoading = false;
      }
    }

    async function loadOlderUnifiedHistory(options = {}) {
      if (!options.force && Date.now() < chatState.historyArmedAt) return;
      if (chatState.historyLoading || !hasMoreUnifiedHistory()) return;
      chatState.historyActivated = true;
      chatState.historyLoading = true;
      historyWrap.classList.add("loading");
      chatTimelineRef.value?.remove("history-loading-status");
      prependTimelineHtml(historyInlineStatusHtml("正在加载更早消息", true), "history-loading-status");
      const tasks = [];
      if (hasMoreHumanHistory()) tasks.push(loadOlderHumanHistoryMessages({ ...options, force: true }));
      if (chatState.aiHistoryHasMore) tasks.push(loadOlderAiHistoryMessages());
      try {
        const results = await Promise.allSettled(tasks);
        results.forEach((result) => {
          if (result.status === "fulfilled") mergeUnifiedHistoryMessages(result.value || []);
        });
        reconcileUnifiedHistoryTimeline();
      } finally {
        chatTimelineRef.value?.remove("history-loading-status");
        chatState.historyLoading = false;
        historyWrap.classList.remove("loading");
        updateHistoryToggleText();
      }
    }

    function loadOlderHistoryMessages(options = {}) {
      return loadOlderUnifiedHistory(options);
    }

    function enableHistoryInChat() {
      if (chatState.historyActivated && isHistoryFullyLoaded()) {
        return;
      }
      setScreen("entry");
      closeEmojiPanel();
      closeUploadModal();

      chatState.historyActivated = true;
      chatState.historyArmedAt = 0;
      updateHistoryToggleText();
      loadOlderHistoryMessages({ force: true });
    }

    function resetChatMessages() {
      chatTimelineRef.value?.clear();
      iconRefresh();
    }

    async function loadConversationMessages(conversationId) {
      if (!conversationId) return;
      chatState.conversationId = conversationId;
      historyWrap.classList.remove("open");
      setScreen("entry");
      if (scrollToUnifiedConversation(conversationId)) return;
      try {
        const conversation = chatState.conversations.find((item) => String(item.conversationId || item.id) === String(conversationId)) || {};
        const data = await queryAllAiConversationMessages({ ...conversation, conversationId });
        mergeUnifiedHistoryMessages(normalizeAiHistoryMessages(data.data || [], conversation));
        renderUnifiedHistoryTimeline();
        scrollToUnifiedConversation(conversationId);
      } catch (error) {
        console.warn("queryMessages failed", error);
        showToast("历史消息暂时加载失败，请稍后再试");
      }
    }

    function conversationCursor(conversation = {}) {
      return String(conversation.id || conversation.conversationId || "");
    }

    async function queryAllAiConversationMessages(conversation = {}) {
      const conversationId = conversation.conversationId || conversation.id;
      if (!conversationId) {
        return { data: conversation.query || conversation.answer ? [conversation] : [], conversation };
      }

      const messages = [];
      const seenMessageIds = new Set();
      let firstId = "";

      // /messages 的游标字段是 first_id（区别于 /conversations 的 last_id）。
      // 服务端常会把 limit 限制到 50；因此必须依据 has_more 继续取完同一会话。
      for (let page = 0; page < 100; page += 1) {
        const result = await api.queryMessages({ conversationId, limit: 100, firstId });
        const batch = Array.isArray(result?.data) ? result.data : [];
        batch.forEach((message) => {
          const id = String(message?.id || "");
          if (id && seenMessageIds.has(id)) return;
          if (id) seenMessageIds.add(id);
          messages.push(message);
        });

        if (!result?.has_more || !batch.length) return { data: messages, conversation };
        const nextFirstId = String(batch[0]?.id || "");
        if (!nextFirstId || nextFirstId === firstId) {
          console.warn("messages pagination cursor did not advance", { conversationId, firstId, nextFirstId });
          return { data: messages, conversation };
        }
        firstId = nextFirstId;
      }

      console.warn("messages pagination stopped after 100 pages", { conversationId });
      return { data: messages, conversation };
    }

    function loadRecentConversations() {
      if (!difyConfig.enabled) return Promise.resolve([]);
      chatState.aiHistoryLoading = true;
      return api.queryConversations()
        .then((data) => {
          const conversations = Array.isArray(data?.data) ? data.data : [];
          const cursor = conversationCursor(conversations[conversations.length - 1]);
          const hasMore = Boolean(data?.has_more && cursor);
          chatState.conversations = conversations;
          chatState.hasMoreConversations = hasMore;
          renderHistoryList(chatState.conversations);
          if (!chatState.conversations.length) {
            setAiHistoryMessages([], { hasMore: false });
            return [];
          }
          return Promise.allSettled(conversations.map(queryAllAiConversationMessages)).then((results) => {
            const historyMessages = results.flatMap((result, index) => {
              if (result.status !== "fulfilled") return [];
              const conversation = result.value.conversation || conversations[index] || {};
              const messages = result.value.data?.length
                ? result.value.data
                : (conversation.query || conversation.answer ? [conversation] : []);
              return normalizeAiHistoryMessages(messages, conversation);
            });
            setAiHistoryMessages(historyMessages, {
              hasMore,
              cursor,
              seenConversationIds: conversations.map(conversationCursor).filter(Boolean)
            });
            chatState.aiHistoryLoading = false;
            chatState.historyLoadErrors.ai = "";
            return historyMessages;
          });
        })
        .catch((error) => {
          console.warn("queryConversations failed", error);
          chatState.aiHistoryLoading = false;
          chatState.historyLoadErrors.ai = error.message || "AI 历史加载失败";
          renderHistoryList(chatState.conversations);
          return [];
        });
    }

    function sortKefuConversationsOldestFirst(conversations = []) {
      return [...conversations]
        .filter((conversation) => conversation?.id && conversation?.toUser?.id > 0)
        .sort((first, second) => getConversationSortTime(first) - getConversationSortTime(second));
    }

    async function loadRecentHumanHistory(conversations = []) {
      if (!currentUser.kefuReady) return [];
      chatState.humanHistoryLoading = true;
      const ordered = sortKefuConversationsOldestFirst(conversations);
      const messageGroups = await Promise.allSettled(ordered.map((conversation) => (
        api.queryKefuMessages({
          userId: currentUser.visitorId,
          contactUserId: conversation.toUser?.id,
          conversationId: conversation.id,
          lessMessageId: 0
        }).then((messages) => ({ conversation, messages }))
      )));
      chatState.humanHistoryLoading = false;
      return messageGroups.flatMap((result) => (
        result.status === "fulfilled"
          ? normalizeHumanHistoryMessages(result.value.messages, result.value.conversation)
          : []
      ));
    }

    async function loadUnifiedRecentHistory(kefuConversations = []) {
      const activeId = chatState.humanHistoryCurrentConversation?.id;
      const remaining = kefuConversations.filter(item => item.id !== activeId);
      const showHistory = (messages) => {
        if (!messages.length) return;
        mergeUnifiedHistoryMessages(messages);
        reconcileUnifiedHistoryTimeline({ background: messages });
        updateHistoryToggleText();
        void nextTick(finishPageInitialization);
      };
      const [ai, human] = await Promise.allSettled([
        loadRecentConversations().then(showHistory),
        loadRecentHumanHistory(remaining).then(messages => {
          showHistory(messages);
          traceAgentRender("history", messages);
        })
      ]);
      if (ai.status === "rejected") chatState.historyLoadErrors.ai = ai.reason?.message || "AI 历史加载失败";
      if (human.status === "rejected") chatState.historyLoadErrors.human = human.reason?.message || "人工历史加载失败";
      updateHistoryToggleText();
    }

    function normalizeChannelUserId(value) {
      let normalized = String(value || "").trim();
      if (!normalized) return "";
      try {
        normalized = decodeURIComponent(normalized).trim();
      } catch (error) {
        return "";
      }
      const blockedValues = new Set([
        "index",
        "index.html",
        "kefu",
        "football",
        "null",
        "undefined",
        "true",
        "false"
      ]);
      if (blockedValues.has(normalized.toLowerCase())) return "";
      // travel-client 的 gkh SSO userId 可能是短数字 ID（例如联调用的 123），
      // 不能沿用人工客服 UUID 至少 6 位的限制。
      if (normalized.length > 128) return "";
      return /^[A-Za-z0-9_-]+$/.test(normalized) ? normalized : "";
    }

    function resolvePathChannelUserId() {
      const pathSegments = window.location.pathname.split("/").filter(Boolean);
      const markers = ["kefu", "visitor"];
      for (let index = 0; index < pathSegments.length - 1; index += 1) {
        if (!markers.includes(String(pathSegments[index] || "").toLowerCase())) continue;
        const candidate = normalizeChannelUserId(pathSegments[index + 1] || "");
        if (candidate) return candidate;
      }
      const pathUserId = normalizeChannelUserId(pathSegments[pathSegments.length - 1] || "");
      return pathUserId;
    }

    function resolveChannelUserId() {
      const candidates = [
        urlUserId,
        window.KEFU_RUNTIME_CONFIG?.userId,
        resolvePathChannelUserId(),
        currentUser.channelUserId
      ];
      for (const candidate of candidates) {
        const userId = normalizeChannelUserId(candidate);
        if (userId) return userId;
      }
      return "";
    }

    async function initializeVisitorSession() {
      const userId = resolveChannelUserId();
      const channel = urlChannel || currentUser.channelCode;
      if (!userId) {
        currentUser.kefuReady = false;
        currentUser.kefuInitError = "缺少用户标识";
        updateTopUserInfo();
        return [];
      }
      currentUser.channelUserId = userId;

      const [profileResult, visitorResult] = await Promise.allSettled([
        api.queryCurrentUser({ uuid: userId }),
        api.visitorLogin({ userId, channel })
      ]);

      if (profileResult.status === "fulfilled") {
        applyShopUserProfile(profileResult.value);
      } else {
        console.warn("shop user profile failed", profileResult.reason);
      }

      if (visitorResult.status === "rejected") {
        const error = visitorResult.reason || new Error("访客初始化失败");
        console.warn("visitor init failed", error);
        currentUser.kefuReady = false;
        currentUser.kefuInitError = error.message || "访客初始化失败";
        updateTopUserInfo();
        return [];
      }

      const visitor = visitorResult.value;
      currentUser.memberId = visitor.memberId;
      currentUser.memberNo = visitor.memberNo;
      currentUser.teamId = visitor.teamId;
      currentUser.visitorId = -Math.abs(visitor.memberId);
      currentUser.channelCode = visitor.channelCode || channel;
      currentUser.name = visitor.realName || visitor.nickName || currentUser.name;
      currentUser.shortName = currentUser.name.slice(0, 1) || "访";
      currentUser.vipLevel = visitor.vipName || (visitor.vipLevel ? `VIP${visitor.vipLevel}` : currentUser.vipLevel);
      currentUser.memberName = visitor.channelName || currentUser.memberName;
      updateTopUserInfo();
      currentUser.kefuReady = Boolean(visitor.memberNo && visitor.teamId && visitor.memberId);
      currentUser.kefuInitError = currentUser.kefuReady ? "" : "人工客服访客资料不完整";
      renderOrders();
      if (!currentUser.kefuReady) return [];
      const conversations = await api.listKefuConversations(currentUser.visitorId);
      const activeConversation = (conversations || []).find((item) => item.status !== "closed" && item.toUser?.id > 0);
      if (!activeConversation) return conversations;
      serviceState.seenMessageIds = new Set();
      serviceState.optimisticMessageKeys = new Set();
      resetHumanUploadState();
      serviceState.conversationId = activeConversation.id;
      serviceState.humanActive = true;
      serviceState.currentAgent = activeConversation.toUser;
      updateSessionControls();
      clearRobotHintTimer();
      startAgentReplyWatcher();
      const historyPayload = {
        userId: currentUser.visitorId,
        contactUserId: activeConversation.toUser.id,
        conversationId: activeConversation.id,
        lessMessageId: 0
      };
      try {
        const messages = await api.queryKefuMessages(historyPayload);
        setHumanHistoryContext(conversations, activeConversation, messages);
      } catch (error) {
        // 首次历史查询失败也要建立实时连接，后续历史查询仍可补回消息。
        console.warn("active history failed", error);
      }
      if (isWorkingTime()) {
        kefuSocket.login().catch((error) => console.warn("restore kefu ws failed", error));
      }
      return conversations;
    }

    function getFilteredOrders() {
      const keyword = String(orderSearchInput?.value || "").trim().toLowerCase();
      return chatState.orders.filter((order) => {
        const statusMatched = chatState.orderFilter === "全部" || order.status === chatState.orderFilter;
        const searchText = `${order.id} ${order.title} ${order.merchant || ""} ${order.status} ${order.source || ""}`.toLowerCase();
        const keywordMatched = !keyword || searchText.includes(keyword);
        return statusMatched && keywordMatched;
      });
    }

    function renderOrderCards(orders = getFilteredOrders()) {
      if (!orders.length) {
        orderList.innerHTML = `<div class="order-empty">没有找到匹配的订单</div>`;
        return;
      }

      orderList.innerHTML = orders.map((order) => `
          <button class="drawer-order-card" type="button" data-order-id="${escapeHtml(order.id)}">
            <span class="drawer-order-top">
              <span class="drawer-order-code"><i data-lucide="receipt-text"></i><span>${escapeHtml(order.id)}</span></span>
              <span class="status-badge">${escapeHtml(order.status)}</span>
            </span>
            <span class="drawer-order-title">${escapeHtml(order.title)}</span>
            <span class="drawer-order-merchant">${escapeHtml(order.merchant || "平台自营")}</span>
            <span class="drawer-order-meta">
              <span class="drawer-order-detail">
                <span>${escapeHtml(order.date)}</span>
                <span>${escapeHtml(String(order.quantity || 1))}份</span>
                <span>${escapeHtml(order.source || "微信小程序")}</span>
              </span>
              <span class="drawer-order-amount">${escapeHtml(order.amount)}</span>
            </span>
          </button>
        `).join("");
      iconRefresh();
    }

    function renderOrders() {
      if (!currentUser.memberId) {
        chatState.orders = [];
        renderOrderCards([]);
        return Promise.resolve([]);
      }
      return api.queryOrders({ memberId: currentUser.memberId }).then((orders) => {
        chatState.orders = orders || [];
        renderOrderCards();
        return chatState.orders;
      }).catch((error) => {
        console.warn("queryOrders failed", error);
        chatState.orders = [];
        renderOrderCards([]);
        return [];
      });
    }

    function openOrders() {
      closeEmojiPanel();
      closeUploadModal();
      chatState.orderFilter = "全部";
      if (orderSearchInput) orderSearchInput.value = "";
      orderFilterButtons.forEach((button) => button.classList.toggle("active", button.dataset.orderFilter === "全部"));
      renderOrders();
      helpModal.classList.remove("show");
      helpModal.setAttribute("aria-hidden", "true");
      orderModal.classList.add("show");
      orderModal.setAttribute("aria-hidden", "false");
    }

    function closeOrders(options = {}) {
      const preservePendingAfterOrder = Boolean(options.preservePendingAfterOrder);
      orderModal.classList.remove("show");
      orderModal.setAttribute("aria-hidden", "true");
      if (!preservePendingAfterOrder && !serviceState.humanActive && !serviceState.queued && serviceState.pendingAfterOrder) {
        serviceState.pendingAfterOrder = "";
      }
    }

    function sendOrder(order) {
      lastSelectedOrder = order;
      chatState.orderGuidanceActive = true;
      closeOrders({ preservePendingAfterOrder: true });
      setScreen("entry");
      const renderOrderCard = (footerText) => {
        appendTimelineHtml(userOrderMessageHtml(order, formatClock(), { footerText }));
        iconRefresh();
      };

      if (serviceState.humanActive && serviceState.currentAgent?.id) {
        syncOrderToHuman(order).then(() => {
          renderOrderCard("已同步给人工客服");
          scrollChatBottom();
        }).catch((error) => {
          showToast(error.message || "订单同步失败，请稍后重试");
        });
        return;
      }

      renderOrderCard("黄小西将结合该订单继续答复");
      appendAi(orderSelectionFollowupHtml());
      scrollChatBottom();
      if (serviceState.pendingAfterOrder === "售后服务") {
        serviceState.pendingAfterOrder = "";
        window.setTimeout(() => startHumanTransfer("售后服务", false, { skipInitialOrderSelection: true }), 360);
      }
    }

    function isWorkingTime(date = new Date()) {
      const hour = date.getHours();
      return hour >= kefuConfig.workStart && hour < kefuConfig.workEnd;
    }

    function orderTransferText(order) {
      if (!order) return "";
      return `【订单】${order.title} 单号:${order.id} 商家:${order.merchant || "平台自营"} 日期:${order.date} 数量:${order.quantity || 1} 金额:${order.amount} 状态:${order.status} 来源:${order.source || "微信小程序"}`;
    }

    function syncOrderToHuman(order) {
      if (!order || !serviceState.humanActive || !serviceState.currentAgent?.id) return Promise.resolve(false);
      const content = orderTransferText(order);
      const optimisticKey = `${currentUser.visitorId}|1|${content}`;
      serviceState.optimisticMessageKeys.add(optimisticKey);
      return api.sendHumanMessage({
        version: 1,
        command: 3000,
        content,
        type: 1,
        toUserId: serviceState.currentAgent.id
      }).then(() => {
        startAgentReplyWatcher();
        return true;
      }).catch((error) => {
        serviceState.optimisticMessageKeys.delete(optimisticKey);
        throw error;
      });
    }

    function queueCardHtml(type, state = {}) {
      const position = state.queuePosition || serviceState.queuePosition || 2;
      const total = state.queueTotal || serviceState.queueTotal || 5;
      const wait = Math.ceil((state.estimatedWaitSeconds || serviceState.estimatedWaitSeconds || 120) / 60);
      return `
        <div class="queue-card" data-active-queue-card>
          <div class="queue-top">
            <span>${escapeHtml(type)}排队中</span>
            <span class="tag orange">等待分配</span>
          </div>
          <div class="progress"><span style="width:${Math.max(18, 100 - position * 18)}%"></span></div>
          <div class="queue-stats">
            <div class="queue-stat"><strong>${escapeHtml(position)}</strong><span>当前排位</span></div>
            <div class="queue-stat"><strong>${escapeHtml(total)}</strong><span>队列人数</span></div>
            <div class="queue-stat"><strong>${escapeHtml(wait)}</strong><span>预计分钟</span></div>
          </div>
          <div class="system-note" style="margin:12px auto 0">已等待 <span data-queue-elapsed>0分00秒</span></div>
          <div class="handoff-list">
            <div class="handoff"><i data-lucide="user-round-check"></i><span>正在为您匹配合适的客服，请保持当前页面</span></div>
            <div class="handoff"><i data-lucide="message-square-text"></i><span>${type === "售前咨询" ? "已同步您的咨询类型，客服接入后将继续引导" : "已准备同步订单信息，客服接入后可直接查看"}</span></div>
          </div>
          <div class="service-actions">
            <button class="ghost-btn" type="button" data-cancel-queue><i data-lucide="circle-x"></i>取消排队</button>
            <button class="primary-btn" type="button" data-open-board><i data-lucide="clipboard-pen"></i>留言</button>
          </div>
        </div>
      `;
    }

    function queueCancelConfirmHtml() {
      return `
        <div class="queue-card" data-cancel-queue-card>
          <div class="queue-top">
            <span>确认取消排队？</span>
            <span class="tag orange">需确认</span>
          </div>
          <div class="handoff-list">
            <div class="handoff"><i data-lucide="circle-x"></i><span>取消后将回到黄小西智能客服，当前不会自动重新接入人工</span></div>
            <div class="handoff"><i data-lucide="refresh-cw"></i><span>如仍需人工服务，可稍后再次发起转人工</span></div>
          </div>
          <div class="service-actions">
            <button class="ghost-btn" type="button" data-keep-queue><i data-lucide="message-circle"></i>继续等待</button>
            <button class="primary-btn" type="button" data-confirm-cancel-queue><i data-lucide="check"></i>确认取消</button>
          </div>
        </div>
      `;
    }

    function queueMessageActionHtml() {
      return `
        <div class="queue-message-action" data-queue-message-action>
          <button class="primary-btn" type="button" data-open-board><i data-lucide="clipboard-pen"></i>留言</button>
        </div>
      `;
    }

    function clearQueuePresentation({ removeMessageAction = false } = {}) {
      clearQueueTimer();
      serviceState.queuePosition = 0;
      serviceState.queueTotal = 0;
      serviceState.estimatedWaitSeconds = 0;
      serviceState.queueElapsedSeconds = 0;
      chatTimelineRef.value?.removeContaining("data-active-queue-card");
      chatTimelineRef.value?.removeContaining("data-cancel-queue-card");
      if (removeMessageAction) {
        chatTimelineRef.value?.removeContaining("data-queue-message-action");
      }
    }

    function showQueueMessageAction() {
      chatTimelineRef.value?.removeContaining("data-queue-message-action");
      appendAi(queueMessageActionHtml());
    }

    function connectedServiceHtml(type) {
      const agent = serviceState.currentAgent || { nickname: "客服小王" };
      return `
        <div class="queue-card">
          <div class="queue-top">
            <span>${escapeHtml(type)}已接入</span>
            <span class="tag green">人工在线</span>
          </div>
          <div class="handoff-list">
            <div class="handoff"><i data-lucide="headphones"></i><span>${escapeHtml(formatAgentDisplay(agent))} 已接入，您可以继续在当前页面沟通</span></div>
            <div class="handoff"><i data-lucide="shield-check"></i><span>${type === "售后服务" && lastSelectedOrder ? "已同步所选订单，客服会结合订单状态继续处理" : "已同步本次咨询类型和会话摘要"}</span></div>
          </div>
          <div class="service-actions">
            <button class="ghost-btn" type="button" data-end-session><i data-lucide="log-out"></i>结束会话</button>
            <button class="primary-btn" type="button" data-open-orders><i data-lucide="ticket-check"></i>补充订单</button>
          </div>
        </div>
      `;
    }

    function assignHumanAgent(type, fromQueue = false) {
      serviceState.queued = false;
      serviceState.humanActive = true;
      updateSessionControls();
      clearQueuePresentation({ removeMessageAction: true });
      clearRobotHintTimer();
      resetPostSessionState();
      const assignedAgent = serviceState.currentAgent || {};
      serviceState.currentAgent = {
        id: assignedAgent.id || 456,
        username: assignedAgent.username || "agent01",
        workNo: assignedAgent.workNo || assignedAgent.agentNo || assignedAgent.userWorkNo || assignedAgent.userNo || assignedAgent.id || "",
        nickname: assignedAgent.nickname || (type === "售后服务" ? "售后客服小王" : "客服小王"),
        avatar: assignedAgent.avatar || ""
      };
      if (type === "售前咨询") {
        api.sendHumanMessage({
          version: 1,
          command: 3000,
          content: lastSelectedOrder
            ? "【售前咨询提示】此访客为售前咨询，已补充订单信息，请结合订单和当前问题继续沟通。"
            : "【售前咨询提示】此访客为售前咨询，暂无关联订单，请注意引导沟通。",
          type: 99,
          toUserId: serviceState.currentAgent.id
        });
      }
      if (lastSelectedOrder) {
        api.sendHumanMessage({
          version: 1,
          command: 3000,
          content: orderTransferText(lastSelectedOrder),
          type: 1,
          toUserId: serviceState.currentAgent.id
        });
      }
      appendSystem(fromQueue ? "排队完成，已为您分配人工客服" : "已为您分配人工客服");
      appendAi(connectedServiceHtml(type));
      appendHumanAgentMessage(type === "售后服务" ? "您好，我已看到您同步的订单信息，请继续说明需要处理的问题。" : "您好，我已接入当前会话，请继续说明问题。");
      flushPendingHumanUploads().catch((error) => console.warn("flush pending uploads after assign failed", error));
      startAgentReplyWatcher();
      scrollChatBottom();
    }

    function handleQueueExpired() {
      serviceState.queued = false;
      serviceState.serviceType = "";
      serviceState.pendingAfterOrder = "";
      resetHumanUploadState();
      updateSessionControls();
      clearQueuePresentation();
      kefuSocket.close(true);
      startRobotHintTimer();
      appendSystem("本次排队已超时结束，您可以重新发起人工服务或先留言");
      showQueueMessageAction();
      scrollChatBottom();
    }

    function handleQueuePositionUpdate(position, total) {
      serviceState.queuePosition = Number(position) || serviceState.queuePosition;
      serviceState.queueTotal = Number(total) || serviceState.queueTotal;
      document.querySelectorAll(".queue-card").forEach((card) => {
        const stats = card.querySelectorAll(".queue-stat strong");
        if (stats[0]) stats[0].textContent = serviceState.queuePosition;
        if (stats[1]) stats[1].textContent = serviceState.queueTotal;
      });
    }

    function handleQueueAssigned(agent = {}) {
      serviceState.currentAgent = {
        id: agent.id || 456,
        username: agent.username || "agent01",
        workNo: agent.workNo || agent.agentNo || agent.userWorkNo || agent.userNo || agent.id || "",
        nickname: agent.nickname || "客服小王",
        avatar: agent.avatar || ""
      };
      assignHumanAgent(serviceState.serviceType || "人工服务", true);
    }

    function handleAgentTransferAccepted(agent = {}) {
      const previous = formatAgentDisplay(serviceState.currentAgent);
      serviceState.currentAgent = {
        id: agent.id || 789,
        username: agent.username || "agent02",
        workNo: agent.workNo || agent.agentNo || agent.userWorkNo || agent.userNo || agent.id || "",
        nickname: agent.nickname || "客服小李",
        avatar: agent.avatar || ""
      };
      appendSystem(`已由${previous}转接给${formatAgentDisplay(serviceState.currentAgent)}`);
      scrollChatBottom();
    }

    function normalizeKefuPacket(packet = {}) {
      return {
        ...packet,
        id: packet.id || packet.messageId || packet.message_id,
        type: Number(packet.type ?? 1),
        fromUserId: packet.fromUserId ?? packet.from_user_id,
        content: packet.content || ""
      };
    }

    function isOwnMessageEcho(packet) {
      const key = `${currentUser.visitorId}|${packet.type}|${packet.content}`;
      // 明确来自客服的同文回复不能被访客的乐观发送记录误判为回声。
      if (packet.fromUserId != null && packet.fromUserId !== "") {
        return String(packet.fromUserId) === String(currentUser.visitorId);
      }
      return serviceState.optimisticMessageKeys.has(key);
    }

    function registerUnifiedRealtimeMessage(message = {}) {
      const normalized = {
        ...message,
        timestamp: message.timestamp || Date.now(),
        sequence: ++chatState.unifiedSequence
      };
      normalized.key = normalized.key || unifiedHistoryMessageKey(normalized);
      if (chatState.unifiedHistoryKeys.has(normalized.key)) return false;
      mergeUnifiedHistoryMessages([normalized]);
      return true;
    }

    function handleKefuMessagePacket(rawPacket = {}) {
      const packet = normalizeKefuPacket(rawPacket);
      if (packet.id && (packet.queueExpired || packet.transferType || packet.type === 10001 || packet.status === -1)) {
        if (trackSeenKefuMessage(packet.id)) return;
      }

      if (packet.queueExpired) {
        handleQueueExpired();
        return;
      }
      if (packet.transferType === "QUEUE_POSITION_UPDATE") {
        handleQueuePositionUpdate(packet.transferToAgentId, packet.transferFromAgentId);
        return;
      }
      if (packet.transferType === "QUEUE_ASSIGNED") {
        handleQueueAssigned({
          id: packet.transferToAgentId,
          username: packet.transferToAgentUserName,
          nickname: packet.transferToAgentName,
          avatar: packet.transferToAgentAvatar
        });
        return;
      }
      if (packet.transferType === "ACCEPTED") {
        handleAgentTransferAccepted({
          id: packet.transferToAgentId,
          username: packet.transferToAgentUserName,
          nickname: packet.transferToAgentName,
          avatar: packet.transferToAgentAvatar
        });
        return;
      }
      if (packet.transferType === "SESSION_ENDED") {
        handleServiceSessionEnded(packet.conversationId, packet.content || "会话已结束");
        return;
      }
      if (packet.type === 10001 || packet.status === -1) {
        showToast(packet.content || "消息包含敏感内容，已被拦截");
        return;
      }
      if (packet.type === 99 || !packet.content) return;
      if (isOwnMessageEcho(packet)) return;
      const messageId = packet.messageId || packet.id;
      if (messageId && chatState.unifiedHistoryKeys.has("human:id:" + messageId)) return;
      imageDebug("人工消息接收", { messageId, type: packet.type, conversationId: packet.conversationId });
      registerUnifiedRealtimeMessage({
        source: "human",
        role: packet.type === 3 ? "system" : "agent",
        type: packet.type === 2 ? "image" : (packet.type === 3 ? "system" : "text"),
        content: packet.type === 2 ? packet.content : decodeKefuEmoji(packet.content),
        conversationId: packet.conversationId || serviceState.conversationId,
        messageId: packet.messageId || packet.id,
        timestamp: parseFlexibleDate(packet.createTime)?.getTime() || Date.now(),
        agent: {
          id: packet.fromUserId,
          username: packet.fromUserUserName || packet.fromUserUsername || packet.fromUserAgentNo || packet.fromUserWorkNo,
          nickname: packet.fromUserNickName || "人工客服",
          avatar: packet.fromUserAvatar || ""
        },
        raw: packet
      });
      if (packet.type !== 3) {
        traceAgentRender("socket", [{ role: "agent", messageId }]);
        if (serviceState.humanActive) void nextTick(finishPageInitialization);
      }
      if (packet.type === 3) {
        appendTimelineHtml(systemMessageHtml(packet.content), messageId ? "live:human:id:" + messageId : undefined);
        scrollChatBottom();
        return;
      }
      if (packet.type === 2) {
        clearAgentReplyWatcher();
        appendTimelineHtml(humanAgentImageMessageHtml(
          packet.content,
          packet.createTime ? formatClock(new Date(packet.createTime)) : formatClock(),
          {
            id: packet.fromUserId,
            username: packet.fromUserUserName || packet.fromUserUsername || packet.fromUserAgentNo || packet.fromUserWorkNo,
            nickname: packet.fromUserNickName || "人工客服",
            avatar: packet.fromUserAvatar || ""
          }, messageId
        ), messageId ? "live:human:id:" + messageId : undefined);
        iconRefresh();
        scrollChatBottom();
        return;
      }
      appendHumanAgentMessage(decodeKefuEmoji(packet.content), packet.createTime ? formatClock(new Date(packet.createTime)) : formatClock(), serviceState.currentAgent, messageId);
      scrollChatBottom();
    }

    function handleServiceSessionEnded(conversationId, content = "客服已结束本次会话") {
      serviceState.conversationId = conversationId || serviceState.conversationId || 10001;
      serviceState.humanActive = false;
      serviceState.queued = false;
      serviceState.pendingAfterOrder = "";
      serviceState.pendingHumanUploads = [];
      updateSessionControls();
      serviceState.serviceType = "";
      serviceState.currentAgent = null;
      clearQueuePresentation({ removeMessageAction: true });
      clearAgentReplyWatcher();
      clearRobotHintTimer();
      kefuSocket.close(true);
      appendSystem(content);
      setScreen("rate");
      schedulePostSessionTimers();
      renderRatingStars();
    }

    function startHumanTransfer(type, appendServiceType = true, options = {}) {
      const skipInitialOrderSelection = Boolean(options.skipInitialOrderSelection);
      if (type !== "售后服务") serviceState.pendingAfterOrder = "";
      helpModal.classList.remove("show");
      helpModal.setAttribute("aria-hidden", "true");
      setScreen("entry");
      closeEmojiPanel();
      closeUploadModal();
      if (serviceState.humanActive || serviceState.queued) {
        appendSystem("当前已有人工会话或正在排队，请勿重复转人工");
        scrollChatBottom();
        return;
      }
      if (!currentUser.kefuReady) {
        const hint = currentUser.kefuInitError
          ? `访客身份初始化失败：${currentUser.kefuInitError}`
          : "访客身份尚未初始化完成";
        appendAi(`<div class="bubble">${escapeHtml(hint)}。请使用真实渠道用户进入页面，例如在地址后加 <br>userId=真实用户ID&channel=guikehui。</div>`);
        scrollChatBottom();
        return;
      }
      if (!isWorkingTime()) {
        if (appendServiceType) appendUser(type);
        openMessageBoard(type);
        appendAi(`<div class="bubble">当前人工服务时间为 09:00-18:00。您可以先提交留言，客服会在工作时间继续处理。</div>`);
        scrollChatBottom();
        return;
      }
      if (type === "售后服务" && !lastSelectedOrder && !skipInitialOrderSelection) {
        serviceState.pendingAfterOrder = "售后服务";
        if (appendServiceType) appendUser(type);
        appendAi(`<div class="bubble">售后服务需要先选择一笔咨询订单，我会把订单编号、状态和问题一起同步给人工客服。</div>`);
        scrollChatBottom();
        openOrders();
        return;
      }
      if (appendServiceType) appendUser(type);
      serviceState.serviceType = type;
      serviceState.queued = true;
      updateSessionControls();
      clearQueuePresentation({ removeMessageAction: true });
      resetPostSessionState();
      clearRobotHintTimer();
      api.transferHuman({ type, visitorId: currentUser.visitorId }).then((result) => {
        if (!result.success) throw new Error(result.message || result.msg || result.content || "人工客服登录失败");
        serviceState.conversationId = result.conversationId || serviceState.conversationId || "";
        if (result.queueExpired) {
          handleQueueExpired();
          return;
        }
        if (result.contact?.id) {
          serviceState.queued = false;
          serviceState.currentAgent = result.contact;
          assignHumanAgent(type, false);
          return;
        }
        if (result.queued) {
          serviceState.queued = true;
          updateSessionControls();
          serviceState.queuePosition = result.queuePosition || 1;
          serviceState.queueTotal = result.queueTotal || 1;
          serviceState.estimatedWaitSeconds = result.estimatedWaitSeconds || 0;
          appendAi(`<div class="bubble">已进入人工客服流程，正在为您分配客服。</div>${queueCardHtml(type, result)}`);
          startQueueTimer();
          scrollChatBottom();
          return;
        }
        serviceState.queued = false;
        serviceState.humanActive = true;
        updateSessionControls();
        appendSystem("您的咨询已提交，平台客服将尽快为您服务，请耐心等待");
        startAgentReplyWatcher();
        scrollChatBottom();
      }).catch((error) => {
        serviceState.queued = false;
        serviceState.serviceType = "";
        resetHumanUploadState();
        updateSessionControls();
        clearQueuePresentation();
        kefuSocket.close(true);
        startRobotHintTimer();
        appendSystem(error.message || "转人工失败，请稍后再试");
        showQueueMessageAction();
        scrollChatBottom();
      });
    }

    function requestCancelQueue() {
      if (chatList.querySelector("[data-cancel-queue-card]")) {
        scrollChatBottom();
        return;
      }
      appendAi(queueCancelConfirmHtml());
      scrollChatBottom();
    }

    function keepQueue() {
      chatTimelineRef.value?.removeContaining("data-cancel-queue-card");
      appendSystem("已继续排队，请保持当前页面");
      scrollChatBottom();
    }

    function cancelQueue() {
      const confirmButton = chatList.querySelector("[data-confirm-cancel-queue]");
      if (confirmButton) {
        confirmButton.disabled = true;
        confirmButton.innerHTML = '<i data-lucide="loader-circle"></i>取消中';
        iconRefresh();
      }
      api.leaveQueue().then(() => {
        if (serviceState.humanActive) {
          showToast("人工客服已接入，无需取消排队");
          return;
        }
        serviceState.queued = false;
        serviceState.serviceType = "";
        serviceState.pendingAfterOrder = "";
        resetHumanUploadState();
        updateSessionControls();
        clearQueuePresentation();
        kefuSocket.close(true);
        startRobotHintTimer();
        appendSystem("已取消排队，不会自动重连人工客服");
        showQueueMessageAction();
        scrollChatBottom();
      }).catch((error) => {
        if (confirmButton) {
          confirmButton.disabled = false;
          confirmButton.innerHTML = '<i data-lucide="check"></i>确认取消';
          iconRefresh();
        }
        showToast(error.message || "取消排队失败，请稍后重试");
      });
    }

    function endActiveSession() {
      if (!serviceState.humanActive) {
        updateSessionControls();
        return;
      }
      const conversationId = serviceState.conversationId || 10001;
      setEndSessionPending(true);
      api.endSession(conversationId).then((result) => {
        handleServiceSessionEnded(result.conversationId || conversationId, "您已主动结束本次会话，感谢您的咨询！如有需要可重新发起咨询。");
      }).catch((error) => {
        showToast(error.message || "结束会话失败，请稍后重试");
      }).finally(() => {
        setEndSessionPending(false);
      });
    }

    function openMessageBoard(type = "") {
      closeEmojiPanel();
      closeUploadModal();
      helpModal.classList.remove("show");
      helpModal.setAttribute("aria-hidden", "true");
      messageBoardModal.classList.add("show");
      messageBoardModal.setAttribute("aria-hidden", "false");
      if (boardName) boardName.value = currentUser.name || "";
      if (boardPhone) boardPhone.value = currentUser.phone || "";
      if (type) boardContent.value = `${type}：`;
    }

    function closeMessageBoard() {
      messageBoardModal.classList.remove("show");
      messageBoardModal.setAttribute("aria-hidden", "true");
    }

    function submitMessageBoard() {
      const phone = boardPhone.value.trim();
      const content = boardContent.value.trim();
      if (!phone || !content) {
        showToast("请填写手机号和留言内容");
        return;
      }
      api.checkMessageDuplicate(phone)
        .then((duplicated) => {
          if (duplicated) throw new Error("已有待处理留言");
          return boardImageFile ? api.uploadChatImage(boardImageFile) : null;
        })
        .then((image) => api.submitMessageBoard({
          name: boardName.value.trim() || currentUser.name,
          phone,
          orderNo: lastSelectedOrder?.id || "",
          content,
          images: image?.url || "",
          memberId: currentUser.memberId,
          memberNo: currentUser.memberNo
        }))
        .then(() => {
          closeMessageBoard();
          appendSystem("留言已提交，客服将在工作时间处理");
          boardImageFile = null;
          boardImageHint.textContent = "可选上传 1 张问题截图，单张不超过 10MB";
          scrollChatBottom();
        })
        .catch((error) => showToast(error.message || "留言提交失败"));
    }

    function renderRatingStars() {
      document.querySelectorAll("[data-rating-star]").forEach((button) => {
        button.classList.toggle("active", Number(button.dataset.ratingStar) <= serviceState.rating);
      });
      iconRefresh();
    }

    function setRatingSubmitting(submitting) {
      serviceState.ratingSubmitting = submitting;
      const submitButton = document.querySelector("[data-submit-rating]");
      if (!submitButton) return;
      submitButton.disabled = submitting;
      submitButton.innerHTML = submitting
        ? '<i data-lucide="loader-circle"></i>提交中'
        : '<i data-lucide="star"></i>提交评价';
      iconRefresh();
    }

    function isEvaluateIdempotentError(error) {
      const message = String(error?.message || "");
      return message.includes("已完成评价") || message.includes("请勿重复提交");
    }

    function completeRatingSubmit() {
      serviceState.ratingSubmitted = true;
      clearPostSessionTimers();
      setRatingSubmitting(false);
      showToast("感谢您的评价");
      setScreen("entry");
      appendSystem("评价已提交，感谢您的反馈");
      startRobotHintTimer();
      scrollChatBottom();
    }

    function submitRating() {
      if (serviceState.ratingSubmitting) return;
      if (serviceState.ratingSubmitted) {
        completeRatingSubmit();
        return;
      }
      const conversationId = serviceState.conversationId || 10001;
      setRatingSubmitting(true);
      api.createEvaluate(conversationId)
        .catch((error) => {
          console.warn("create evaluate failed, continue submit", error);
          return null;
        })
        .then(() => api.submitEvaluate({
          bindId: conversationId,
          customerId: currentUser.visitorId,
          rating: serviceState.rating,
          content: ratingText.value.trim()
        }))
        .then(() => {
          completeRatingSubmit();
        })
        .catch((error) => {
          if (isEvaluateIdempotentError(error)) {
            completeRatingSubmit();
            return;
          }
          console.warn("submit evaluate failed", error);
          setRatingSubmitting(false);
          showToast(error.message || "评价提交失败，请稍后重试");
        });
    }

    function sendHumanTextMessage(text) {
      api.moderateText(text).then((result) => {
        if (!result.pass) {
          showToast(result.reason || "内容未通过审核");
          return;
        }
        appendUser(text);
        // Render the customer's optimistic message before waiting for the
        // socket acknowledgement, then immediately keep it in view.
        scrollChatBottom();
        const optimisticKey = `${currentUser.visitorId}|1|${text}`;
        serviceState.optimisticMessageKeys.add(optimisticKey);
        registerUnifiedRealtimeMessage({
          source: "human",
          role: "user",
          type: "text",
          content: text,
          conversationId: serviceState.conversationId,
          key: `human:optimistic:${optimisticKey}`
        });
        return ensureKefuSocketReady().then(() => api.sendHumanMessage({
          version: 1,
          command: 3000,
          content: encodeKefuEmoji(text),
          type: 1,
          toUserId: serviceState.currentAgent?.id
        }));
      }).then((sent) => {
        if (!sent) return;
        startAgentReplyWatcher();
        scrollChatBottom();
      });
    }

    function openHelp(type, appendServiceType = true) {
      startHumanTransfer(type, appendServiceType);
    }

    function legacyOpenHelp(type, appendServiceType = true) {
      helpModal.classList.remove("show");
      helpModal.setAttribute("aria-hidden", "true");
      setScreen("entry");
      if (appendServiceType) appendUser(type);
      appendAi(`
        <div class="bubble">好的，正在为您接入人工客服。</div>
        <div class="queue-card">
          <div class="queue-top">
            <span>${type}接入中</span>
            <span class="tag green">已接入</span>
          </div>
          <div class="progress"><span></span></div>
          <div class="handoff-list">
            <div class="handoff"><i data-lucide="message-square-text"></i><span>已同步本次会话摘要和用户问题</span></div>
            <div class="handoff"><i data-lucide="ticket-check"></i><span>如已选择订单，将同步订单编号和订单状态</span></div>
            <div class="handoff"><i data-lucide="user-round-check"></i><span>人工客服已接入，可继续在当前会话沟通</span></div>
          </div>
        </div>
        <div class="bubble">您好，我是人工客服，已看到您刚才选择的服务类型，我继续为您处理。</div>
      `);
      api.transferHuman({ type, context: "current_chat" });
      scrollChatBottom();
    }

    function sendCurrentInput() {
      if (serviceState.humanActive) {
        const value = chatInput.value.trim();
        if (!value) return;
        chatInput.value = "";
        sendHumanTextMessage(value);
        return;
      }
      if (chatState.aiStreaming) {
        stopAiStreaming();
        return;
      }
      const value = chatInput.value.trim();
      if (!value) return;
      chatInput.value = "";
      if (serviceState.queued) {
        appendSystem("正在排队中，如需发送消息请等待人工客服接入");
        scrollChatBottom();
        return;
      }
      submitQuestion(value);
    }

    // 诊断仅保留 ID、尺寸和交集，不记录消息正文、图片地址或会员信息。
    function traceAgentRender(source, messages) {
      const agents = messages.filter(message => message.role === "agent");
      if (!agents.length) return;
      const messageId = agents[agents.length - 1].messageId;
      void nextTick(() => requestAnimationFrame(() => {
        if (!chatList.isConnected) return;
        const bubble = messageId
          ? chatList.querySelector(`[data-agent-message-id="${CSS.escape(String(messageId))}"] .bubble`)
          : [...chatList.querySelectorAll(".human-agent .bubble")].pop();
        const rect = bubble?.getBoundingClientRect();
        const viewport = chatScrollViewport.getBoundingClientRect();
        imageDebug("人工消息渲染", {
          source, messageId, count: agents.length, mounted: Boolean(bubble),
          width: rect?.width || 0, height: rect?.height || 0,
          viewportHeight: viewport.height, scrollTop: chatScrollViewport.scrollTop,
          visibleHeight: rect ? Math.max(0, Math.min(rect.bottom, viewport.bottom) - Math.max(rect.top, viewport.top)) : 0
        });
      }));
    }

    async function syncMissingAgentMessages(source) {
      const { conversationId, currentAgent } = serviceState;
      if (!serviceState.humanActive || !conversationId || !currentAgent?.id) return;
      try {
        const messages = await api.queryKefuMessages({
          userId: currentUser.visitorId, contactUserId: currentAgent.id, conversationId, lessMessageId: 0
        });
        if (!serviceState.humanActive || serviceState.conversationId !== conversationId ||
            serviceState.currentAgent?.id !== currentAgent.id) return;
        const history = normalizeHumanHistoryMessages(messages, { id: conversationId });
        const timeline = chatTimelineRef.value;
        if (!timeline) return;
        const entries = [...timeline.entries];
        const positions = new Map(entries.map((entry, index) => [entry.key, index]));
        const added = [];
        // 同步期间可能已有更新的推送到达。按服务端顺序把漏掉的回复插到下一条已显示的消息前。
        let index = entries.length;
        for (const message of history.reverse()) {
          if (Number(message.raw?.type) === 99) continue;
          const key = unifiedHistoryMessageKey(message);
          const liveKey = "live:" + key;
          const historyKey = "message:" + key;
          const existing = positions.get(liveKey) ?? positions.get(historyKey);
          if (existing !== undefined) {
            index = Math.min(index, existing);
            continue;
          }
          if (message.role === "user") continue;
          added.push(message);
          positions.set(liveKey, index);
          entries.splice(index, 0, { key: liveKey, html: renderUnifiedHistoryMessage(message) });
        }
        imageDebug("人工消息补查", { source, conversationId, received: history.length, added: added.length });
        if (added.some(item => item.role === "agent")) clearAgentReplyWatcher();
        if (added.length) {
          added.reverse();
          mergeUnifiedHistoryMessages(added);
          timeline.replace(entries);
          updateHistoryToggleText();
          void nextTick(finishPageInitialization);
          iconRefresh();
          scrollChatBottom();
          traceAgentRender(source, added);
        }
      } catch (error) {
        console.warn("restore active chat messages failed", error);
      }
    }

    async function restoreActiveChatToLatest() {
      if (!serviceState.humanActive) return;
      setScreen("entry");
      await syncMissingAgentMessages("pageshow");
      scrollChatBottom();
    }

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-back]")) {
        const current = document.querySelector(".screen.active")?.dataset.panel;
        if (current && current !== "entry") setScreen("entry");
        else navigateBackFromKefu();
        return;
      }

      const screenTarget = event.target.closest("[data-screen]");
      if (screenTarget) {
        setScreen(screenTarget.dataset.screen);
      }

      const promptTarget = event.target.closest("[data-prompt]");
      if (promptTarget) sendPrompt(promptTarget.dataset.prompt);

      const clarifyTarget = event.target.closest("[data-clarify]");
      if (clarifyTarget) clarifyIntent(clarifyTarget.dataset.clarify);

      if (event.target.closest("[data-toggle-history]")) {
        enableHistoryInChat();
      }

      if (event.target.closest("[data-toggle-top-menu]")) {
        toggleTopMenu();
        return;
      }

      const ratingTarget = event.target.closest("[data-rating-star]");
      if (ratingTarget) {
        serviceState.rating = Number(ratingTarget.dataset.ratingStar) || 5;
        renderRatingStars();
      }

      if (event.target.closest("[data-submit-rating]")) {
        submitRating();
      }

      if (event.target.closest("[data-open-survey]")) {
        api.openSurvey();
      }

      if (event.target.closest("[data-cancel-queue]")) {
        requestCancelQueue();
      }

      if (event.target.closest("[data-keep-queue]")) {
        keepQueue();
      }

      if (event.target.closest("[data-confirm-cancel-queue]")) {
        cancelQueue();
      }

      if (event.target.closest("[data-end-session]")) {
        endActiveSession();
      }

      if (event.target.closest("[data-open-board]")) {
        openMessageBoard(serviceState.serviceType);
      }

      const orderConsultTarget = event.target.closest("[data-order-consult]");
      if (orderConsultTarget) {
        startOrderConsultationFlow({ source: orderConsultTarget.dataset.orderConsult || "inline" });
        return;
      }

      const helpCard = event.target.closest("[data-help]");
      if (helpCard) {
        helpModal.classList.add("show");
        helpModal.setAttribute("aria-hidden", "false");
      }

      if (event.target.closest("[data-open-itinerary]")) {
        void openItineraryListRoute();
        return;
      }

      if (event.target.closest("[data-open-orders]")) {
        openOrders();
      }

      if (event.target.closest("[data-open-help]")) {
        closeEmojiPanel();
        closeUploadModal();
        helpModal.classList.add("show");
        helpModal.setAttribute("aria-hidden", "false");
      }

      if (event.target.closest("[data-open-emoji]")) {
        toggleEmojiPanel();
        return;
      }

      const emojiTarget = event.target.closest("[data-emoji]");
      if (emojiTarget) {
        insertEmoji(emojiTarget.dataset.emoji || emojiTarget.textContent.trim());
        closeEmojiPanel();
        return;
      }

      if (event.target.closest("[data-open-attach]")) {
        openUploadModal();
        return;
      }

      if (event.target.closest("[data-close-upload]") || event.target === uploadModal) {
        closeUploadModal();
      }

      if (event.target.closest("[data-close-board]") || event.target === messageBoardModal) {
        closeMessageBoard();
      }

      if (event.target.closest("[data-submit-board]")) {
        submitMessageBoard();
      }

      if (event.target.closest("[data-board-upload]")) {
        openNativeFilePicker(fileInput);
      }

      if (event.target.closest("[data-close-help]") || event.target === helpModal) {
        helpModal.classList.remove("show");
        helpModal.setAttribute("aria-hidden", "true");
      }

      if (event.target.closest("[data-close-orders]") || event.target === orderModal) {
        closeOrders();
      }

      const orderFilterTarget = event.target.closest("[data-order-filter]");
      if (orderFilterTarget) {
        chatState.orderFilter = orderFilterTarget.dataset.orderFilter;
        orderFilterButtons.forEach((button) => button.classList.toggle("active", button === orderFilterTarget));
        renderOrderCards();
      }

      const transferTarget = event.target.closest("[data-transfer-type]");
      if (transferTarget) openHelp(transferTarget.dataset.transferType);

      const orderTarget = event.target.closest("[data-order-id]");
      if (orderTarget) {
        const orderSource = chatState.orders.length ? chatState.orders : mockOrders;
        const order = orderSource.find((item) => item.id === orderTarget.dataset.orderId);
        if (order) sendOrder(order);
      }

      const productTarget = event.target.closest("[data-product-id]");
      if (productTarget) api.openProductDetail(productTarget.dataset.productId);

      if (!event.target.closest("#emojiPanel") && !event.target.closest("[data-open-emoji]")) {
        closeEmojiPanel();
      }
    });

    chatList.addEventListener("click", (event) => {
      const entityLink = event.target.closest("[data-mainqa-record]");
      if (entityLink) {
        let record = null;
        try { record = JSON.parse(decodeURIComponent(entityLink.dataset.mainqaRecord || "")); } catch { /* invalid card payload */ }
        if (!record) return;
        const target = mainQaRecordTarget(record);
        event.preventDefault();
        // 客服页固定为 GKH 环境：与 utils.js 的 goGzwlDetailPage 一样，统一调用小程序跳转。
        if (target.miniPath) navigateToGkhMiniProgram(target.miniPath, { source: "chat-record-link", record });
        return;
      }
      const mainQaQuestion = event.target.closest("[data-mainqa-question]");
      if (mainQaQuestion) {
        const question = mainQaQuestion.dataset.mainqaQuestion || "";
        if (question) sendPrompt(question);
        return;
      }
      const planButton = event.target.closest("[data-mainqa-generate-plan]");
      if (planButton) {
        const message = planButton.closest(".message");
        const names = [...(message?.querySelectorAll('input[type="checkbox"]:checked') || [])]
          .map((input) => input.value).filter(Boolean);
        if (!names.length) { showToast("请先选择至少一个目的地或景点"); return; }
        const isCity = Boolean(message?.querySelector(".mainqa-city-card"));
        const tool = isCity
          ? { travel_itinerary_planning: { title: "", type: "", detail: { args_templete: { trip_info: { destination_choosed: names.map((name) => ({ shortName: name })) } } } } }
          : { travel_itinerary_planning: { title: "", type: "", detail: { args_templete: { scenic_spots: { optional_stops_choosed: names.map((name) => ({ scenicSpotAlias: name })) } } } } };
        submitQuestion(`${names.join("、")}路线规划`, "mainqa_card", { tool });
        return;
      }
      const routeAction = event.target.closest("[data-mainqa-route]");
      if (routeAction) {
        const action = routeAction.dataset.mainqaRoute;
        const itineraryContext = getMainQaItineraryContext(routeAction);
        if (action === "collect") collectMainQaItinerary(routeAction, itineraryContext);
        else if (action === "buy") showToast("已为您准备行程商品，请在详情页继续购买");
        else if (action === "view") {
          if (!itineraryContext) showToast("行程规划数据暂不可用，请重新生成");
          else void openItineraryDetailRoute("preview", buildItineraryCollectPayload(itineraryContext));
        }
        else showToast("行程总览已展示在当前回答中");
        return;
      }
      const copyButton = event.target.closest("[data-mainqa-copy]");
      if (copyButton) {
        const text = copyButton.closest(".mainqa-answer")?.querySelector(".mainqa-text")?.innerText || "";
        navigator.clipboard?.writeText(text).then(() => showToast("答案已复制"), () => showToast("复制失败，请长按文本复制"));
        return;
      }
      const feedbackButton = event.target.closest("[data-mainqa-feedback]");
      if (feedbackButton) { showToast(feedbackButton.dataset.mainqaFeedback === "up" ? "感谢您的反馈" : "已记录您的反馈"); return; }
      const retryButton = event.target.closest("[data-image-upload-retry]");
      if (retryButton) {
        const uploadId = retryButton.dataset.uploadId || retryButton.closest("[data-upload-id]")?.dataset.uploadId;
        if (uploadId) {
          retryHumanImageUpload(uploadId).catch((error) => {
            console.warn("retry human image upload failed", error);
            showToast(error.message || "图片发送失败，请稍后重试");
          });
        }
        return;
      }
      const image = event.target.closest(".chat-image");
      if (!image) return;
      openImagePreview(image);
    });

    chatList.addEventListener("error", (event) => {
      const image = event.target?.closest?.("img.chat-image");
      if (!image) return;
      const fallbackUrl = image.dataset.imageFallbackSrc;
      imageDebug("图片加载失败", { src: image.currentSrc || image.src, fallbackUrl });
      if (fallbackUrl && image.src !== fallbackUrl) {
        image.dataset.imageFallbackSrc = "";
        image.src = fallbackUrl;
      }
    }, true);

    chatList.addEventListener("load", (event) => {
      const image = event.target?.closest?.("img.chat-image");
      if (!image) return;
      imageDebug("图片加载成功", {
        src: image.currentSrc || image.src,
        width: image.naturalWidth,
        height: image.naturalHeight
      });
    }, true);

    imagePreview?.addEventListener("click", (event) => {
      if (event.target === imagePreview || event.target.closest("[data-close-image-preview]")) {
        closeImagePreview();
      }
    });

    imagePreviewImage?.addEventListener("load", () => resetImagePreviewGesture());

    imagePreviewImage?.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      imagePreviewImage.setPointerCapture?.(event.pointerId);
      imagePreviewPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      imagePreviewGesture.moved = false;
      if (imagePreviewPointers.size === 1) {
        imagePreviewGesture.dragPointerId = event.pointerId;
        imagePreviewGesture.dragStartX = event.clientX;
        imagePreviewGesture.dragStartY = event.clientY;
        imagePreviewGesture.startTranslateX = imagePreviewGesture.translateX;
        imagePreviewGesture.startTranslateY = imagePreviewGesture.translateY;
      } else if (imagePreviewPointers.size === 2) {
        startImagePreviewPinch();
      }
    });

    imagePreviewImage?.addEventListener("pointermove", (event) => {
      if (!imagePreviewPointers.has(event.pointerId)) return;
      event.preventDefault();
      imagePreviewPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (imagePreviewPointers.size >= 2) {
        const [first, second] = imagePreviewPointerPair();
        const distance = pointerDistance(first, second);
        const center = pointerCenter(first, second);
        if (!imagePreviewGesture.startDistance) startImagePreviewPinch();
        const nextScale = clamp(
          imagePreviewGesture.startScale * distance / imagePreviewGesture.startDistance,
          IMAGE_PREVIEW_MIN_SCALE,
          IMAGE_PREVIEW_MAX_SCALE,
        );
        const scaleRatio = nextScale / imagePreviewGesture.startScale;
        const previewRect = imagePreview.getBoundingClientRect();
        const previewCenterX = previewRect.left + previewRect.width / 2;
        const previewCenterY = previewRect.top + previewRect.height / 2;
        const anchoredX = imagePreviewGesture.startCenterX - previewCenterX - imagePreviewGesture.startTranslateX;
        const anchoredY = imagePreviewGesture.startCenterY - previewCenterY - imagePreviewGesture.startTranslateY;
        applyImagePreviewTransform({
          scale: nextScale,
          translateX: imagePreviewGesture.startTranslateX
            + (center.x - imagePreviewGesture.startCenterX)
            - anchoredX * (scaleRatio - 1),
          translateY: imagePreviewGesture.startTranslateY
            + (center.y - imagePreviewGesture.startCenterY)
            - anchoredY * (scaleRatio - 1),
        });
        imagePreviewGesture.moved = true;
        return;
      }
      if (imagePreviewGesture.scale <= IMAGE_PREVIEW_MIN_SCALE || imagePreviewGesture.dragPointerId !== event.pointerId) return;
      const deltaX = event.clientX - imagePreviewGesture.dragStartX;
      const deltaY = event.clientY - imagePreviewGesture.dragStartY;
      if (Math.hypot(deltaX, deltaY) > 4) imagePreviewGesture.moved = true;
      imagePreviewImage.classList.add("dragging");
      applyImagePreviewTransform({
        scale: imagePreviewGesture.scale,
        translateX: imagePreviewGesture.startTranslateX + deltaX,
        translateY: imagePreviewGesture.startTranslateY + deltaY,
      });
    });

    imagePreviewImage?.addEventListener("pointerup", finishImagePreviewPointer);
    imagePreviewImage?.addEventListener("pointercancel", finishImagePreviewPointer);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && imagePreview?.classList.contains("open")) {
        closeImagePreview();
      }
    });

    window.addEventListener("popstate", () => {
      if (imagePreview?.classList.contains("open")) {
        closeImagePreview({ fromPopState: true });
        return;
      }
      // 顶部返回按钮由页面负责动画；iOS 左滑返回已有系统交互动画，
      // 此时只同步路由，避免 popstate 后再播放一次造成双重过渡和闪屏。
      if (itineraryHistoryBackPending) {
        itineraryHistoryBackPending = false;
        if (itineraryRouteRenderedBeforePop) {
          itineraryRouteRenderedBeforePop = false;
        } else {
          void runItineraryRouteTransition("back", (fullTransition) => (
            syncItineraryRoute(fullTransition ? "none" : "back")
          ));
        }
      } else {
        itineraryRouteRenderedBeforePop = false;
        itineraryRouteTransitionId += 1;
        clearItineraryRouteTransition();
        void syncItineraryRoute("none");
      }
    });

    window.addEventListener("resize", () => {
      if (!imagePreview?.classList.contains("open")) return;
      applyImagePreviewTransform(imagePreviewGesture);
    });

    sendButton.addEventListener("click", sendCurrentInput);

    orderSearchInput?.addEventListener("input", () => renderOrderCards());

    let latestNativeAttachmentFingerprint = "";
    let latestNativeAttachmentAt = 0;

    function handleNativeAttachmentEvent(input, type, eventType) {
      const file = input?.files?.[0];
      imageDebug(`文件选择器${eventType}事件`, {
        source: type,
        hasFile: Boolean(file),
        name: file?.name || "",
        fileType: file?.type || "",
        size: file?.size || 0
      });
      if (!file) return;
      // Android WebView 可能先触发 input、再触发 change；同一个文件只处理一次。
      const fingerprint = `${type}|${file.name || ""}|${file.size || 0}|${file.lastModified || 0}`;
      const now = Date.now();
      if (fingerprint === latestNativeAttachmentFingerprint && now - latestNativeAttachmentAt < 1500) {
        imageDebug("文件选择器重复事件已忽略", { source: type, eventType, fingerprint });
        return;
      }
      latestNativeAttachmentFingerprint = fingerprint;
      latestNativeAttachmentAt = now;
      handleAttachmentSelected(file, type).catch((error) => {
        imageDebug("处理选择图片时发生异常", { source: type, error: error?.message || String(error) });
      });
    }

    [
      [photoInput, "photo"],
      [fileInput, "file"]
    ].forEach(([input, type]) => {
      input?.addEventListener("click", () => imageDebug("文件选择器click事件", { source: type }));
      input?.addEventListener("input", () => handleNativeAttachmentEvent(input, type, "input"));
      input?.addEventListener("change", () => handleNativeAttachmentEvent(input, type, "change"));
      input?.addEventListener("cancel", () => imageDebug("文件选择器cancel事件", { source: type }));
    });

    function suspendStreamingAutoFollow() {
      if (chatState.aiStreaming || chatState.aiStreamRenderer) {
        streamingAutoFollowEnabled = false;
      }
    }

    // 仅观察用户是否开始操作，不取消原生事件。用户一碰聊天区，本次流式
    // 回答就停止自动贴底，避免每个吐字帧把滚动位置抢回去。
    chatScrollViewport.addEventListener("touchstart", suspendStreamingAutoFollow, { passive: true });
    chatScrollViewport.addEventListener("pointerdown", suspendStreamingAutoFollow, { passive: true });
    chatScrollViewport.addEventListener("wheel", suspendStreamingAutoFollow, { passive: true });

    chatInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        sendCurrentInput();
      }
    });

    (() => {
      installChatViewport();
      updateTopUserInfo();
      renderOrders();
      initializeVisitorSession()
        .catch((error) => {
          console.warn("initialize visitor session failed", error);
          return [];
        })
        .then((kefuConversations) => loadUnifiedRecentHistory(kefuConversations || []))
        .catch((error) => console.warn("load unified recent history failed", error))
        // 无论登录或历史接口是否失败，页面都必须从加载态恢复，保留既有兜底首条消息。
        .finally(() => nextTick(finishPageInitialization));
      renderRatingStars();
      updateSessionControls();
      if (!serviceState.humanActive && !serviceState.queued) startRobotHintTimer();
      window.handleKefuMessagePacket = handleKefuMessagePacket;
      iconRefresh();
      void syncItineraryRoute();
    })();

    // Returning from the host app can restore this page from its back/forward
    // cache. Refresh the active conversation and always resume at its newest
    // message instead of retaining the earlier scroll position.
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) restoreActiveChatToLatest();
      if (event.persisted) void syncItineraryRoute();
    });

});

onBeforeUnmount(() => {
  disposeChatViewport();
  document.body.classList.remove("human-chat-active");
});
</script>
