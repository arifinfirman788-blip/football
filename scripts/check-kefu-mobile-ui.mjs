import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../src/kefu/Kefu.vue', import.meta.url), 'utf8');
const mainQaAnswerCards = await readFile(new URL('../src/kefu/MainQaAnswerCards.vue', import.meta.url), 'utf8');
const mainQaTypePicker = await readFile(new URL('../src/kefu/MainQaTypePicker.vue', import.meta.url), 'utf8');
const mainQaRouteMap = await readFile(new URL('../src/kefu/MainQaRouteMap.vue', import.meta.url), 'utf8');
const itineraryPlanner = await readFile(new URL('../src/kefu/ItineraryPlanner.vue', import.meta.url), 'utf8');
const itineraryNodeCard = await readFile(new URL('../src/kefu/ItineraryNodeCard.vue', import.meta.url), 'utf8');
const itineraryIcon = await readFile(new URL('../src/kefu/ItineraryIcon.vue', import.meta.url), 'utf8');
const chatTimeline = await readFile(new URL('../src/kefu/ChatTimeline.vue', import.meta.url), 'utf8');
const buildScript = await readFile(new URL('./inline-dist-assets.mjs', import.meta.url), 'utf8');
const entryHtml = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const legacyKefu = await readFile(new URL('../public/kefu/index.html', import.meta.url), 'utf8');

function braceBlock(source, marker) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) return '';
  const openIndex = source.indexOf('{', markerIndex);
  let depth = 0;
  for (let index = openIndex; index < source.length; index += 1) {
    if (source[index] === '{') depth += 1;
    if (source[index] === '}' && --depth === 0) return source.slice(markerIndex, index + 1);
  }
  return '';
}

const normalizeSource = (source) => source.replace(/\s+/g, ' ').trim();
const mainScrollMarkers = [
  'html,\n    body {',
  '.hero {',
  '.screen.chat-expanded .hero {',
  '.screen.chat-expanded .hello h2 {',
  '.screen.chat-expanded .mascot {',
];

