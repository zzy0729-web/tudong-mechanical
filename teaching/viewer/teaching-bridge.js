/*
 * 图懂机械 · 教学桥接脚本（运行在查看器 iframe 内，与教学外壳同源）
 * 职责：握手就绪、接收白名单教学指令、回调真实点选事件、手机端首屏适配。
 * 安全：仅信任父窗口来源；零件路径只来自外壳下发的 part-map，课件无法自行构造；不使用 eval。
 * 该脚本不重写三维引擎，只调用经实测的 ZwViewer 内部方法（非厂商公开 SDK，版本随查看器锁定）；
 * 启动时做方法存在检查（特性探测），缺少必需能力即报错且不进入就绪，避免静默失败。
 */
(function () {
  'use strict';

  var READY_PART_COUNT = 16;
  var SUPPRESS_MS = 800;          // 程序动作后该窗口内的 pick 一律标记为非真实点选
  var partMap = {};               // partId -> [['55','309'], ...]，同编号可含多个实例路径
  var allPaths = [];              // 汇总去重后的全部 16 个实例路径
  var booted = false;
  var readySent = false;          // 引擎首帧与组件树稳定、已对外宣告就绪后才为 true
  var lastPointerAt = 0;          // 真实鼠标/触摸时间戳
  var suppressUntil = 0;          // 程序派发抑制截止时间，期间 pick 不算 direct
  var pollTimer = null;

  function viewer() { return window.__teachingViewer || null; }

  // HTTP/HTTPS 下指定确切同源 targetOrigin；file:// 本地打开无法获知父 origin，只能用 '*'，
  // 但接收端仍强制 ev.source === window.parent 做实际窗口校验（见 originOk）。
  function postTarget() { return location.protocol === 'file:' ? '*' : location.origin; }
  function send(msg) {
    try { window.parent.postMessage(msg, postTarget()); } catch (e) { /* 父窗口未就绪时忽略 */ }
  }

  function originOk(ev) {
    if (ev.source !== window.parent) { return false; } // 实际窗口校验，拒绝任何其他发送方
    if (location.protocol === 'file:') {
      return ev.origin === location.origin || ev.origin === 'null' || ev.origin === 'file:' || ev.origin === '';
    }
    return ev.origin === location.origin; // HTTP 部署严格同源
  }

  function pathsOf(partId) {
    var groups = partMap[partId];
    if (!groups || !groups.length) { return null; }
    return groups.map(function (x) { return x.map(String); });
  }

  function rebuildAllPaths() {
    var seen = {}, out = [];
    Object.keys(partMap).forEach(function (pid) {
      (partMap[pid] || []).forEach(function (pa) {
        var key = pa.map(String).join(',');
        if (!seen[key]) { seen[key] = 1; out.push(pa.map(String)); }
      });
    });
    allPaths = out;
  }

  // 特性探测：必需的方法/信号缺失时返回缺失清单，由调用方判定不可用。
  function capabilityGaps(v) {
    var need = ['clearHiObj', 'setAutoClearHi', 'setObjVisiable', 'createExplodedView',
      'setStandView', 'createClipBox', 'render', 'getCompNameTree'];
    var miss = need.filter(function (n) { return typeof v[n] !== 'function'; });
    if (!v._dbMgr ||
      typeof v._dbMgr.getHiDispData !== 'function' ||
      typeof v._dbMgr.getMatrixByPath !== 'function' ||
      typeof v._dbMgr.setObjVisiable !== 'function') { miss.push('_dbMgr(highlight/visibility)'); }
    if (!v._picker && !v.signals) { miss.push('signals'); }
    if (!v.signals || !v.signals.pick || !v.signals.siderPick) { miss.push('signals.pick'); }
    return miss;
  }

  function armSuppress() { suppressUntil = Date.now() + SUPPRESS_MS; }

  // iframe 在移动端外壳中可能首帧尺寸为 0，导致 three 渲染器按 0×0 初始化且不自动恢复。
  function ensureRendererSize(v) {
    try {
      var r = v._renderer;
      if (!r || !r.domElement) { return false; }
      var host = document.getElementById('viewer');
      var W = (host && host.clientWidth) || window.innerWidth;
      var H = (host && host.clientHeight) || window.innerHeight;
      if (W > 0 && H > 0 && (r.domElement.width === 0 || r.domElement.height === 0)) {
        if (typeof r.setPixelRatio === 'function') { r.setPixelRatio(window.devicePixelRatio || 1); }
        r.setSize(W, H);
        return true;
      }
      return false;
    } catch (e) { return false; }
  }

  // 手机窄屏首屏适配：实测 zoom=0.52 可使本案例完整入画；桌面保持 1。失败向上抛出，由消息层回 error。
  function applyFit(v) {
    ensureRendererSize(v);
    if (typeof v.zoomAll !== 'function') { throw new Error('查看器缺少 zoomAll 方法，无法适应画面'); }
    v.zoomAll();
    var cam = v._actCamera;
    var target = window.innerWidth < 768 ? 0.52 : 1;
    if (cam && typeof cam.updateProjectionMatrix === 'function') {
      cam.zoom = target;
      cam.updateProjectionMatrix();
    }
    v.render();
  }

  // ---- 高亮：siderPick 信号每次强制单选并自动清高亮，无法累积；
  // 故对同编号的全部实例，直接经 _dbMgr.getHiDispData 构造高亮显示数据并加入 _pickScene。 ----
  function addHighlight(v, paths) {
    if (typeof v.clearHiObj === 'function') { v.clearHiObj(); }
    v.setAutoClearHi(false);
    paths.forEach(function (path) {
      var obj = {
        path: path.map(String), dispData: [], type: undefined,
        compare: function (o) { return this.path.join(',') === o.path.join(','); }
      };
      try { obj.matrix = v._dbMgr.getMatrixByPath(path).clone(); } catch (e) { /* matrix 为兜底，缺失不阻断 */ }
      v._dbMgr.getHiDispData(obj);
      obj.dispData.forEach(function (d) { v._pickScene.add(d); });
      v._pickList.push(obj);
    });
    v.setAutoClearHi(true); // 还原引擎默认交互，已建立的高亮不受影响
    v.render();
  }

  // ---- 可见性：showPart(false) 内部只取 _pickList[0]，无法表达多实例；
  // 改用 setObjVisiable 逐路径精确控制全部 16 个实例的显隐。 ----
  function showAllParts(v) {
    // 先调引擎原生 showPart(true) 复位其爆炸/可见性内部状态（避免后续 createExplodedView 读到空引用），
    // 再逐路径 setObjVisiable(true) 强制兜底，保证此前手动隔离隐藏的实例也全部恢复。
    if (typeof v.showPart === 'function') { try { v.showPart(true); } catch (e) { /* 原生恢复失败时以下方逐路径为准 */ } }
    allPaths.forEach(function (p) { v.setObjVisiable(p, true); });
    if (typeof v.clearHiObj === 'function') { v.clearHiObj(); }
    v.render();
  }

  function isolateParts(v, paths) {
    var keep = {};
    paths.forEach(function (p) { keep[p.join(',')] = true; });
    allPaths.forEach(function (p) { v.setObjVisiable(p, !!keep[p.join(',')]); });
    if (typeof v.clearHiObj === 'function') { v.clearHiObj(); }
    v.render();
  }

  function resetAll(v) {
    // 顺序贴近查看器原生稳定路径：先原生 showPart 复位内部状态，随即复位爆炸，避免在引擎中间态调用。
    if (typeof v.showPart === 'function') { v.showPart(true); }
    v.createExplodedView(0);
    // createClipBox(false) 仅在剖切确已开启时调用，否则引擎内部 remove 会缺监听报错。
    if (v._openCLip) { v.createClipBox(false); }
    // 再逐路径强制可见，确保此前手动隔离（setObjVisiable）隐藏的实例全部恢复。
    allPaths.forEach(function (p) { v.setObjVisiable(p, true); });
    if (typeof v.clearHiObj === 'function') { v.clearHiObj(); }
    v.setStandView('Isometric', 1);
    applyFit(v);
    v.render();
  }

  // 教学动作（白名单）。
  function runCommand(v, d) {
    var action = d.action, paths;
    switch (action) {
      case 'highlight':
        paths = pathsOf(d.partId);
        if (!paths) { throw new Error('未知零件编号：' + d.partId); }
        addHighlight(v, paths);
        return { highlighted: d.partId, instances: paths.length };

      case 'isolate':
        paths = pathsOf(d.partId);
        if (!paths) { throw new Error('未知零件编号：' + d.partId); }
        isolateParts(v, paths);
        return { isolated: d.partId, instances: paths.length };

      case 'showAll':
        showAllParts(v);
        return { showAll: true, instances: allPaths.length };

      case 'view':
        if (['Isometric', 'top', 'left', 'right', 'bottom', 'front', 'back'].indexOf(d.view) < 0) {
          throw new Error('未知视图：' + d.view);
        }
        v.setStandView(d.view, 1);
        v.render();
        return { view: d.view };

      case 'explode':
        if (typeof d.amount !== 'number' || d.amount < 0 || d.amount > 35) {
          throw new Error('爆炸幅度越界（允许 0–35）');
        }
        v.createExplodedView(d.amount);
        v.render();
        return { explode: d.amount };

      case 'reset':
        resetAll(v);
        return { reset: true };

      default:
        throw new Error('未知动作：' + String(action));
    }
  }

  // 查看器自身的演示控制（不属于课件动作白名单）。错误向上抛出，统一回 error 而非假装成功。
  function runViewControl(v, d) {
    switch (d.command) {
      case 'fit':
        applyFit(v);
        return { fit: true };
      case 'section-on': {
        v.createClipBox(true);
        var x = (v.selection.lowest.x + v.selection.highest.x) / 2;
        v.selection.setValue('x2', x);
        v.render();
        return { section: true };
      }
      case 'section-off':
        if (v._openCLip) { v.createClipBox(false); } // 失败则抛出，由消息层回 error
        v.render();
        return { section: false };
      default:
        throw new Error('未知查看器控制：' + String(d.command));
    }
  }

  function onMessage(ev) {
    if (!originOk(ev) || !ev.data || typeof ev.data !== 'object') { return; }
    var v = viewer();
    if (!v) { send({ type: 'error', id: ev.data.id, source: 'teaching-viewer', message: '查看器尚未就绪' }); return; }
    var d = ev.data;
    // 所有由外壳程序触发、会改变画面的指令都置抑制标志，避免其触发的 pick 被误判为真实反向点选。
    if (d.type === 'teaching-command' || d.type === 'teaching-view-control') { armSuppress(); }
    try {
      if (d.type === 'teaching-ping') {
        if (readySent) { sendReady(v); }
        return;
      }
      if (d.type === 'teaching-map') {
        if (!d.map || typeof d.map !== 'object') { throw new Error('映射数据无效'); }
        partMap = d.map;
        rebuildAllPaths();
        send({ type: 'ack', id: d.id, source: 'teaching-viewer',
          mapped: Object.keys(partMap).length, instances: allPaths.length });
        return;
      }
      if (d.type === 'teaching-command') {
        var out = runCommand(v, d);
        send(Object.assign({ type: 'ack', id: d.id, source: 'teaching-viewer' }, out));
        return;
      }
      if (d.type === 'teaching-view-control') {
        var r2 = runViewControl(v, d);
        send(Object.assign({ type: 'ack', id: d.id, source: 'teaching-viewer' }, r2));
        return;
      }
    } catch (e) {
      if (typeof console !== 'undefined' && console.error) { console.error('[teaching-bridge]', d && d.type, d && d.action, e && e.stack ? e.stack : e); }
      send({ type: 'error', id: d.id, source: 'teaching-viewer', message: e.message });
    }
  }

  function boot(v) {
    if (booted) { return; }
    var gaps = capabilityGaps(v);
    if (gaps.length) {
      clearInterval(pollTimer);
      send({ type: 'viewer-error', source: 'teaching-viewer',
        message: '查看器版本缺少必需能力，教学联动已停用：' + gaps.join('、') });
      return; // 不进入就绪，外壳保持错误态
    }
    booted = true;
    clearInterval(pollTimer);

    var mark = function () { lastPointerAt = Date.now(); };
    window.addEventListener('mouseup', mark, true);
    window.addEventListener('touchend', mark, true);

    v.signals.pick.add(function (items) {
      try {
        var now = Date.now();
        var byRealPointer = (now - lastPointerAt) < 600;
        var notSuppressed = now > suppressUntil; // 程序动作抑制窗口内不算真实点选
        var paths = (items || []).map(function (it) { return it.path.map(function (x) { return String(x); }); });
        var direct = byRealPointer && notSuppressed;
        send({ type: 'viewer-pick', source: 'teaching-viewer', paths: paths,
          direct: direct, programmatic: !notSuppressed });
      } catch (e) { /* 点选上报失败不影响主流程 */ }
    });

    window.addEventListener('message', onMessage);
    window.addEventListener('resize', function () {
      var vv = viewer();
      if (!vv) { return; }
      ensureRendererSize(vv);
      if (window.innerWidth < 768) { applyFit(vv); }
    });
    applyFit(v);
    var hostEl = document.getElementById('viewer');
    if (hostEl && typeof window.ResizeObserver === 'function') {
      var ro = new ResizeObserver(function () {
        var vv = viewer();
        if (vv && ensureRendererSize(vv)) { applyFit(vv); }
      });
      ro.observe(hostEl);
    }
    setTimeout(function () { var vv = viewer(); if (vv && ensureRendererSize(vv)) { applyFit(vv); } }, 400);
    // 组件树 DOM 与首帧渲染稳定后再宣告就绪，避免外壳首条命令撞上初始化中间态。
    setTimeout(function () { sendReady(viewer()); }, 460);
  }

  function sendReady(v) {
    if (readySent || !v) { return; }
    readySent = true;
    try { applyFit(v); } catch (e) { /* 适应画面失败不阻断就绪宣告，具体指令仍会如实回 error */ }
    send({ type: 'ready', source: 'teaching-viewer', partCount: READY_PART_COUNT,
      narrow: window.innerWidth < 768, version: v._version || null });
  }

  function poll() {
    var v = viewer();
    if (!v || !v._dbMgr) { return; }
    var t = [];
    try { v.getCompNameTree(t); } catch (e) { return; }
    if (t[0] && t[0].children && t[0].children.length === READY_PART_COUNT) { boot(v); }
  }

  pollTimer = setInterval(poll, 120);
  poll();
})();
