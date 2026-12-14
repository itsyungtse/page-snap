if (!window.__claudeWebBridge) {
  window.__claudeWebBridge = true;

  const STYLE = `
    :host { all: initial; }
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif; font-size: 13px; line-height: 1.4; }
    [hidden] { display: none !important; }
    .toolbar { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 2147483647;
      display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px;
      background: rgba(24,24,27,.92); color: #fafafa; box-shadow: 0 6px 24px rgba(0,0,0,.25); backdrop-filter: blur(8px); }
    .toolbar button { display: flex; align-items: center; gap: 6px; padding: 6px 12px; border: 0; border-radius: 999px;
      background: transparent; color: inherit; cursor: pointer; }
    .toolbar button:hover { background: rgba(255,255,255,.1); }
    .toolbar button.active { background: #d97757; }
    .toolbar button.close { padding: 6px 10px; color: #a1a1aa; }
    .toolbar kbd { padding: 0 5px; border-radius: 4px; background: rgba(255,255,255,.15); font: 11px ui-monospace, monospace; }
    .toolbar .cancel-hint { padding: 0 8px; color: #a1a1aa; font-size: 12px; visibility: hidden; }
    .toolbar.selecting .cancel-hint { visibility: visible; }
    .divider { width: 1px; height: 18px; background: rgba(255,255,255,.15); }
    .highlight { position: fixed; pointer-events: none; z-index: 2147483646; border: 2px solid #d97757; border-radius: 4px;
      background: rgba(217,119,87,.10); transition: all 60ms ease-out; }
    .size-label { position: absolute; left: -2px; bottom: calc(100% + 4px); white-space: nowrap; padding: 2px 6px; border-radius: 4px;
      background: #d97757; color: #fff; font: 11px ui-monospace, monospace; }
    .highlight.near-top .size-label { bottom: auto; top: calc(100% + 4px); }
    .region-layer { position: fixed; inset: 0; z-index: 2147483646; cursor: crosshair; background-size: 100% 100%; }
    .region-layer::after { content: ""; position: absolute; inset: 0; background: rgba(0,0,0,.35); }
    .region-layer.dragging::after { display: none; }
    .region-box { position: fixed; z-index: 2147483646; pointer-events: none; border: 2px solid #d97757; border-radius: 2px;
      box-shadow: 0 0 0 100vmax rgba(0,0,0,.35); }
    .toast { position: fixed; right: 20px; bottom: 20px; z-index: 2147483647; display: flex; align-items: center; gap: 12px;
      max-width: 360px; padding: 10px 14px 10px 10px; border-radius: 12px; background: rgba(24,24,27,.95); color: #fafafa;
      box-shadow: 0 10px 32px rgba(0,0,0,.3); animation: toast-in 180ms cubic-bezier(.2,.8,.2,1); }
    .toast img { width: 56px; height: 40px; object-fit: cover; border-radius: 6px; flex-shrink: 0; background: #fff; }
    .toast .title { font-weight: 600; }
    .toast .detail { color: #a1a1aa; font-size: 12px; }
    .toast.error { background: #7f1d1d; }
    .toast.error .detail { color: #fecaca; }
    @keyframes toast-in { from { opacity: 0; transform: translateY(8px); } }
    .toolbar button.batch.on { box-shadow: inset 0 0 0 1.5px #d97757; }
    .toolbar .badge { min-width: 18px; padding: 0 5px; border-radius: 999px; background: #d97757; color: #fff; font-size: 11px; text-align: center; }
    .panel { position: fixed; top: 68px; right: 16px; z-index: 2147483647; width: 300px; max-height: calc(100vh - 160px);
      display: flex; flex-direction: column; border-radius: 14px; background: rgba(24,24,27,.95); color: #fafafa;
      box-shadow: 0 10px 32px rgba(0,0,0,.3); backdrop-filter: blur(8px); }
    .panel.left { right: auto; left: 16px; }
    .panel-head { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px 6px; }
    .panel-title { font-weight: 600; }
    .panel-title .badge { margin-left: 4px; }
    .panel button { padding: 5px 10px; border: 0; border-radius: 8px; background: rgba(255,255,255,.1); color: inherit; cursor: pointer; font-size: 12px; }
    .panel button:hover { background: rgba(255,255,255,.18); }
    .panel button.primary { background: #d97757; color: #fff; }
    .panel button.primary:hover { background: #c4664a; }
    .panel button.icon { padding: 2px 7px; background: transparent; color: #a1a1aa; }
    .panel button.icon:hover { color: #fafafa; background: rgba(255,255,255,.1); }
    .empty { padding: 4px 12px 10px; color: #a1a1aa; font-size: 12px; }
    .items { flex: 1; min-height: 0; overflow-y: auto; margin: 0; padding: 0 12px; list-style: none; }
    .item { padding: 8px 0; border-top: 1px solid rgba(255,255,255,.08); }
    .item-head { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
    .num { flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; background: #d97757; color: #fff; font-size: 11px; font-weight: 600;
      display: flex; align-items: center; justify-content: center; }
    .item-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #a1a1aa; font: 11px ui-monospace, monospace; }
    .item img { display: block; max-width: 100%; max-height: 110px; margin-bottom: 6px; border-radius: 6px; background: #fff; object-fit: contain; }
    .item textarea { display: block; width: 100%; min-height: 44px; padding: 6px 8px; border: 1px solid rgba(255,255,255,.15); border-radius: 8px;
      background: rgba(0,0,0,.3); color: #fafafa; resize: vertical; outline: none; }
    .item textarea:focus { border-color: #d97757; }
    .panel-foot { padding: 8px 12px 12px; border-top: 1px solid rgba(255,255,255,.08); }
    .hint { margin-bottom: 8px; color: #a1a1aa; font-size: 11px; }
    .actions { display: flex; gap: 6px; }
    .actions .primary { margin-left: auto; }
    .markers { position: absolute; top: 0; left: 0; z-index: 2147483645; pointer-events: none; }
    .marker { position: absolute; border: 2px dashed #d97757; border-radius: 4px; }
    .marker span { position: absolute; top: -11px; left: -11px; width: 20px; height: 20px; border-radius: 50%; background: #d97757; color: #fff;
      font-size: 11px; font-weight: 600; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 4px rgba(0,0,0,.3); }
  `;

  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>${STYLE}</style>
    <div class="toolbar" hidden>
      <button class="picker">選元素 <kbd>⌥⇧E</kbd></button>
      <button class="region">框範圍 <kbd>⌥⇧R</kbd></button>
      <span class="divider"></span>
      <button class="batch" title="批次選取多個區塊並加註解">批次 <span class="badge" hidden></span> <kbd>⌥⇧B</kbd></button>
      <span class="cancel-hint">Esc 取消</span>
      <span class="divider"></span>
      <button class="close" title="關閉工具列">✕</button>
    </div>
    <div class="highlight" hidden><span class="size-label"></span></div>
    <div class="toast" hidden></div>
    <div class="markers" hidden></div>
    <div class="panel" hidden>
      <div class="panel-head">
        <span class="panel-title">批次標註<span class="badge">0</span></span>
        <button class="icon swap" title="移到另一側">⇄</button>
      </div>
      <div class="empty">用「選元素」或「框範圍」加入區塊，每個區塊都可以寫註解。</div>
      <ol class="items"></ol>
      <div class="panel-foot">
        <div class="hint">註解中 Enter 存並選下一個 · ⇧Enter 換行 · ⌘Enter 完成</div>
        <div class="actions">
          <button class="clear">清除</button>
          <button class="copy-text" title="只複製文字版註解">複製文字</button>
          <button class="primary finish">完成並複製</button>
        </div>
      </div>
    </div>
  `;
  document.documentElement.append(host);

  const toolbar = root.querySelector('.toolbar');
  const pickerButton = root.querySelector('.picker');
  const regionButton = root.querySelector('.region');
  const toast = root.querySelector('.toast');
  const highlight = root.querySelector('.highlight');
  const highlightLabel = root.querySelector('.size-label');
  const batchButton = root.querySelector('.batch');
  const batchBadge = batchButton.querySelector('.badge');
  const panel = root.querySelector('.panel');
  const panelBadge = panel.querySelector('.panel-title .badge');
  const panelEmpty = panel.querySelector('.empty');
  const itemList = panel.querySelector('.items');
  const markers = root.querySelector('.markers');
  const batch = { active: false, items: [], lastMode: 'picker' };
  let toastTimer = null;
  let toolbarPinned = false;
  let cancelActiveMode = null;

  const askBackground = (message) => chrome.runtime.sendMessage(message);

  function enterMode(activeButton) {
    cancelActiveMode?.();
    pickerButton.classList.toggle('active', activeButton === pickerButton);
    regionButton.classList.toggle('active', activeButton === regionButton);
    toolbar.classList.add('selecting');
    toolbar.hidden = false;
  }

  function leaveMode() {
    cancelActiveMode = null;
    pickerButton.classList.remove('active');
    regionButton.classList.remove('active');
    toolbar.classList.remove('selecting');
    toolbar.hidden = !(toolbarPinned || batch.active);
  }

  function showToast({ title, detail, image, isError = false }) {
    toast.innerHTML = '';
    if (image) toast.append(Object.assign(document.createElement('img'), { src: image }));
    const text = document.createElement('div');
    text.append(Object.assign(document.createElement('div'), { className: 'title', textContent: title }));
    text.append(Object.assign(document.createElement('div'), { className: 'detail', textContent: detail }));
    toast.append(text);
    toast.classList.toggle('error', isError);
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), isError ? 5000 : 3000);
  }

  function elementName(element) {
    const id = element.id ? `#${element.id}` : '';
    const firstClass = !id && element.classList[0] ? `.${element.classList[0]}` : '';
    return element.tagName.toLowerCase() + id + firstClass;
  }

  async function captureViewport() {
    const overlays = [toolbar, panel, markers];
    const wasVisible = overlays.map((overlay) => !overlay.hidden);
    toast.hidden = true;
    highlight.hidden = true;
    overlays.forEach((overlay) => (overlay.hidden = true));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const { dataUrl, error } = await askBackground({ type: 'capture-tab' });
    overlays.forEach((overlay, index) => (overlay.hidden = !wasVisible[index]));
    if (error) {
      showToast({ title: '截圖失敗', detail: error, isError: true });
      return null;
    }
    return dataUrl;
  }

  async function cropScreenshot(screenshotUrl, rect) {
    const image = new Image();
    image.src = screenshotUrl;
    await image.decode();
    const scale = image.width / innerWidth;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, rect.width * scale);
    canvas.height = Math.max(1, rect.height * scale);
    canvas.getContext('2d').drawImage(image, rect.left * scale, rect.top * scale, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  }

  // In batch mode a selection is collected for annotation; otherwise it goes straight to the clipboard.
  async function handleSelection(screenshot, rect, label, mode) {
    if (batch.active) addBatchItem({ screenshot, rect, label, mode });
    else await copyScreenshot(screenshot);
  }

  async function copyScreenshot(screenshot) {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': screenshot })]);
      const preview = URL.createObjectURL(screenshot);
      showToast({ title: '截圖已複製', detail: '到 VS Code 的 Claude 輸入框按 ⌘V 貼上', image: preview });
      setTimeout(() => URL.revokeObjectURL(preview), 5000);
    } catch (error) {
      showToast({ title: '複製失敗', detail: String(error), isError: true });
    }
  }

  const POINTER_BUTTON_EVENTS = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'auxclick', 'contextmenu'];

  // Pages close open modals and popovers on a document-level "click outside" or on focus loss, so a click on our
  // toolbar or panel is swallowed at window capture before the page sees it, and its button is run from here.
  // Preventing mousedown keeps focus where it was; text fields still need it to take focus.
  function hideClickFromPage(event) {
    const path = event.composedPath();
    if (!path.includes(toolbar) && !path.includes(panel)) return;
    event.stopImmediatePropagation();
    if (event.type === 'mousedown' && !(path[0] instanceof HTMLTextAreaElement)) event.preventDefault();
    if (event.type === 'click') path.find((node) => node instanceof HTMLButtonElement)?.onclick?.(event);
  }
  POINTER_BUTTON_EVENTS.forEach((type) => window.addEventListener(type, hideClickFromPage, true));

  // Swallow button events at window capture so the page never sees the selecting click:
  // otherwise teleported dropdowns and popovers close on "click outside" before they can be picked.
  function interceptPage({ onMove, onPointerDown, onPointerUp, onCancel }) {
    const handleButton = (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.type === 'pointerdown') onPointerDown?.(event);
      if (event.type === 'pointerup') finish(() => onPointerUp(event));
    };
    const handleKey = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopImmediatePropagation();
      finish(onCancel);
    };
    function finish(callback) {
      window.removeEventListener('pointermove', onMove, true);
      window.removeEventListener('keydown', handleKey, true);
      // The click that follows pointerup is dispatched in the same task and must be swallowed too.
      setTimeout(() => POINTER_BUTTON_EVENTS.forEach((type) => window.removeEventListener(type, handleButton, true)));
      callback();
    }
    POINTER_BUTTON_EVENTS.forEach((type) => window.addEventListener(type, handleButton, true));
    window.addEventListener('pointermove', onMove, true);
    window.addEventListener('keydown', handleKey, true);
    cancelActiveMode = () => finish(onCancel);
  }

  function startElementPicker() {
    enterMode(pickerButton);
    let hovered = null;
    const endPicking = () => {
      highlight.hidden = true;
      leaveMode();
    };
    interceptPage({
      onMove: (event) => {
        if (event.target === host) {
          hovered = null;
          return (highlight.hidden = true);
        }
        hovered = event.target;
        const rect = hovered.getBoundingClientRect();
        Object.assign(highlight.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        highlightLabel.textContent = `${elementName(hovered)}  ${Math.round(rect.width)}×${Math.round(rect.height)}`;
        highlight.classList.toggle('near-top', rect.top < 28);
        highlight.hidden = false;
      },
      onCancel: endPicking,
      onPointerUp: async () => {
        endPicking();
        if (!hovered) return;
        const rect = hovered.getBoundingClientRect();
        const label = `${elementName(hovered)} ${Math.round(rect.width)}×${Math.round(rect.height)}`;
        const viewportScreenshot = await captureViewport();
        if (viewportScreenshot) await handleSelection(await cropScreenshot(viewportScreenshot, rect), rect, label, 'picker');
      },
    });
  }

  // Freeze the page into a screenshot first, so popups that close once the page sees a mouse event
  // (window-capture listeners registered before ours still fire) stay in the selected image.
  async function startRegionSelect() {
    enterMode(regionButton);
    const frozenScreenshot = await captureViewport();
    if (!frozenScreenshot) return leaveMode();
    const layer = Object.assign(document.createElement('div'), { className: 'region-layer' });
    layer.style.backgroundImage = `url(${frozenScreenshot})`;
    const box = Object.assign(document.createElement('div'), { className: 'region-box' });
    const boxLabel = Object.assign(document.createElement('span'), { className: 'size-label' });
    box.append(boxLabel);
    root.append(layer);
    let start = null;
    let rect = null;
    const endSelecting = () => {
      layer.remove();
      box.remove();
      leaveMode();
    };
    interceptPage({
      onPointerDown: (event) => {
        start = { x: event.clientX, y: event.clientY };
        layer.classList.add('dragging');
        root.append(box);
      },
      onMove: (event) => {
        if (!start) return;
        rect = {
          left: Math.min(start.x, event.clientX),
          top: Math.min(start.y, event.clientY),
          width: Math.abs(event.clientX - start.x),
          height: Math.abs(event.clientY - start.y),
        };
        Object.assign(box.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        boxLabel.textContent = `${Math.round(rect.width)}×${Math.round(rect.height)}`;
      },
      onCancel: endSelecting,
      onPointerUp: async () => {
        endSelecting();
        if (!rect || rect.width < 4 || rect.height < 4) return;
        const label = `區域 ${Math.round(rect.width)}×${Math.round(rect.height)}`;
        await handleSelection(await cropScreenshot(frozenScreenshot, rect), rect, label, 'region');
      },
    });
  }

  // ---- Batch mode: collect several selections, annotate each, copy them as one image ----

  function setBatchActive(active) {
    cancelActiveMode?.();
    batch.active = active;
    batchButton.classList.toggle('on', active);
    panel.hidden = !active;
    markers.hidden = !active;
    toolbar.hidden = !(toolbarPinned || active);
  }

  function startMode(mode) {
    if (mode === 'region') startRegionSelect();
    else startElementPicker();
  }

  function addBatchItem({ screenshot, rect, label, mode }) {
    batch.items.push({
      screenshot,
      preview: URL.createObjectURL(screenshot),
      label,
      note: '',
      pageRect: { left: rect.left + scrollX, top: rect.top + scrollY, width: rect.width, height: rect.height },
    });
    batch.lastMode = mode;
    renderBatch();
    const textarea = itemList.lastElementChild.querySelector('textarea');
    textarea.scrollIntoView({ block: 'nearest' });
    textarea.focus();
  }

  function removeBatchItem(item) {
    URL.revokeObjectURL(item.preview);
    batch.items.splice(batch.items.indexOf(item), 1);
    renderBatch();
  }

  function clearBatch() {
    batch.items.forEach((item) => URL.revokeObjectURL(item.preview));
    batch.items = [];
    renderBatch();
  }

  function renderBatch() {
    const count = batch.items.length;
    batchBadge.textContent = panelBadge.textContent = count;
    batchBadge.hidden = count === 0;
    panelEmpty.hidden = count > 0;
    itemList.replaceChildren(...batch.items.map(renderBatchItem));
    markers.replaceChildren(
      ...batch.items.map(({ pageRect }, index) => {
        const marker = Object.assign(document.createElement('div'), { className: 'marker' });
        Object.assign(marker.style, {
          left: `${pageRect.left}px`, top: `${pageRect.top}px`, width: `${pageRect.width}px`, height: `${pageRect.height}px`,
        });
        marker.append(Object.assign(document.createElement('span'), { textContent: index + 1 }));
        return marker;
      }),
    );
  }

  function renderBatchItem(item, index) {
    const li = Object.assign(document.createElement('li'), { className: 'item' });
    const head = Object.assign(document.createElement('div'), { className: 'item-head' });
    const remove = Object.assign(document.createElement('button'), { className: 'icon', textContent: '✕', title: '移除' });
    remove.onclick = () => removeBatchItem(item);
    head.append(
      Object.assign(document.createElement('span'), { className: 'num', textContent: index + 1 }),
      Object.assign(document.createElement('span'), { className: 'item-label', textContent: item.label, title: item.label }),
      remove,
    );
    const textarea = Object.assign(document.createElement('textarea'), { value: item.note, placeholder: '註解（可留空）' });
    textarea.oninput = () => (item.note = textarea.value);
    textarea.onkeydown = (event) => {
      if (event.key === 'Escape') return textarea.blur();
      if (event.key !== 'Enter' || event.isComposing || event.shiftKey) return;
      event.preventDefault();
      textarea.blur();
      if (event.metaKey || event.ctrlKey) finishBatch();
      else startMode(batch.lastMode);
    };
    li.append(head, Object.assign(document.createElement('img'), { src: item.preview }), textarea);
    return li;
  }

  // Break CJK text per character and other text per word, so notes wrap inside the image width.
  function wrapText(context, text, maxWidth) {
    const lines = [];
    for (const paragraph of text.split('\n')) {
      let line = '';
      for (const token of paragraph.match(/\s+|[A-Za-z0-9_\-.,:;!?'"()\/@#%&*+=<>[\]{}]+|./gsu) || ['']) {
        const pieces = context.measureText(token).width > maxWidth ? [...token] : [token];
        for (const piece of pieces) {
          if (line && context.measureText(line + piece).width > maxWidth) {
            lines.push(line.trimEnd());
            line = piece.trimStart();
          } else {
            line += piece;
          }
        }
      }
      lines.push(line.trimEnd());
    }
    return lines;
  }

  async function composeBatchImage(items) {
    const bitmaps = await Promise.all(items.map((item) => createImageBitmap(item.screenshot)));
    const s = devicePixelRatio || 1;
    const pad = 24 * s, gap = 32 * s, badgeSize = 26 * s, lineHeight = 22 * s, metaHeight = 22 * s;
    const fontFamily = '-apple-system, BlinkMacSystemFont, "PingFang TC", "Microsoft JhengHei", sans-serif';
    const noteFont = `600 ${15 * s}px ${fontFamily}`;
    const metaFont = `${12 * s}px ui-monospace, Menlo, Consolas, monospace`;
    const contentWidth = Math.min(Math.max(520 * s, ...bitmaps.map((bitmap) => bitmap.width)), 1400 * s);
    const noteX = pad + badgeSize + 10 * s;

    const canvas = document.createElement('canvas');
    let context = canvas.getContext('2d');
    context.font = noteFont;
    let y = pad + metaHeight + 12 * s;
    const blocks = items.map((item, index) => {
      const bitmap = bitmaps[index];
      const fit = Math.min(1, contentWidth / bitmap.width);
      const note = item.note.trim();
      const lines = wrapText(context, note || '（無註解）', pad + contentWidth - noteX);
      const block = { item, bitmap, lines, hasNote: Boolean(note), top: y, imageWidth: bitmap.width * fit, imageHeight: bitmap.height * fit };
      y += Math.max(badgeSize, lines.length * lineHeight) + 6 * s;
      block.metaTop = y;
      y += metaHeight;
      block.imageTop = y;
      y += block.imageHeight + gap;
      return block;
    });
    const width = contentWidth + pad * 2;
    const height = y - gap + pad;
    const scale = Math.min(1, 30000 / height, 30000 / width);

    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    context = canvas.getContext('2d');
    context.scale(scale, scale);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.textBaseline = 'middle';

    context.font = metaFont;
    context.fillStyle = '#71717a';
    context.fillText(`${document.title || location.host} — ${location.href}`.slice(0, 200), pad, pad + metaHeight / 2, contentWidth);

    blocks.forEach((block, index) => {
      context.fillStyle = '#d97757';
      context.beginPath();
      context.arc(pad + badgeSize / 2, block.top + badgeSize / 2, badgeSize / 2, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#ffffff';
      context.font = `700 ${13 * s}px ${fontFamily}`;
      context.textAlign = 'center';
      context.fillText(String(index + 1), pad + badgeSize / 2, block.top + badgeSize / 2 + 0.5 * s);
      context.textAlign = 'left';

      context.font = noteFont;
      context.fillStyle = block.hasNote ? '#18181b' : '#a1a1aa';
      const firstLineCenter = block.top + badgeSize / 2;
      block.lines.forEach((line, lineIndex) => context.fillText(line, noteX, firstLineCenter + lineIndex * lineHeight));

      context.font = metaFont;
      context.fillStyle = '#a1a1aa';
      context.fillText(block.item.label, pad, block.metaTop + metaHeight / 2, contentWidth);

      context.drawImage(block.bitmap, pad, block.imageTop, block.imageWidth, block.imageHeight);
      context.strokeStyle = '#d4d4d8';
      context.lineWidth = 1 * s;
      context.strokeRect(pad, block.imageTop, block.imageWidth, block.imageHeight);
    });
    bitmaps.forEach((bitmap) => bitmap.close());
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  }

  function batchText(items) {
    const header = [`page-snap 批次標註：${items.length} 個區塊（截圖中依編號排列）`, `頁面：${document.title}`, `網址：${location.href}`, ''];
    return header.concat(items.map((item, index) => `${index + 1}. [${item.label}] ${item.note.trim() || '（無註解）'}`)).join('\n');
  }

  async function finishBatch() {
    cancelActiveMode?.();
    if (!batch.items.length) return showToast({ title: '還沒有區塊', detail: '先用「選元素」或「框範圍」加入區塊', isError: true });
    try {
      const image = await composeBatchImage(batch.items);
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': image })]);
      const preview = URL.createObjectURL(image);
      showToast({ title: `已複製 ${batch.items.length} 個區塊`, detail: '圖片含編號與註解，到 Claude 輸入框按 ⌘V 貼上', image: preview });
      setTimeout(() => URL.revokeObjectURL(preview), 5000);
    } catch (error) {
      showToast({ title: '複製失敗', detail: String(error), isError: true });
    }
  }

  async function copyBatchText() {
    if (!batch.items.length) return showToast({ title: '還沒有區塊', detail: '先用「選元素」或「框範圍」加入區塊', isError: true });
    try {
      await navigator.clipboard.writeText(batchText(batch.items));
      showToast({ title: '已複製文字', detail: `${batch.items.length} 則註解` });
    } catch (error) {
      showToast({ title: '複製失敗', detail: String(error), isError: true });
    }
  }

  function toggleToolbar() {
    cancelActiveMode?.();
    toolbarPinned = toolbar.hidden;
    toolbar.hidden = !toolbarPinned;
    if (!toolbarPinned) setBatchActive(false);
  }

  pickerButton.onclick = startElementPicker;
  regionButton.onclick = startRegionSelect;
  batchButton.onclick = () => setBatchActive(!batch.active);
  panel.querySelector('.swap').onclick = () => panel.classList.toggle('left');
  panel.querySelector('.clear').onclick = clearBatch;
  panel.querySelector('.copy-text').onclick = copyBatchText;
  panel.querySelector('.finish').onclick = finishBatch;
  root.querySelector('.close').onclick = () => {
    cancelActiveMode?.();
    toolbarPinned = false;
    setBatchActive(false);
  };

  // Keep our typing away from the page's own handlers (e.g. single-key shortcuts).
  ['keydown', 'keyup', 'keypress', 'input', 'paste', 'copy', 'cut'].forEach((type) =>
    host.addEventListener(type, (event) => event.stopPropagation()),
  );

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === 'toggle-toolbar') toggleToolbar();
    if (message.type === 'start-picker') startElementPicker();
    if (message.type === 'start-region') startRegionSelect();
    if (message.type === 'toggle-batch') setBatchActive(!batch.active);
  });
}