const checks = [
  ['dynamic viewport height', /\.screen-shell\s*\{[^}]*height:\s*100dvh/s],
  ['page root blocks scroll chaining', /html,\s*\n\s*body\s*\{[^}]*overscroll-behavior-y:\s*none/s],
  ['Vue mount node adds no extra scroll-chain box', /#root\s*\{[^}]*display:\s*contents/s],
  ['normal scrolling uses native coordinates', () => ['.chat-scroll-viewport {', '.chat-list {'].every(marker => !/rotate\(/.test(braceBlock(html, marker))) && /scrollTop = chatScrollViewport.scrollHeight/.test(html)],
  ['agent bubbles avoid compositing filters', /\.message\.human-agent \.bubble\s*\{[^}]*backdrop-filter:\s*none[^}]*backface-visibility:\s*visible/s],
  ['chat keeps contained momentum overscroll', /\.chat-scroll-viewport\s*\{[^}]*-webkit-overflow-scrolling:\s*touch[^}]*overscroll-behavior-y:\s*contain/s],
  ['chat interaction observers stay passive and never intercept touchmove', (source) => /chatScrollViewport\.addEventListener\("touchstart", suspendStreamingAutoFollow, \{ passive: true \}\)/.test(source) && /chatScrollViewport\.addEventListener\("wheel", suspendStreamingAutoFollow, \{ passive: true \}\)/.test(source) && !/chatScrollViewport\.addEventListener\("touchmove"/.test(source)],
  ['chat route maps are non-interactive by default', () => /interactive\?:\s*boolean[\s\S]*?interactive:\s*false/s.test(mainQaRouteMap) && /\.route-map-canvas\s*\{[^}]*pointer-events:\s*none[^}]*touch-action:\s*pan-y/s.test(mainQaRouteMap)],
  ['itinerary detail maps enable dragging and zooming', () => (itineraryPlanner.match(/<MainQaRouteMap[^>]*interactive/g) || []).length === 2 && /dragEnable:\s*props\.interactive[\s\S]*?touchZoom:\s*props\.interactive/s.test(mainQaRouteMap) && /route-map--interactive[\s\S]*?pointer-events:\s*auto/s.test(mainQaRouteMap)],
  ['itinerary detail map interaction area is fifty percent taller', () => /\.rxh-route-map,\.rxh-map-placeholder\s*\{[^}]*height:246px/.test(itineraryPlanner) && /\.rxh-route-map :deep\(\.route-map\),\.rxh-route-map :deep\(\.route-map-canvas\)\s*\{[^}]*height:246px/.test(itineraryPlanner)],
  ['itinerary uses real SVG icons instead of placeholder characters', () => /import \{ icons \} from 'lucide'/.test(itineraryIcon) && /<ItineraryIcon/.test(itineraryPlanner) && /<ItineraryIcon/.test(itineraryNodeCard) && !/[♥▣⌖◷★‹＋−×]/.test(itineraryPlanner) && !/[♥▣⌖◷★‹＋−×]/.test(itineraryNodeCard)],
  ['itinerary category and node icons cover their business meanings', () => /全部: 'LayoutGrid'[\s\S]*?交通: 'Route'[\s\S]*?景区: 'Landmark'[\s\S]*?美食: 'UtensilsCrossed'[\s\S]*?酒店: 'Hotel'[\s\S]*?文娱: 'Tickets'/.test(itineraryPlanner) && /name="CalendarDays"/.test(itineraryNodeCard) && /name="MapPin"/.test(itineraryNodeCard) && /name="Star"/.test(itineraryNodeCard)],
  ['offscreen route maps are destroyed instead of accumulating', /function getRouteMapObserver[\s\S]*?if \(entry\.isIntersecting\)[\s\S]*?app\.unmount\(\)[\s\S]*?mountedRouteMapApps\.delete\(node\)/s],
  ['shrinkable composer column', /\.composer\s*\{[^}]*grid-template-columns:\s*36px\s+36px\s+minmax\(0,\s*1fr\)\s+42px/s],
  ['input may shrink on mobile', /\.input\s*\{[^}]*min-width:\s*0/s],
  ['bottom region is compact without shrinking help buttons', /\.screen\[data-panel="entry"\]\s*\{[^}]*padding-bottom:\s*calc\(96px[\s\S]*?\.bottom-bar\s*\{[^}]*padding:\s*2px\s+12px\s+calc\(8px[\s\S]*?\.chat-tools\s*\{[^}]*padding-bottom:\s*1px[\s\S]*?\.tool-pill\s*\{[^}]*height:\s*34px/s],
  ['hero clips mascot overflow', /\.hero\s*\{[^}]*overflow:\s*(?:hidden|clip)/s],
  ['hero has collapse transition', /\.hero\s*\{[^}]*transition:[^}]*(?:min-height|grid-template-columns)/s],
  ['mascot has opacity transition', /\.mascot\s*\{[^}]*transition:[^}]*opacity/s],
  ['expanded mascot is visually collapsed', /\.screen\.chat-expanded\s+\.mascot\s*\{[^}]*opacity:\s*0[^}]*height:\s*0/s],
  ['expanded mascot is not display none', (source) => !/\.screen\.chat-expanded\s+\.hello h2,\s*\n\s*\.screen\.chat-expanded\s+\.mascot\s*\{[^}]*display:\s*none/s.test(source)],
  ['collapsed shortcut labels have unclipped Chinese line height', /\.screen\.chat-expanded\s+\.scenario-card\s*>\s*span:last-child\s*\{[^}]*overflow:\s*visible[\s\S]*?\.screen\.chat-expanded\s+\.scenario-card strong\s*\{[^}]*line-height:\s*1\.3/s],
  ['top menu has an explicit accessible expand and collapse button', /data-toggle-top-menu aria-expanded="true"[\s\S]*?topMenuToggleText">收起顶部/s],
  ['Vue home scrolling and collapse blocks match main kefu/index.html', () => mainScrollMarkers.every((marker) => normalizeSource(braceBlock(html, marker)) === normalizeSource(braceBlock(legacyKefu, marker)))],
  ['top menu supports explicit toggling', /function toggleTopMenu\(\)[\s\S]*?chat-expanded[\s\S]*?expandTopMenu\(\)[\s\S]*?activateChatReadingMode\(\)/s],
  ['sending a question automatically collapses the top area before inserting it', /function collapseTopMenuBeforeQuestion\(\)[\s\S]*?activateChatReadingMode\(\)[\s\S]*?function submitQuestion[\s\S]*?await collapseTopMenuBeforeQuestion\(\)[\s\S]*?const turnKey = createQaTurn\(\)[\s\S]*?presentQaTurn\(turnKey\)/s],
  ['each live question and answer share a full-height turn', () => /class="qa-turn"[\s\S]*?:data-qa-turn="group\.turnKey"/.test(chatTimeline) && /function append\(html: string, key = nextKey\(\), turnKey\?: string\)/.test(chatTimeline) && /\.qa-turn\s*\{[^}]*min-height:\s*var\(--qa-turn-viewport-height/s.test(html)],
  ['completed question turns return to intrinsic content height', () => /'is-complete': completedTurns\.has\(group\.turnKey\)/.test(chatTimeline) && /function completeTurn\(turnKey: string\)/.test(chatTimeline) && /\.qa-turn\.is-complete\s*\{[^}]*min-height:\s*0[^}]*animation:\s*none/s.test(html) && /completeQaTurn\(turnKey\)/.test(html)],
  ['new question turn is aligned to the top after collapse', /function focusQaTurnStart[\s\S]*?setChatScrollTop\(turn\.offsetTop, options\)[\s\S]*?function presentQaTurn[\s\S]*?focusQaTurnStart\(turnKey,/s],
  ['turn animates without resizing the scroll range', () => /\.ask-panel\s*\{[^}]*transition:[^}]*(?:margin|padding)/s.test(html) && /\.qa-turn\s*\{[^}]*animation:\s*qa-turn-fill-in/s.test(html) && /translateY\(22px\)/.test(braceBlock(html, '@keyframes qa-turn-fill-in')) && !/min-height/.test(braceBlock(html, '@keyframes qa-turn-fill-in')) && /setChatScrollTop\(turn\.offsetTop, options\)/.test(html)],
  ['new turn uses smooth top alignment', /function setChatScrollTop\(top, options = \{\}\)[\s\S]*?options\.smooth[\s\S]*?behavior: "smooth"[\s\S]*?focusQaTurnStart\(turnKey, \{ smooth: true \}\)/s],
  ['ordinary chat scrolling never auto-loads, redraws, expands, or collapses UI', (source) => !/function shouldLoadHistoryFromChat|updateTopMenuByChatScroll/.test(source)],
  ['modal covers visual viewport', /\.modal-layer\s*\{[^}]*position:\s*fixed[^}]*inset:\s*0/s],
  ['reduced motion fallback', /@media\s*\(prefers-reduced-motion:\s*reduce\)/s],
  ['chat images are interactive', /\.bubble img\.chat-image\s*\{[^}]*cursor:\s*zoom-in/s],
  ['image preview covers visual viewport', /\.image-preview\s*\{[^}]*position:\s*fixed[^}]*inset:\s*0/s],
  ['image preview preserves full image', /\.image-preview__image\s*\{[^}]*object-fit:\s*contain/s],
  ['image preview dialog exists', /id="imagePreview"[^>]*role="dialog"[^>]*aria-modal="true"/s],
  ['image preview has close control', /data-close-image-preview[^>]*aria-label="关闭图片预览"/s],
  ['chat image click opens preview', /chatList\.addEventListener\("click",[\s\S]*?closest\("\.chat-image"\)[\s\S]*?openImagePreview/s],
  ['escape closes image preview', /event\.key\s*===\s*"Escape"[\s\S]*?closeImagePreview/s],
  ['browser back closes image preview', /window\.addEventListener\("popstate",[\s\S]*?closeImagePreview/s],
  ['image preview owns touch gestures', /\.image-preview\s*\{[^}]*touch-action:\s*none/s],
  ['image gesture scale limits exist', /IMAGE_PREVIEW_MIN_SCALE\s*=\s*1[\s\S]*?IMAGE_PREVIEW_MAX_SCALE\s*=\s*4[\s\S]*?IMAGE_PREVIEW_DOUBLE_TAP_SCALE\s*=\s*2\.5/s],
  ['image gesture uses pointer tracking', /const imagePreviewPointers\s*=\s*new Map\(\)/s],
  ['image gesture applies unified transform', /function applyImagePreviewTransform[\s\S]*?translate3d\([\s\S]*?scale\(/s],
  ['image gesture constrains translation', /function constrainImagePreviewTransform[\s\S]*?Math\.max\(0,[\s\S]*?clamp\(/s],
  ['image gesture handles pointer lifecycle', /imagePreviewImage\?\.addEventListener\("pointerdown"[\s\S]*?"pointermove"[\s\S]*?"pointerup"[\s\S]*?"pointercancel"/s],
  ['image gesture supports double tap', /function toggleImagePreviewZoom[\s\S]*?IMAGE_PREVIEW_DOUBLE_TAP_SCALE/s],
  ['image gesture resets with preview lifecycle', /function openImagePreview[\s\S]*?resetImagePreviewGesture[\s\S]*?function closeImagePreview[\s\S]*?resetImagePreviewGesture/s],
  ['custom pinch prevents native gestures', /imagePreviewImage\?\.addEventListener\("pointermove"[\s\S]*?event\.preventDefault\(\)/s],
  ['mainqa card host may shrink inside bubble', /\.mainqa-stream-host,\s*\.mainqa-answer,\s*\[data-mainqa-answer-cards\]\s*\{[^}]*min-width:\s*0[^}]*max-width:\s*100%/s],
  ['candidate panel is inset-free, transparent, and clips fixed-width cards', () => /\.qa-recommend-panel--candidate\s*\{[^}]*padding:\s*0[^}]*overflow:\s*hidden[^}]*background:\s*transparent[^}]*backdrop-filter:\s*none/s.test(mainQaAnswerCards)],
  ['candidate strip owns horizontal scrolling', () => /\.qa-recommend-panel\s+\.candidate-strip\s*\{[^}]*width:\s*100%[^}]*min-width:\s*0[^}]*max-width:\s*100%[^}]*overflow-x:\s*auto/s.test(mainQaAnswerCards)],
  ['candidate recommendations use a left-right action-row layout', () => /MainQaTypePicker/.test(html) && /mainqa-actions mainqa-actions--route[^`]*mainqa-actions__primary[^`]*采纳行程<\/button><\/div>\$\{typePickerHtml\}/.test(html) && /\.mainqa-actions--route\s*\{[^}]*justify-content:\s*space-between/.test(html) && /margin-left:\s*auto/.test(mainQaTypePicker) && /v-for="\(item, index\) in filteredCandidates"/.test(mainQaAnswerCards)],
  ['candidate type picker matches the secondary action and uses a top-level overlay', () => /aria-label="选择推荐类型"/.test(mainQaTypePicker) && /<Teleport to="body">/.test(mainQaTypePicker) && /z-index:\s*2147483647/.test(mainQaTypePicker) && /position:\s*fixed/.test(mainQaTypePicker) && /border:\s*1px solid rgba\(61, 104, 208, \.19\)/.test(mainQaTypePicker) && /color:\s*#3562c9/.test(mainQaTypePicker) && /mainqa-candidate-type-change/.test(html) && !/<select/.test(mainQaAnswerCards)],
  ['candidate filter uses returned entity type without agent categorization', () => /const typeLabel = \(item: any\) => item\?\.entity_type \|\| item\?\.nodeType \|\| '推荐'/.test(mainQaAnswerCards) && /selectedCandidateType\.value === '全部'/.test(mainQaAnswerCards) && !/'智能体'/.test(mainQaAnswerCards)],
  ['order result renders its cards without the trailing more link', /const hasOrderCards = state\.orderSupported && Boolean\(cardSource\.length\)[\s\S]*?const entityLinkHtml = state\.entityLink && !hasOrderCards/s],
  ['order result removes both chat bubble and outer card panel', () => /const cardOnly = hasOrderCards \|\|/.test(html) && /think && !hasOrderCards/.test(html) && /qa-recommend-panel--direct/.test(mainQaAnswerCards) && /\.qa-recommend-panel--direct\s*\{[^}]*margin:\s*0[^}]*padding:\s*0[^}]*border:\s*0[^}]*background:\s*transparent/s.test(mainQaAnswerCards)],
  ['unsupported-order guide is not duplicated below the normal answer', () => /TravelOrderTool-NotSupported 的提示还会进入最终正常答案/.test(html) && !/state\.guide \? `<div class="mainqa-guide">/.test(html)],
  ['short chat messages keep content height and follow the history entry', /\.chat-list\s*\{[^}]*grid-auto-rows:\s*max-content[^}]*align-content:\s*start/s],
  ['streaming answer removes the upper transient status', (source) => !/class="mainqa-status"/.test(source)],
  ['streaming answer uses a frame-synced paced typewriter queue', /TYPEWRITER_INTERVAL_MS\s*=\s*32[\s\S]*?TYPEWRITER_CHARS_PER_TICK\s*=\s*3[\s\S]*?requestAnimationFrame\(typewriterStep\)/s],
  ['typewriter uses elapsed time without dumping background-frame backlog', /Math\.min\(TYPEWRITER_INTERVAL_MS,\s*frameTime\s*-\s*lastTypewriterFrameAt\)[\s\S]*?typewriterElapsed\s*%=\s*TYPEWRITER_INTERVAL_MS/s],
  ['generic bottom streaming caret is disabled', /\.ai \.bubble\.streaming::after\s*\{[^}]*display:\s*none/s],
  ['streaming answer has a long low-saturation blurred tail glow', () => /\.mainqa-answer--typing[\s\S]*?width:\s*22px[\s\S]*?linear-gradient\([\s\S]*?filter:\s*blur\(2\.8px\)/s.test(html) && /@keyframes mainqa-codex-tail-glow/s.test(html)],
  ['trailing glow starts only after visible answer text begins typing', /hasVisibleStreamingText\s*=\s*streaming\s*&&\s*Boolean\(String\(answer\s*\|\|\s*""\)\.trim\(\)\)[\s\S]*?hasVisibleStreamingText\s*\?\s*" mainqa-answer--typing"/s],
  ['SSE chunks update the target instead of rendering whole chunks immediately', /setText\(text\)\s*\{\s*replaceTargetText\(text\);[\s\S]*?scheduleTypewriter\(\);\s*\}/s],
  ['structured answer cards mount only after typewriter completion', () => /const completeRender[\s\S]*?currentEvents\s*=\s*targetEvents/s.test(html) && /setEvents\(events\)[\s\S]*?targetEvents\s*=\s*Array\.isArray/s.test(html)],
  ['processHint actions repaint immediately while cards remain deferred', /setEvents\(events\)[\s\S]*?currentEvents\s*=\s*targetEvents[\s\S]*?if \(!finalRequested\) render\(true\)/s],
  ['answer complete waits for visible typewriter completion', /streaming\s*&&\s*state\.progressAction\s*===\s*"answer_complete"[\s\S]*?"正在整理回答\.\.\."[\s\S]*?currentEvents = targetEvents\.filter[\s\S]*?"answer", "finish", "Final Answer"/s],
  ['final typewriter backlog uses bounded adaptive acceleration', /TYPEWRITER_CHARS_PER_TICK\s*=\s*3[\s\S]*?TYPEWRITER_FINAL_CHARS_PER_TICK\s*=\s*4[\s\S]*?finalRequested \? TYPEWRITER_FINAL_CHARS_PER_TICK : TYPEWRITER_CHARS_PER_TICK/s],
  ['typewriter pauses naturally at punctuation and paragraphs', /punctuationIndex[\s\S]*?typewriterPauseUntil\s*=\s*frameTime\s*\+[\s\S]*?previousChar === "\\n" \? 240 : 110[\s\S]*?140[\s\S]*?70/s],
  ['AI streaming state waits for visible typing completion', /then\(async \(result\)[\s\S]*?await streamBubble\.finish\(result\.answer, result\.events\)/s],
  ['manual chat interaction suspends streaming auto-follow', /function suspendStreamingAutoFollow[\s\S]*?streamingAutoFollowEnabled\s*=\s*false[\s\S]*?pointerdown[\s\S]*?wheel/s],
  ['streaming frames follow the bottom only while auto-follow is enabled', /shouldFollowLatest\s*=\s*streamingAutoFollowEnabled\s*&&\s*isChatAtBottom\(\)/s],
  ['stop generation also stops the visible typewriter queue', /function stopAiStreaming[\s\S]*?aiStreamRenderer\?\.stop\?\.\(\)[\s\S]*?aiAbortController\?\.abort\(\)/s],
  ['GKH mini program navigation uses the bundled WeChat SDK', /import wx from "weixin-js-sdk"[\s\S]*?function navigateToGkhMiniProgram[\s\S]*?wx\?\.miniProgram[\s\S]*?miniProgram\.navigateTo/s],
  ['all GKH entity entry points share the navigation helper', (source) => (source.match(/navigateToGkhMiniProgram\(target\.miniPath(?:,|\))/g) || []).length >= 3],
  ['GKH navigation emits request, environment, success and failure diagnostics', /\[GKH_NAV\][\s\S]*?navigateTo success[\s\S]*?navigateTo failed/s],
  ['customer-service back exits through the mini program bridge', /function navigateBackFromKefu[\s\S]*?miniProgram\.getEnv[\s\S]*?miniProgram\.navigateBack[\s\S]*?miniProgram\.switchTab/s],
  ['header back exits only after internal screens return to entry', /if \(current && current !== "entry"\) setScreen\("entry"\);\s*else navigateBackFromKefu\(\)/s],
  ['returning from itinerary detail reloads the itinerary list', () => /async function goBack\(\)[\s\S]*?detail\.value\s*=\s*null[\s\S]*?await loadList\(\)/s.test(itineraryPlanner)],
  ['itinerary list and detail use distinct clean History routes', /ITINERARY_LIST_PATH\s*=\s*`\$\{appBasePath\}\/itinerary`[\s\S]*?ITINERARY_DETAIL_PATH_PREFIX\s*=\s*`\$\{ITINERARY_LIST_PATH\}\/`[\s\S]*?history\.pushState/s],
  ['itinerary browser back and swipe restore the routed page', /window\.addEventListener\("popstate"[\s\S]*?syncItineraryRoute\(\)/s],
  ['itinerary header back delegates to History when route managed', () => /if \(props\.routeManaged\)[\s\S]*?emit\('routeBack',[\s\S]*?return/s.test(itineraryPlanner)],
  ['direct itinerary detail pushes only its real history entry', (source) => {
    const detailRoute = source.match(/async function openItineraryDetailRoute[\s\S]*?(?=\n\s*async function syncItineraryRoute)/)?.[0] || '';
    return (detailRoute.match(/history\.pushState/g) || []).length === 1;
  }],
  ['itinerary header has no separate close button', () => !/itinerary-header-button close/.test(itineraryPlanner)],
  ['itinerary route pages cover the dynamic viewport instead of the phone container', () => /\.itinerary-overlay\{[^}]*position:fixed[^}]*width:100dvw[^}]*height:100dvh/s.test(itineraryPlanner)],
  ['itinerary route mount is outside the clipped phone shell', /<\/div>\s*<!-- 路由页面独立挂载[\s\S]*?<div id="itineraryPlannerMount"><\/div>/s],
  ['itinerary routes use lightweight fades with reduced-motion handling', () => /itinerary-view-fade-out[\s\S]*?itinerary-view-fade-in[\s\S]*?prefers-reduced-motion/s.test(itineraryPlanner)],
  ['itinerary transitions never clone full pages or map DOM', (source) => !/cloneNode\(true\)|data-itinerary-transition-snapshot/.test(source) && !/cloneNode\(true\)|data-itinerary-transition-snapshot/.test(itineraryPlanner)],
  ['returning home only fades out the itinerary overlay without reflashing home', /currentIsItinerary[\s\S]*?itinerary-route-fade-out[\s\S]*?nextIsItinerary[\s\S]*?if \(!nextIsItinerary\) return/s],
  ['itinerary transition no longer depends on unstable native view transitions', () => !/startViewTransition/.test(itineraryPlanner)],
  ['iOS swipe back does not replay the page transition after popstate', /if \(itineraryHistoryBackPending\)[\s\S]*?runItineraryRouteTransition\("back"[\s\S]*?else \{[\s\S]*?syncItineraryRoute\("none"\)/s],
  ['detail back reuses the retained list instead of remounting it', () => /kefuItineraryFromList[\s\S]*?runRouteViewTransition\('back'[\s\S]*?detail\.value = null[\s\S]*?emit\('routeBack', true\)/s.test(itineraryPlanner)],
  ['itinerary popstate uses the back transition', /popstate[\s\S]*?runItineraryRouteTransition\("back"[\s\S]*?syncItineraryRoute/s],
  ['entry HTML does not disable WebView BFCache with no-store', () => !/Cache-Control[^>]*no-store|http-equiv=["']Pragma|http-equiv=["']Expires/s.test(entryHtml)],
  ['build has no version manifest request or version-triggered reload', () => !/version\.json|BUILD_VERSION|reloadWithVersion|location\.replace/s.test(buildScript)],
];

const failures = checks.filter(([, matcher]) => (
  matcher instanceof RegExp ? !matcher.test(html) : !matcher(html)
));

if (failures.length) {
  console.error(`Kefu mobile UI checks failed (${failures.length}):`);
  failures.forEach(([name]) => console.error(`- ${name}`));
  process.exit(1);
}

console.log(`Kefu mobile UI checks passed (${checks.length}).`);
