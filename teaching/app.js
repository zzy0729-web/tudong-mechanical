/* 图懂机械 · 教学外壳主逻辑
 * 纯原生 JS，无框架、无 eval、无外部网络依赖；所有动态文本一律 textContent 渲染。
 * 课件校验为内置手写规则校验，规则与 data/lesson.schema.json 对齐（非在浏览器内运行 JSON Schema 引擎）。 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var ACTIONS = ['highlight', 'isolate', 'showAll', 'view', 'explode', 'reset'];
  var VIEWS = ['Isometric', 'top', 'left', 'right', 'bottom', 'front', 'back'];
  var TOP_FIELDS = ['schemaVersion', 'caseId', 'goal', 'reviewStatus', 'aiGenerated', 'steps', 'quiz', 'uncertainties'];
  var STEP_FIELDS = ['id', 'text', 'sourceIds', 'action'];
  var ACTION_FIELDS = ['type', 'partId', 'view', 'amount'];
  var QUIZ_FIELDS = ['id', 'question', 'options', 'answerIndex', 'sourceIds', 'explanation'];
  var AIGEN_FIELDS = ['generator', 'generatedAt', 'promptRef', 'reviewNote'];
  var ZOOM_LEVELS = [1, 1.5, 2];

  var state = {
    partMap: null, factsById: {}, factIds: [], lessons: [], currentLesson: null,
    currentStep: 0, ready: false, hidden: false, mode: 'highlight', sectionOn: false,
    selectedPart: null, seq: 0, actionId: 0, chain: Promise.resolve(), pending: {}, answered: {}
  };

  /* ---------- 数据加载（HTTP 优先 fetch，file:// 兜底内嵌数据） ---------- */
  function loadJson(path, embKey) {
    return fetch(path).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .catch(function () {
        if (window.TUDONG_DATA && window.TUDONG_DATA[embKey]) { return window.TUDONG_DATA[embKey]; }
        throw new Error('无法加载 ' + path + '，且无内嵌兜底数据');
      });
  }

  /* ---------- 安全 DOM ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function svgEl(tag, cls) {
    var n = document.createElementNS(SVG_NS, tag);
    if (cls) { n.setAttribute('class', cls); }
    return n;
  }
  function isNonEmptyString(x) { return typeof x === 'string' && x.trim().length > 0; }

  /* ---------- 课件手写规则校验器（同时暴露给自动化测试） ----------
     与 lesson.schema.json 的字段、类型、长度、枚举、来源与答案边界保持一致，另含重复 id 与 aiGenerated 校验。 */
  function validateLesson(obj) {
    var errors = [];
    function err(m) { errors.push(m); }
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) { err('顶层必须是 JSON 对象'); return { ok: false, errors: errors }; }

    Object.keys(obj).forEach(function (k) { if (TOP_FIELDS.indexOf(k) < 0) { err('存在未知顶级字段：' + k); } });
    if (obj.schemaVersion !== '1.0') { err('schemaVersion 必须为 "1.0"'); }
    if (obj.caseId !== 'butterfly-zpt20') { err('caseId 必须为 "butterfly-zpt20"'); }
    if (!isNonEmptyString(obj.goal) || obj.goal.length < 4 || obj.goal.length > 120) { err('goal 需为 4–120 字字符串'); }
    if (['draft', 'approved'].indexOf(obj.reviewStatus) < 0) { err('reviewStatus 只能是 draft 或 approved'); }

    if (obj.aiGenerated !== undefined) {
      var ag = obj.aiGenerated;
      if (ag === null || typeof ag !== 'object' || Array.isArray(ag)) { err('aiGenerated 必须是对象'); }
      else {
        Object.keys(ag).forEach(function (k) { if (AIGEN_FIELDS.indexOf(k) < 0) { err('aiGenerated 含未知字段：' + k); } });
        if (!isNonEmptyString(ag.generator)) { err('aiGenerated.generator 必须为非空字符串'); }
        if (!isNonEmptyString(ag.generatedAt)) { err('aiGenerated.generatedAt 必须为非空字符串'); }
        ['promptRef', 'reviewNote'].forEach(function (k) {
          if (ag[k] !== undefined && typeof ag[k] !== 'string') { err('aiGenerated.' + k + ' 必须是字符串'); }
        });
      }
    }

    var partIds = {};
    state.partMap.parts.forEach(function (p) { partIds[p.partId] = true; });

    var stepIds = {};
    if (!Array.isArray(obj.steps) || obj.steps.length < 1 || obj.steps.length > 8) {
      err('steps 需为 1–8 个步骤的数组');
    } else {
      obj.steps.forEach(function (s, i) {
        var where = '第 ' + (i + 1) + ' 步';
        if (s === null || typeof s !== 'object' || Array.isArray(s)) { err(where + ' 必须是对象'); return; }
        Object.keys(s).forEach(function (k) { if (STEP_FIELDS.indexOf(k) < 0) { err(where + ' 含未知字段：' + k); } });
        if (!/^s[0-9]+$/.test(s.id || '')) { err(where + ' 的 id 需形如 s1'); }
        else if (stepIds[s.id]) { err('步骤 id 重复：' + s.id); } else { stepIds[s.id] = true; }
        if (!isNonEmptyString(s.text) || s.text.length < 4 || s.text.length > 240) { err(where + ' 的 text 需为 4–240 字'); }
        if (!Array.isArray(s.sourceIds) || s.sourceIds.length < 1 || s.sourceIds.length > 4) {
          err(where + ' sourceIds 需为 1–4 个来源的数组');
        } else {
          s.sourceIds.forEach(function (sid) {
            if (typeof sid !== 'string') { err(where + ' sourceIds 元素必须是字符串'); }
            else if (state.factIds.indexOf(sid) < 0) { err(where + ' 引用了不存在的来源：' + sid); }
          });
        }
        var a = s.action;
        if (!a || typeof a !== 'object' || Array.isArray(a)) { err(where + ' 缺少 action 对象'); return; }
        Object.keys(a).forEach(function (k) { if (ACTION_FIELDS.indexOf(k) < 0) { err(where + ' action 含未知字段：' + k); } });
        if (ACTIONS.indexOf(a.type) < 0) { err(where + ' action.type 非法：' + String(a.type)); }
        if (a.partId !== undefined) {
          if (typeof a.partId !== 'string' || !/^part_(0[1-9]|1[0-3])$/.test(a.partId)) { err(where + ' partId 格式非法：' + a.partId); }
          else if (a.type === 'highlight' || a.type === 'isolate') {
            if (!partIds[a.partId]) { err(where + ' ' + a.type + ' 引用了未知零件：' + a.partId); }
          }
        }
        if ((a.type === 'highlight' || a.type === 'isolate') && !a.partId) { err(where + ' ' + a.type + ' 必须带 partId'); }
        if (a.view !== undefined && (typeof a.view !== 'string' || VIEWS.indexOf(a.view) < 0)) { err(where + ' view 标识非法：' + a.view); }
        if (a.type === 'view' && VIEWS.indexOf(a.view) < 0) { err(where + ' view 动作必须带合法 view'); }
        if (a.amount !== undefined && (typeof a.amount !== 'number' || !isFinite(a.amount) || a.amount < 0 || a.amount > 35)) {
          err(where + ' explode amount 需为 0–35 的有限数值');
        }
        if (a.type === 'explode' && (typeof a.amount !== 'number' || !isFinite(a.amount))) { err(where + ' explode 动作必须带数值 amount'); }
      });
    }

    var quizIds = {};
    if (!Array.isArray(obj.quiz) || obj.quiz.length < 1 || obj.quiz.length > 10) {
      err('quiz 需为 1–10 道题的数组');
    } else {
      obj.quiz.forEach(function (q, i) {
        var where = '第 ' + (i + 1) + ' 题';
        if (q === null || typeof q !== 'object' || Array.isArray(q)) { err(where + ' 必须是对象'); return; }
        Object.keys(q).forEach(function (k) { if (QUIZ_FIELDS.indexOf(k) < 0) { err(where + ' 含未知字段：' + k); } });
        if (!/^q[0-9]+$/.test(q.id || '')) { err(where + ' id 需形如 q1'); }
        else if (quizIds[q.id]) { err('题目 id 重复：' + q.id); } else { quizIds[q.id] = true; }
        if (!isNonEmptyString(q.question) || q.question.length < 4 || q.question.length > 200) { err(where + ' question 需为 4–200 字'); }
        if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6) {
          err(where + ' options 需为 2–6 项');
        } else {
          q.options.forEach(function (o) { if (typeof o !== 'string' || !o.length || o.length > 60) { err(where + ' 选项需为 1–60 字非空字符串'); } });
          if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= q.options.length) { err(where + ' answerIndex 超出选项范围'); }
        }
        if (!Array.isArray(q.sourceIds) || q.sourceIds.length < 1) { err(where + ' 缺少 sourceIds 依据'); }
        else { q.sourceIds.forEach(function (sid) { if (typeof sid !== 'string' || state.factIds.indexOf(sid) < 0) { err(where + ' 来源无效：' + sid); } }); }
        if (!isNonEmptyString(q.explanation) || q.explanation.length < 2 || q.explanation.length > 240) { err(where + ' explanation 需为 2–240 字'); }
      });
    }
    if (!Array.isArray(obj.uncertainties) || obj.uncertainties.length > 10) { err('uncertainties 必须为 0–10 项数组'); }
    else { obj.uncertainties.forEach(function (u) { if (typeof u !== 'string' || u.length > 240) { err('uncertainties 元素需为 240 字以内字符串'); } }); }
    return { ok: errors.length === 0, errors: errors };
  }
  window.TudongValidator = { validateLesson: function (o) { return validateLesson(o); } };

  /* ---------- iframe 通信：确切 targetOrigin + 实际窗口校验 + 串行队列 + 操作序号 ---------- */
  function viewerFrame() { return $('viewer-frame'); }
  function postTarget() { return location.protocol === 'file:' ? '*' : location.origin; }
  function postViewer(msg) {
    var f = viewerFrame();
    if (f && f.contentWindow) { f.contentWindow.postMessage(msg, postTarget()); }
  }
  function request(type, payload) {
    return new Promise(function (resolve, reject) {
      var id = 'r' + (++state.seq);
      state.pending[id] = {
        resolve: resolve, reject: reject,
        timer: setTimeout(function () { delete state.pending[id]; reject(new Error('查看器响应超时，可点击“复位”恢复')); }, 6000)
      };
      postViewer(Object.assign({ type: type, id: id }, payload || {}));
    });
  }
  // 所有改变三维画面的调用串行执行，避免并发指令竞争；失败不中断后续任务。
  function enqueue(task) {
    var run = state.chain.then(task, task);
    state.chain = run.catch(function () { /* 单任务错误已在各自 catch 处理，队列继续 */ });
    return run;
  }
  function command(action, extra) { return enqueue(function () { return request('teaching-command', Object.assign({ action: action }, extra || {})); }); }
  function viewControl(cmd) { return enqueue(function () { return request('teaching-view-control', { command: cmd }); }); }

  window.addEventListener('message', function (ev) {
    var f = viewerFrame();
    if (!f || !f.contentWindow || ev.source !== f.contentWindow) { return; } // 必须来自查看器 iframe 窗口
    var locOk = location.protocol === 'file:' ?
      (ev.origin === location.origin || ev.origin === 'null' || ev.origin === 'file:' || ev.origin === '') :
      (ev.origin === location.origin);
    if (!locOk || !ev.data || ev.data.source !== 'teaching-viewer') { return; }
    var d = ev.data;
    if (d.type === 'ready') { onViewerReady(d); return; }
    if (d.type === 'ack' && state.pending[d.id]) { clearTimeout(state.pending[d.id].timer); state.pending[d.id].resolve(d); delete state.pending[d.id]; return; }
    if (d.type === 'error' && state.pending[d.id]) { clearTimeout(state.pending[d.id].timer); state.pending[d.id].reject(new Error(d.message || '查看器报错')); delete state.pending[d.id]; return; }
    if (d.type === 'viewer-pick') { onViewerPick(d); return; }
    if (d.type === 'viewer-error') { setStatus(d.message, 'error'); }
  });

  function setStatus(text, cls) {
    var s = $('viewer-status');
    s.textContent = text;
    s.className = 'viewer-status' + (cls ? ' ' + cls : '');
  }

  function onViewerReady(d) {
    state.ready = true;
    setStatus('查看器就绪 · 零件实例 ' + d.partCount + (d.version ? ' · 版本 ' + d.version : '') + (d.narrow ? ' · 手机适配' : ''), 'ready');
    var map = {};
    state.partMap.parts.forEach(function (p) { map[p.partId] = p.paths; });
    request('teaching-map', { map: map }).then(function (ack) {
      $('explode-range').disabled = false;
      if (ack && ack.instances) { setStatus('查看器就绪 · 已映射 ' + ack.mapped + ' 项 / ' + ack.instances + ' 个实例', 'ready'); }
      return loadDefaultLesson();
    }).catch(function (e) { setStatus('映射下发失败：' + e.message, 'error'); });
  }

  /* ---------- 渲染：热点与零件清单 ---------- */
  var STATUS_TEXT = { verified: '已验证', 'name-matched': '名称对应', candidate: '待复核', conflict: '规格待核' };

  function renderHotspotsAndList() {
    var svg = $('hotspot-svg');
    svg.innerHTML = '';
    var ul = $('part-list');
    ul.innerHTML = '';
    state.partMap.parts.forEach(function (p) {
      p.hotspots.forEach(function (h) {
        var g = svgEl('g', 'hs ' + (p.core ? 'core' : ''));
        g.dataset.part = p.partId;
        var hit, shape, label;
        if (h.shape === 'circle') {
          shape = svgEl('circle', 'hs-circle'); shape.setAttribute('cx', h.x); shape.setAttribute('cy', h.y); shape.setAttribute('r', h.r || 28);
          hit = svgEl('circle', 'hs-hit'); hit.setAttribute('cx', h.x); hit.setAttribute('cy', h.y); hit.setAttribute('r', Math.max(h.r || 28, 46));
          label = svgEl('text', 'hs-label'); label.setAttribute('x', h.x); label.setAttribute('y', h.y + 1); label.textContent = String(p.drawingIndex);
        } else {
          shape = svgEl('rect', 'hs-rect');
          shape.setAttribute('x', h.x - h.w / 2); shape.setAttribute('y', h.y - h.h / 2); shape.setAttribute('width', h.w); shape.setAttribute('height', h.h); shape.setAttribute('rx', 5);
          hit = svgEl('rect', 'hs-hit');
          hit.setAttribute('x', h.x - h.w / 2 - 14); hit.setAttribute('y', h.y - h.h / 2 - 12); hit.setAttribute('width', h.w + 28); hit.setAttribute('height', h.h + 24);
          label = svgEl('text', 'hs-label'); label.setAttribute('x', h.x); label.setAttribute('y', h.y + 1); label.textContent = String(p.drawingIndex);
        }
        g.appendChild(shape); g.appendChild(hit); g.appendChild(label);
        svg.appendChild(g);
      });
      var li = el('li', (p.core ? 'core' : ''));
      li.dataset.part = p.partId;
      li.appendChild(el('span', 'part-no', String(p.drawingIndex)));
      var name = el('div', 'part-name');
      var titleLine = el('div', 'part-title');
      titleLine.appendChild(el('span', null, p.drawingName));
      if (p.quantity > 1) { titleLine.appendChild(el('span', 'part-qty', '×' + p.quantity + ' 件')); }
      name.appendChild(titleLine);
      name.appendChild(el('div', 'part-meta', p.material + (p.standard ? ' · ' + p.standard : '')));
      li.appendChild(name);
      li.appendChild(el('span', 'tag ' + p.status, STATUS_TEXT[p.status] || p.status));
      li.addEventListener('click', function () { selectPart(p.partId); });
      ul.appendChild(li);
    });
  }

  function markActive(partId) {
    document.querySelectorAll('.hs,.partlist li').forEach(function (n) {
      n.classList.toggle('active', n.dataset.part === partId);
    });
  }

  function findPart(partId) {
    return state.partMap.parts.filter(function (p) { return p.partId === partId; })[0] || null;
  }

  /* 用 SVG 屏幕矩阵逆变换把指针坐标换回 viewBox，缩放/滚动后依旧精确；不支持时回退线性换算。 */
  function clientToSvg(clientX, clientY) {
    var svg = $('hotspot-svg');
    var ctm = typeof svg.getScreenCTM === 'function' ? svg.getScreenCTM() : null;
    if (ctm && window.DOMPoint) {
      var pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
      return { x: pt.x, y: pt.y };
    }
    var vb = svg.viewBox.baseVal, rc = svg.getBoundingClientRect();
    return {
      x: (clientX - rc.left) / rc.width * vb.width + vb.x,
      y: (clientY - rc.top) / rc.height * vb.height + vb.y
    };
  }
  function hotspotPartAt(clientX, clientY) {
    var q = clientToSvg(clientX, clientY), px = q.x, py = q.y;
    var best = null, bestD = Infinity;
    state.partMap.parts.forEach(function (p) {
      p.hotspots.forEach(function (h) {
        var dc = Math.hypot(px - h.x, py - h.y), inside = false;
        if (h.shape === 'circle') {
          inside = dc <= (h.r || 30) + 12;
        } else {
          inside = Math.abs(px - h.x) <= h.w / 2 + 10 && Math.abs(py - h.y) <= h.h / 2 + 10;
        }
        if (inside && dc < bestD) { bestD = dc; best = p.partId; }
      });
    });
    return best;
  }
  function bindHotspotDelegate() {
    $('hotspot-svg').addEventListener('click', function (e) {
      var pid = hotspotPartAt(e.clientX, e.clientY);
      if (pid) { selectPart(pid); }
    });
  }
  function partByPath(pathArr) {
    var key = pathArr.join(',');
    return state.partMap.parts.filter(function (p) {
      return p.paths.some(function (pa) { return pa.join(',') === key; });
    })[0] || null;
  }

  /* ---------- 选择零件（图纸/清单 → 模型）：成功确认后才提交选中态，过期结果不提交 ---------- */
  function selectPart(partId, opts) {
    opts = opts || {};
    var p = findPart(partId);
    if (!p) { return; }
    var myAction = ++state.actionId;       // 最新一次用户选择
    if (!opts.keepTab) { switchTab('model'); }
    if (!state.ready) { state.selectedPart = partId; markActive(partId); return; }
    setStatus('正在定位零件…');
    enqueue(function () {
      var chain = state.hidden ? request('teaching-command', { action: 'showAll' }).then(function () { state.hidden = false; }) : Promise.resolve();
      return chain.then(function () {
        if (state.mode === 'isolate') { return request('teaching-command', { action: 'isolate', partId: partId }); }
        return request('teaching-command', { action: 'highlight', partId: partId });
      });
    }).then(function (ack) {
      if (myAction !== state.actionId) { return; } // 已有更新的选择，丢弃过期成功回调
      state.selectedPart = partId;
      markActive(partId);
      if (state.mode === 'isolate') { state.hidden = true; }
      var n = (ack && ack.instances) || p.paths.length;
      setStatus('已联动 ' + p.drawingName + '（序号 ' + p.drawingIndex + '）· 全部 ' + n + ' 个实例', 'ready');
      syncStepFromPart(partId);
    }).catch(function (e) {
      if (myAction === state.actionId) { setStatus('操作未成功：' + e.message + '，可点“复位”恢复', 'error'); }
    });
  }

  function syncStepFromPart(partId) {
    if (!state.currentLesson) { return; }
    var idx = state.currentLesson.steps.findIndex(function (s) { return s.action && s.action.partId === partId; });
    if (idx >= 0) { state.currentStep = idx; renderStepState(); }
  }

  /* ---------- 反向点选（模型 → 图纸，仅真实指针；程序动作已在桥接端置 direct=false） ---------- */
  function onViewerPick(d) {
    if (!d.direct || !d.paths || !d.paths.length) { return; }
    var p = partByPath(d.paths[0]);
    if (p) { markActive(p.partId); state.selectedPart = p.partId; switchTab('drawing'); syncStepFromPart(p.partId); }
  }

  /* ---------- 课件 ---------- */
  function loadDefaultLesson() {
    var sel = $('lesson-select');
    var targetFile = state.lessons.index.defaultLesson;
    return loadLessonFile(targetFile).then(function () {
      state.lessons.index.lessons.forEach(function (m) {
        var o = el('option', null, m.title); o.value = m.file; sel.appendChild(o);
      });
      sel.value = targetFile;
    });
  }
  function applyLesson(lesson) {
    var vr = validateLesson(lesson);
    if (!vr.ok) { throw new Error('课件校验失败：' + vr.errors.join('；')); }
    state.currentLesson = lesson; state.currentStep = 0; state.answered = {};
    renderLesson();
    return goStep(0, true);
  }
  function loadLessonFile(file) {
    var p = (state.lessons && state.lessons.cache && state.lessons.cache[file]) ?
      Promise.resolve(state.lessons.cache[file]) :
      loadJson('data/lessons/' + file, 'lesson:' + file).then(function (ls) {
        state.lessons.cache[file] = ls; return ls;
      });
    return p.then(applyLesson);
  }

  function renderLesson() {
    var L = state.currentLesson;
    $('lesson-goal').textContent = '教学目标：' + L.goal;
    var sl = $('step-list'); sl.innerHTML = '';
    L.steps.forEach(function (s, i) {
      var li = el('li', 'step-item'); li.dataset.idx = i;
      li.appendChild(el('span', 'step-idx', String(i + 1)));
      li.appendChild(el('div', 'step-text', s.text));
      li.addEventListener('click', function () { goStep(i); });
      sl.appendChild(li);
    });
    $('step-indicator').textContent = '1 / ' + L.steps.length;
    var ub = $('uncertain-box');
    if (L.uncertainties && L.uncertainties.length) {
      ub.hidden = false;
      var ul = $('uncertain-list'); ul.innerHTML = '';
      L.uncertainties.forEach(function (u) { ul.appendChild(el('li', null, u)); });
    } else { ub.hidden = true; }
    renderQuiz();
    renderStepState();
  }

  function renderStepState() {
    var L = state.currentLesson; if (!L) { return; }
    document.querySelectorAll('.step-item').forEach(function (n, i) {
      n.classList.toggle('current', i === state.currentStep);
      n.classList.toggle('done', i < state.currentStep);
    });
    $('step-indicator').textContent = (state.currentStep + 1) + ' / ' + L.steps.length;
    var s = L.steps[state.currentStep];
    var box = $('step-sources'); box.innerHTML = '';
    (s.sourceIds || []).forEach(function (sid) {
      var f = state.factsById[sid];
      var chip = el('span', 'src-chip', sid);
      chip.title = f ? f.text : sid;
      chip.addEventListener('click', function () { focusSource(sid); });
      box.appendChild(chip);
    });
  }

  function focusSource(sid) {
    var m = String(sid).match(/(?:bom|part)-(\d{2})$/);
    if (m) { selectPart('part_' + m[1]); }
  }

  function actionText(a) {
    var map = { highlight: '高亮', isolate: '单独显示', showAll: '全部显示', view: '切换视图', explode: '爆炸展开', reset: '复位' };
    var txt = map[a.type] || a.type;
    if (a.partId) {
      var pp = findPart(a.partId);
      txt += ' · ' + (pp ? pp.drawingName : a.partId);
    }
    if (a.view) { txt += ' · 视图 ' + a.view; }
    if (typeof a.amount === 'number') { txt += ' · 幅度 ' + a.amount; }
    return txt;
  }

  // 步骤态在 reset+动作成功确认后才提交；失败保持原步骤并提示可恢复。
  function goStep(i, initial) {
    var L = state.currentLesson;
    if (!L || i < 0 || i >= L.steps.length) { return Promise.resolve(); }
    var myAction = ++state.actionId;
    switchTab('model');
    if (!state.ready) { state.currentStep = i; renderStepState(); return Promise.resolve(); }
    var s = L.steps[i], a = s.action;
    setStatus('正在执行第 ' + (i + 1) + ' 步…');
    return enqueue(function () {
      return request('teaching-command', { action: 'reset' }).then(function () {
        state.hidden = false; state.sectionOn = false; $('btn-section').setAttribute('aria-pressed', 'false');
        $('explode-range').value = 0; $('explode-value').textContent = '0';
        var extra = {};
        if (a.partId) { extra.partId = a.partId; }
        if (a.view) { extra.view = a.view; }
        if (typeof a.amount === 'number') { extra.amount = a.amount; }
        return request('teaching-command', Object.assign({ action: a.type }, extra));
      }).then(function (ack) {
        if (myAction !== state.actionId) { return; }
        state.currentStep = i;
        renderStepState();
        markActive(a.partId || null);
        if (a.partId) { state.selectedPart = a.partId; }
        if (a.type === 'isolate') { state.hidden = true; }
        if (typeof a.amount === 'number') { $('explode-range').value = a.amount; $('explode-value').textContent = a.amount; }
        var inst = ack && ack.instances ? ' · ' + ack.instances + ' 个实例' : '';
        setStatus('第 ' + (i + 1) + ' 步已完成' + inst, 'ready');
      });
    }).catch(function (e) {
      if (myAction === state.actionId) { setStatus('步骤执行未成功：' + e.message + '，可点“复位”恢复', 'error'); }
    });
  }

  /* ---------- 识图题 ---------- */
  function renderQuiz() {
    var L = state.currentLesson, box = $('quiz-list'); box.innerHTML = '';
    $('quiz-count').textContent = L.quiz.length;
    L.quiz.forEach(function (q) {
      var card = el('div', 'quiz-item');
      card.appendChild(el('div', 'quiz-q', q.id + '．' + q.question));
      q.options.forEach(function (opt, oi) {
        var b = el('button', 'quiz-opt', String.fromCharCode(65 + oi) + '. ' + opt);
        b.type = 'button';
        b.addEventListener('click', function () { answerQuiz(q, oi, card); });
        card.appendChild(b);
      });
      var ex = el('div', 'quiz-explain'); ex.hidden = true;
      var src = el('div', 'quiz-src'); src.hidden = true;
      card.appendChild(ex); card.appendChild(src);
      card.dataset.qid = q.id;
      box.appendChild(card);
    });
  }
  function answerQuiz(q, oi, card) {
    if (state.answered[q.id]) { return; }
    state.answered[q.id] = oi;
    var btns = card.querySelectorAll('.quiz-opt');
    btns.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === q.answerIndex) { b.classList.add('correct'); }
      if (idx === oi && oi !== q.answerIndex) { b.classList.add('wrong'); }
    });
    var ex = card.querySelector('.quiz-explain');
    ex.hidden = false; ex.textContent = (oi === q.answerIndex ? '回答正确。' : '回答错误。') + q.explanation;
    var src = card.querySelector('.quiz-src');
    src.hidden = false; src.textContent = '依据：' + q.sourceIds.join('、');
  }

  /* ---------- 手机 Tab ---------- */
  function switchTab(name) {
    document.querySelectorAll('.panel').forEach(function (p) { p.classList.toggle('active', p.dataset.panel === name); });
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('active', t.dataset.tab === name); });
  }

  /* ---------- 教师备课：输入版本绑定 + 完整预览 + 审核前重校验 ---------- */
  function renderPreview(lesson) {
    var pv = $('prepare-preview');
    pv.innerHTML = '';
    pv.appendChild(el('h4', null, '完整预览：' + lesson.goal));
    pv.appendChild(el('div', 'pv-line', '审核状态：' + (lesson.reviewStatus === 'approved' ? 'approved' : 'draft（审核通过后才写入）')));
    if (lesson.aiGenerated) {
      var ag = lesson.aiGenerated;
      pv.appendChild(el('div', 'pv-line', '生成信息：' + [ag.generator, ag.generatedAt, ag.promptRef, ag.reviewNote].filter(Boolean).join(' · ')));
    }
    var sh = el('div', 'pv-sub', '讲解步骤（' + lesson.steps.length + '）'); pv.appendChild(sh);
    lesson.steps.forEach(function (s, i) {
      var card = el('div', 'pv-block');
      card.appendChild(el('div', 'pv-bt', (i + 1) + '. [' + s.id + '] ' + s.text));
      card.appendChild(el('div', 'pv-line', '动作：' + actionText(s.action)));
      card.appendChild(el('div', 'pv-line', '来源：' + s.sourceIds.join('、')));
      pv.appendChild(card);
    });
    var qh = el('div', 'pv-sub', '识图题（' + lesson.quiz.length + '）'); pv.appendChild(qh);
    lesson.quiz.forEach(function (q, i) {
      var card = el('div', 'pv-block');
      card.appendChild(el('div', 'pv-bt', (i + 1) + '. [' + q.id + '] ' + q.question));
      q.options.forEach(function (o, oi) {
        card.appendChild(el('div', 'pv-line pv-opt' + (oi === q.answerIndex ? ' pv-answer' : ''),
          String.fromCharCode(65 + oi) + '. ' + o + (oi === q.answerIndex ? '（正确答案）' : '')));
      });
      card.appendChild(el('div', 'pv-line', '解析：' + q.explanation));
      card.appendChild(el('div', 'pv-line', '依据：' + q.sourceIds.join('、')));
      pv.appendChild(card);
    });
    pv.appendChild(el('div', 'pv-sub', '未核实 / 待核对事项'));
    pv.appendChild(el('div', 'pv-line', lesson.uncertainties.length ? lesson.uncertainties.join('；') : '无'));
  }

  function initPrepare() {
    var mask = $('prepare-mask');
    var input = $('prepare-input');
    var btnApprove = $('prepare-approve');
    var box = $('validate-result');
    var pv = $('prepare-preview');
    var approved = { snapshot: null, lesson: null };

    function lockApprove(reason) {
      btnApprove.disabled = true;
      btnApprove._lesson = null;
      approved.snapshot = null;
      approved.lesson = null;
      if (reason) {
        box.className = 'validate-result show fail';
        box.innerHTML = '';
        box.appendChild(el('div', null, reason));
      }
      pv.hidden = true; pv.innerHTML = '';
    }

    $('btn-prepare').addEventListener('click', function () { mask.hidden = false; });
    $('prepare-close').addEventListener('click', function () { mask.hidden = true; });
    mask.addEventListener('click', function (e) { if (e.target === mask) { mask.hidden = true; } });

    // 任何输入变化都立即作废上一次校验结果，杜绝“审核旧对象”。
    input.addEventListener('input', function () {
      if (approved.lesson || !btnApprove.disabled) { lockApprove('输入内容已变更，上一次校验结果已作废，请重新校验。'); }
    });

    $('prepare-sample').addEventListener('click', function () {
      var bad = {
        schemaVersion: '2.0', caseId: 'wrong-case', goal: '错误样例', reviewStatus: 'draft',
        steps: [{ id: 's1', text: '定位一个不存在的零件并执行非法动作。', sourceIds: ['not-exist-id'],
          action: { type: 'teleport', partId: 'part_99' } }],
        quiz: [{ id: 'q1', question: '无来源且答案越界的题', options: ['A', 'B'], answerIndex: 5, sourceIds: [], explanation: '' }],
        uncertainties: []
      };
      input.value = JSON.stringify(bad, null, 2);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    $('prepare-validate').addEventListener('click', function () {
      lockApprove(); // 校验开始即清空待审对象
      box.className = 'validate-result show';
      var raw = input.value, parsed;
      try { parsed = JSON.parse(raw); }
      catch (e) { lockApprove('JSON 解析失败（损坏 JSON）：' + e.message); return; }
      var vr = validateLesson(parsed);
      if (!vr.ok) {
        lockApprove();
        box.className = 'validate-result show fail';
        box.appendChild(el('div', null, '校验未通过，已拒绝导入：'));
        var ul = el('ul'); vr.errors.forEach(function (m) { ul.appendChild(el('li', null, m)); }); box.appendChild(ul);
        return;
      }
      approved.lesson = parsed; approved.snapshot = raw;
      box.className = 'validate-result show ok';
      box.textContent = '校验通过（草稿）。共 ' + parsed.steps.length + ' 个步骤、' + parsed.quiz.length +
        ' 道题；请在下方完整预览核对，审核通过后才会加入可选课件。';
      pv.hidden = false;
      renderPreview(parsed);
      btnApprove.disabled = false;
      btnApprove._lesson = parsed;
    });

    btnApprove.addEventListener('click', function () {
      if (btnApprove.disabled || !approved.lesson) { setStatus('请先通过校验再审核', 'error'); return; }
      var raw = input.value;
      if (raw !== approved.snapshot) { lockApprove('输入与校验时不一致，请重新校验后再审核。'); return; }
      var reparsed;
      try { reparsed = JSON.parse(raw); }
      catch (e) { lockApprove('当前内容已损坏：' + e.message); return; }
      var vr2 = validateLesson(reparsed);
      if (!vr2.ok) {
        lockApprove();
        box.className = 'validate-result show fail';
        box.appendChild(el('div', null, '审核前复校验未通过，已拒绝：'));
        var ul2 = el('ul'); vr2.errors.forEach(function (m) { ul2.appendChild(el('li', null, m)); }); box.appendChild(ul2);
        return;
      }
      var lesson = reparsed;
      lesson.reviewStatus = 'approved'; // 审核动作只能由教师在 UI 完成
      var file = 'lesson-custom-' + Date.now() + '.json';
      var sel = $('lesson-select');
      state.lessons.cache[file] = lesson;
      var o = el('option', null, '自定义课件 · ' + lesson.goal.slice(0, 12)); o.value = file; sel.appendChild(o);
      sel.value = file;
      loadLessonFile(file);
      var blob = new Blob([JSON.stringify(lesson, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
      lockApprove();
      mask.hidden = true;
      setStatus('新课件已审核并加入（仅当前审核内容）', 'ready');
    });
  }

  /* ---------- 模型控件与图纸缩放 ---------- */
  function initControls() {
    $('btn-fit').addEventListener('click', function () {
      viewControl('fit').catch(function (e) { setStatus('适应画面失败：' + e.message, 'error'); });
    });
    $('btn-showall').addEventListener('click', function () {
      var myAction = ++state.actionId;
      command('showAll').then(function () {
        if (myAction !== state.actionId) { return; }
        state.hidden = false; markActive(null); state.selectedPart = null; setStatus('已恢复全部零件显示', 'ready');
      }).catch(function (e) { if (myAction === state.actionId) { setStatus(e.message, 'error'); } });
    });
    $('btn-section').addEventListener('click', function () {
      var want = !state.sectionOn;
      viewControl(want ? 'section-on' : 'section-off').then(function () {
        state.sectionOn = want;
        $('btn-section').setAttribute('aria-pressed', String(want));
        setStatus(want ? '已开启空间剖切（示意）' : '已关闭空间剖切', 'ready');
      }).catch(function (e) { setStatus('剖切操作未成功：' + e.message + '，可点“复位”恢复', 'error'); });
    });
    $('btn-reset').addEventListener('click', resetView);

    var range = $('explode-range');
    range.addEventListener('input', function () {
      $('explode-value').textContent = range.value;
      if (state.ready) { command('explode', { amount: Number(range.value) }).catch(function (e) { setStatus(e.message, 'error'); }); }
    });

    var modeWrap = el('div', 'model-tools');
    var bHi = el('button', 'btn mini', '模式：高亮');
    var bIs = el('button', 'btn mini', '模式：单独显示');
    function setMode(m) {
      state.mode = m;
      bHi.classList.toggle('primary', m === 'highlight');
      bIs.classList.toggle('primary', m === 'isolate');
    }
    bHi.type = bIs.type = 'button';
    bHi.addEventListener('click', function () {
      setMode('highlight');
      if (state.hidden && state.ready) {
        command('showAll').then(function () { state.hidden = false; markActive(null); state.selectedPart = null; })
          .catch(function (e) { setStatus(e.message, 'error'); });
      }
    });
    bIs.addEventListener('click', function () { setMode('isolate'); });
    setMode('highlight');
    modeWrap.appendChild(bHi); modeWrap.appendChild(bIs);
    document.querySelector('.panel-model .panel-head').appendChild(modeWrap);

    // 图纸缩放：仅用布局宽度百分比（不与 transform 叠加），img/SVG 随容器等比放大，滚动条由外层提供。
    var stage = $('drawing-stage'), zoomIdx = 0;
    function applyScale() { stage.style.width = (ZOOM_LEVELS[zoomIdx] * 100) + '%'; stage.dataset.zoom = String(ZOOM_LEVELS[zoomIdx]); }
    $('img-zoom-in').addEventListener('click', function () { zoomIdx = Math.min(ZOOM_LEVELS.length - 1, zoomIdx + 1); applyScale(); });
    $('img-zoom-out').addEventListener('click', function () { zoomIdx = Math.max(0, zoomIdx - 1); applyScale(); });
    $('img-zoom-fit').addEventListener('click', function () { zoomIdx = 0; applyScale(); });
    applyScale();

    document.querySelectorAll('.tab').forEach(function (t) {
      t.addEventListener('click', function () { switchTab(t.dataset.tab); });
    });
    document.querySelectorAll('.step-nav button').forEach(function (b) {
      b.addEventListener('click', function () {
        var d = b.id === 'step-next' ? 1 : -1;
        goStep(state.currentStep + d);
      });
    });
    $('lesson-select').addEventListener('change', function (e) { loadLessonFile(e.target.value); });
  }

  function resetView() {
    if (!state.ready) { return; }
    var myAction = ++state.actionId;
    command('reset').then(function () {
      if (myAction !== state.actionId) { return; }
      state.hidden = false; state.sectionOn = false; state.selectedPart = null;
      $('btn-section').setAttribute('aria-pressed', 'false');
      $('explode-range').value = 0; $('explode-value').textContent = '0'; markActive(null);
      setStatus('已复位到等轴测整体视图', 'ready');
    }).catch(function (e) { if (myAction === state.actionId) { setStatus('复位未成功：' + e.message, 'error'); } });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    Promise.all([
      loadJson('data/part-map.json', 'partMap'),
      loadJson('data/facts.json', 'facts'),
      loadJson('data/lesson.schema.json', 'schema'),
      loadJson('data/lessons/index.json', 'lessonIndex')
    ]).then(function (r) {
      state.partMap = r[0];
      r[1].facts.forEach(function (f) { state.factsById[f.id] = f; state.factIds.push(f.id); });
      state.lessons = { index: r[3], cache: {} };
      renderHotspotsAndList();
      bindHotspotDelegate();
      initControls(); initPrepare();
      return Promise.all(state.lessons.index.lessons.map(function (m) {
        return loadJson('data/lessons/' + m.file, 'lesson:' + m.file).then(function (ls) { state.lessons.cache[m.file] = ls; });
      }));
    }).then(function () {
      setStatus('正在加载三维查看器…');
      postViewer({ type: 'teaching-ping', id: 'ping' });
    }).catch(function (e) {
      setStatus('初始化失败：' + e.message, 'error');
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
