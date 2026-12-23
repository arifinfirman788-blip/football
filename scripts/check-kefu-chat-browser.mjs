// Run after npm run build. All network and WebSocket calls use local fixtures.
import { readFile, mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

function mockServices() {
  if (location.search.includes('mode=idle')) {
    const timer = window.setTimeout.bind(window)
    window.setTimeout = (fn, ms, ...args) => timer(fn, ms === 90000 ? 350 : ms, ...args)
  }
  Date.prototype.getHours = () => 12
  const message = (id, content) => ({ id, content, fromUserId: 8, type: 1,
    conversationId: 9, createTime: 1700000000000 + 1000 * id })
  const history = Array.from({length: 12}, (_, i) => message(i + 1, '人工回复' + i))
  const json = data => new Response(JSON.stringify({ code: 200, data }))
  const aiMode = location.search.includes('mode=ai')
  let pulls = 0
  window.fetch = async url => {
    url = String(url)
    if (location.search.includes('mode=idle') && url.includes('/conversation')) return json([])
    if (url.includes('loginByUserId')) return json({memberId: 7, memberNo: 'fixture', teamId: 1})
    if (url.includes('/conversation/list/')) return json([{id: 9, status: aiMode ? 'closed' : 'active', toUser: {id: 8}}])
    if (url.includes('/message/list')) {
      pulls++
      if (pulls === 4) history.push(message(19, '页面恢复[西瓜]'))
      if (pulls === 2) history.push(message(13, '登录补查'))
      if (pulls === 3) {
        history.push(message(14, '实时回复14'), message(15, '重连补查'))
        history.push({...message(20, '补回较早的消息'), createTime:1700000013500})
      }
      return json(history)
    }
    if (url.includes('/conversations?')) {
      await new Promise(resolve => { window.releaseAI = resolve })
      return json([{id: 'ai-1'}])
    }
    if (url.includes('/messages?')) return json([{id: 'a', query:'早期问答', answer:'早期回答', created_at: 1690000000}])
    if (url.includes('/moderation/check')) return json({pass:true})
    if (url.includes('/chat-messages')) {
      const event = {event:'message',answer:'线路介绍'.repeat(120)}
      return new Response('data: ' + JSON.stringify(event) + '\n\n')
    }
    if (url.includes('/order/list')) return json([])
    return json({accessToken: 'fixture', loginUserId: 'fixture'})
  }
  window.WebSocket = class {
    static OPEN = 1
    constructor() {
      window.testSocket = this
      this.readyState = 0
      setTimeout(() => { this.readyState = 1; this.onopen() }, 1)
    }
    send(packet) {
      if (new DataView(packet).getInt16(6) !== 2000) return
      const buf = new TextEncoder().encode(JSON.stringify({command:2001, conversationId:9, success:true}))
      const data = new ArrayBuffer(12 + buf.length)
      const view = new DataView(data)
      view.setInt32(0, 0x12345678)
      view.setInt32(8, buf.length)
      new Uint8Array(data, 12).set(buf)
      this.onmessage({data})
    }
    close() { this.readyState = 3; this.onclose() }
  }
  window.receive = id => window.handleKefuMessagePacket(message(id, '实时回复' + id))
}

async function verify() {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
  const check = (v, name) => { if (!v) throw Error(name) }
  try {
    const viewport = document.querySelector('#chatScrollViewport')
    const list = document.querySelector('#chatList')
    const bottom = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop < 2
    const agent = id => list.querySelector('[data-agent-message-id="' + id + '"] .bubble')
    await wait(200)
    check(document.querySelector('#pageInitLoading').classList.contains('is-hidden'), 'AI blocks chat')
    if (location.search.includes('mode=idle')) {
      const welcome = list.querySelector('.bubble')
      const y = welcome.getBoundingClientRect().top
      await wait(350)
      check(list.innerText.includes('仍需帮助') && welcome.isConnected && welcome.getBoundingClientRect().top === y, 'idle welcome shifted')
      parent.document.body.dataset.result = 'passed'
      return
    }
    const headerIcon = document.querySelector('[data-back] svg')
    if (location.search.includes('mode=ai')) {
      check(agent(12) && bottom(), 'closed history')
      window.releaseAI()
      await wait(100)
      // Chrome 虚拟时间不会推进原生平滑滚动，记录目标并同步执行相同的滚动距离。
      const targets = []
      const scroll = viewport.scrollTo.bind(viewport)
      viewport.scrollTo = options => {
        targets.push(options)
        scroll({...options, behavior: 'instant'})
      }
      document.querySelector('#chatInput').value = '介绍一下周末出行线路'
      document.querySelector('.send').click()
      await wait(700)
      const turn = list.querySelector('.qa-turn')
      check(turn && turn.innerText.includes('周末出行'), 'AI turn')
      for (const animation of turn.getAnimations()) animation.finish()
      check(targets.length === 1 && targets[0].behavior === 'smooth', 'single smooth alignment')
      await wait(100)
      check(Math.abs(turn.getBoundingClientRect().top - viewport.getBoundingClientRect().top - 12) < 3, ['AI turn alignment',turn.offsetTop,viewport.scrollTop,turn.getBoundingClientRect().top-viewport.getBoundingClientRect().top,viewport.scrollHeight,viewport.clientHeight].join(' '))
      parent.document.body.dataset.result = 'passed'
      return
    }
    check(agent(12) && agent(13) && bottom(), 'login history')
    check(getComputedStyle(agent(13)).backdropFilter === 'none', 'bubble filter')
    window.receive(13)
    window.receive(14)
    window.receive(14)
    await wait(50)
    check(agent(14) && bottom(), 'socket follow')
    viewport.scrollTop = 60
    viewport.dispatchEvent(new Event('scroll'))
    const y = agent(1).getBoundingClientRect().top
    window.releaseAI()
    await wait(100)
    check(list.innerText.includes('早期回答'), 'AI history')
    check(headerIcon && headerIcon === document.querySelector('[data-back] svg'), 'header icon replaced')
    check(Math.abs(agent(1).getBoundingClientRect().top - y) < 2, 'history position')
    check(list.querySelectorAll('.human-agent').length === 14, 'duplicate or lost message')
    window.testSocket.close()
    await wait(1150)
    check(agent(15) && bottom(), 'reconnect')
    check(agent(20).getBoundingClientRect().top < agent(14).getBoundingClientRect().top, 'recovery order')
    const input = document.querySelector('#chatInput')
    input.focus()
    Object.defineProperty(visualViewport, 'height', {value: 360, configurable:true})
    visualViewport.dispatchEvent(new Event('resize'))
    await wait(400)
    check(viewport.clientHeight > 50 && input.getBoundingClientRect().bottom <= 360 && bottom(), ['keyboard',viewport.clientHeight,input.getBoundingClientRect().bottom, viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop,visualViewport.scale,document.activeElement.id,document.querySelector('.board').className].join(' '))
    delete visualViewport.height
    input.blur()
    visualViewport.dispatchEvent(new Event('resize'))
    await wait(400)
    check(bottom() && agent(15).getBoundingClientRect().height > 0, 'keyboard restore')
    window.handleKefuMessagePacket({id:16,type:2,fromUserId:8,content:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='})
    await wait(100)
    check(agent(16)?.querySelector('img')?.naturalWidth && bottom(), 'image')
    check(agent(16).getBoundingClientRect().bottom <= viewport.getBoundingClientRect().bottom + 1, 'clipped')
    input.value = '实时回复17'
    document.querySelector('.send').click()
    await wait(60)
    window.receive(17)
    await wait(40)
    check(agent(17)?.innerText === '实时回复17' && [...list.querySelectorAll('.user .bubble')].some(node => node.innerText === '实时回复17'), 'same wording')
    window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true}))
    await wait(100)
    check(agent(19)?.innerText === '页面恢复🍉' && bottom(), 'pageshow and emoji')
    check(list.querySelectorAll('.human-agent').length === 19, 'repeated history')
    parent.document.body.dataset.result = 'passed'
  } catch (e) {
    parent.document.body.dataset.result = e.message
  }
}

const dir = await mkdtemp(join(tmpdir(), 'kefu-browser-'))
try {
  const source = await readFile(new URL('../football/index.html', import.meta.url), 'utf8')
  const html = source.replace('<head>', () => `<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:"><script>(${mockServices})()</script>`)
    .replace('</body>', () => `<script>(${verify})()</script></body>`)
  await writeFile(join(dir, 'chat.html'), html)
  const chrome = process.env.CHROME_BIN || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
  for (const [width, height, mode] of [[375,667,"human"],[390,844,"human"],[375,667,"ai"],[390,844,"idle"]]) {
    await writeFile(join(dir, 'test.html'), `<body><iframe width="${width}" height="${height}" src="chat.html?userId=fixture&channel=guikehui&mode=${mode}"></iframe></body>`)
    const result = execFileSync(chrome, ['--headless','--disable-background-networking','--allow-file-access-from-files',
      '--user-data-dir=' + join(dir, 'profile'), '--virtual-time-budget=4500','--dump-dom', pathToFileURL(join(dir, 'test.html')).href],
      {encoding:'utf8',timeout:25000,stdio:['ignore','pipe','pipe']})
    assert.match(result, /data-result="passed"/)
    console.log('Chat browser checks passed', width, height, mode)
  }
} finally {
  await rm(dir, {recursive:true,force:true,maxRetries:3})
}
