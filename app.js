/* 前端基础复习 · 考试复习网页 逻辑（纯静态，无依赖） */
(function () {
  'use strict';

  var STORAGE_KEY = 'exam-review-ts-v1';
  var TYPE_LABELS = { single: '单选题', judge: '判断题', multiple: '多选题' };
  var TYPE_FILTERS = [
    { key: 'all', label: '全部' },
    { key: 'single', label: '单选题' },
    { key: 'judge', label: '判断题' },
    { key: 'multiple', label: '多选题' }
  ];

  var QUESTION_MAP = {};
  QUESTIONS.forEach(function (q) { QUESTION_MAP[q.id] = q; });

  var state = loadState();
  var multipleSelected = [];
  var wrongSessionAnswered = {}; /* 错题重做时本次会话已作答的题 */
  var autoNextTimer = null; /* 单选/判断答对后自动跳下一题的定时器 */

  /* ---------- 状态与存储 ---------- */
  function defaultState() {
    return {
      typeFilter: 'all',
      shuffleMode: false,
      shuffleOrder: null,
      optionOrders: {},
      records: {},
      wrongIds: [],
      practiceIndex: 0,
      wrongIndex: 0,
      mode: 'practice'
    };
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && typeof data === 'object') {
          Object.keys(base).forEach(function (k) {
            if (data[k] !== undefined) base[k] = data[k];
          });
        }
      }
    } catch (e) { /* 忽略损坏的本地数据 */ }
    return base;
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- 题目列表 ---------- */
  function getFiltered() {
    var list = QUESTIONS.filter(function (q) {
      return state.typeFilter === 'all' || q.type === state.typeFilter;
    });
    if (state.shuffleMode && Array.isArray(state.shuffleOrder)) {
      var order = {};
      state.shuffleOrder.forEach(function (id, i) { order[id] = i; });
      list.sort(function (a, b) {
        var ia = order[a.id] === undefined ? 9999 : order[a.id];
        var ib = order[b.id] === undefined ? 9999 : order[b.id];
        return ia - ib;
      });
    }
    return list;
  }

  function sortedWrongIds() {
    return state.wrongIds.slice().sort(function (a, b) { return Number(a) - Number(b); });
  }

  function currentQuestion() {
    if (state.mode === 'wrong') {
      var ids = sortedWrongIds();
      if (!ids.length) return null;
      return QUESTION_MAP[ids[Math.min(state.wrongIndex, ids.length - 1)]];
    }
    var list = getFiltered();
    if (!list.length) return null;
    return list[Math.min(state.practiceIndex, list.length - 1)];
  }

  /* ---------- 乱序 ---------- */
  function shuffledIds() {
    var ids = QUESTIONS.map(function (q) { return q.id; });
    for (var i = ids.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = ids[i]; ids[i] = ids[j]; ids[j] = t;
    }
    return ids;
  }

  function buildOptionOrders() {
    var orders = {};
    QUESTIONS.forEach(function (q) {
      var values = q.options.map(function (o) { return o.value; });
      if (q.type === 'judge' || values.length <= 1) {
        orders[q.id] = values;
        return;
      }
      for (var i = values.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = values[i]; values[i] = values[j]; values[j] = t;
      }
      orders[q.id] = values;
    });
    return orders;
  }

  function toggleShuffle() {
    state.shuffleMode = !state.shuffleMode;
    if (state.shuffleMode) {
      state.shuffleOrder = shuffledIds();
      state.optionOrders = buildOptionOrders();
    } else {
      state.shuffleOrder = null;
      state.optionOrders = {};
    }
    state.practiceIndex = 0;
    multipleSelected = [];
    saveState();
    render();
  }

  function displayOptions(q) {
    var values = q.options.map(function (o) { return o.value; });
    var order = state.optionOrders[q.id];
    if (state.shuffleMode && Array.isArray(order) && order.length === values.length) {
      values = order.slice();
    }
    var labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    return values.map(function (v, i) {
      var opt = q.options.find(function (o) { return o.value === v; });
      return { label: labels[i] || String(i + 1), value: v, text: opt ? opt.text : '' };
    });
  }

  /* ---------- 判分 ---------- */
  function answerSet(q) {
    if (q.type === 'judge') return [q.answer];
    return q.answer.split('');
  }

  function isCorrect(q, selected) {
    var a = answerSet(q).slice().sort().join(',');
    var s = selected.slice().sort().join(',');
    return a === s;
  }

  function recordAnswer(q, selected) {
    var correct = isCorrect(q, selected);
    state.records[q.id] = { selected: selected.slice(), correct: correct, answered: true };
    if (correct) {
      state.wrongIds = state.wrongIds.filter(function (id) { return id !== q.id; });
    } else if (state.wrongIds.indexOf(q.id) === -1) {
      state.wrongIds.push(q.id);
    }
    multipleSelected = [];
    if (state.mode === 'wrong') wrongSessionAnswered[q.id] = true;
    saveState();
  }

  /* ---------- 操作 ---------- */
  function setFilter(key) {
    clearAutoNext();
    state.typeFilter = key;
    state.practiceIndex = 0;
    state.mode = 'practice';
    multipleSelected = [];
    saveState();
    render();
  }

  function clearAutoNext() {
    if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
  }

  /* 单选/判断题答对后，短暂显示“回答正确”再自动进入下一题；最后一题不跳 */
  function scheduleAutoNext(q) {
    clearAutoNext();
    if (state.mode !== 'practice') return;
    var list = getFiltered();
    if (state.practiceIndex >= list.length - 1) return;
    autoNextTimer = setTimeout(function () {
      autoNextTimer = null;
      if (state.mode !== 'practice') return;
      var cur = currentQuestion();
      if (!cur || cur.id !== q.id) return;
      move(1);
    }, 500);
  }

  function move(dir) {
    clearAutoNext();
    if (state.mode === 'wrong') {
      var ids = sortedWrongIds();
      state.wrongIndex = Math.min(Math.max(state.wrongIndex + dir, 0), Math.max(ids.length - 1, 0));
    } else {
      var list = getFiltered();
      state.practiceIndex = Math.min(Math.max(state.practiceIndex + dir, 0), Math.max(list.length - 1, 0));
    }
    multipleSelected = [];
    saveState();
    render();
  }

  function startWrongPractice() {
    clearAutoNext();
    state.mode = 'wrong';
    state.wrongIndex = 0;
    multipleSelected = [];
    wrongSessionAnswered = {};
    saveState();
    render();
  }

  function redoOne(id) {
    clearAutoNext();
    delete state.records[id];
    var ids = sortedWrongIds();
    var idx = ids.indexOf(id);
    state.mode = 'wrong';
    state.wrongIndex = idx >= 0 ? idx : 0;
    multipleSelected = [];
    wrongSessionAnswered = {};
    saveState();
    render();
  }

  function restart() {
    clearAutoNext();
    state.records = {};
    state.practiceIndex = 0;
    state.wrongIndex = 0;
    state.shuffleOrder = state.shuffleMode ? shuffledIds() : null;
    state.optionOrders = state.shuffleMode ? buildOptionOrders() : {};
    state.mode = 'practice';
    multipleSelected = [];
    saveState();
    render();
  }

  function clearWrong() {
    clearAutoNext();
    state.wrongIds = [];
    state.wrongIndex = 0;
    saveState();
    render();
  }

  /* ---------- 渲染辅助 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatAnswer(q, values) {
    if (q.type === 'judge') return values.join('、');
    return values.slice().sort().join('、');
  }

  function filterBarHtml() {
    var btns = TYPE_FILTERS.map(function (f) {
      var active = state.typeFilter === f.key ? ' active' : '';
      return '<button class="filter-btn' + active + '" data-action="filter" data-key="' + f.key + '">' +
        f.label + '</button>';
    }).join('');
    var shuffle = '<button class="filter-btn shuffle-btn' + (state.shuffleMode ? ' active' : '') + '" data-action="shuffle">乱序：' + (state.shuffleMode ? '开' : '关') + '</button>';
    return '<div class="type-filter"><span class="filter-label">题型：</span>' + btns + shuffle + '</div>';
  }

  function feedbackHtml(q, rec) {
    var ok = rec.correct;
    var answerText = formatAnswer(q, answerSet(q));
    var selectedText = formatAnswer(q, rec.selected);
    return '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
      '<p class="verdict">' + (ok ? '✓ 回答正确' : '✗ 回答错误') + '</p>' +
      '<p class="ans-line">你的答案：<span class="' + (ok ? 'ok-text' : 'bad-text') + '">' + esc(selectedText) + '</span>　正确答案：<span class="ok-text">' + esc(answerText) + '</span></p>' +
      '<div class="explain"><strong>解析：</strong>' + esc(q.explain) + '</div>' +
      '</div>';
  }

  function questionHtml(q, mode, idx, total) {
    var rec = state.records[q.id];
    var answered = mode === 'wrong' ? !!wrongSessionAnswered[q.id] : !!(rec && rec.answered);
    var opts = displayOptions(q);
    var correctSet = answerSet(q);
    var optionHtml = opts.map(function (o) {
      var cls = 'option';
      if (answered) {
        if (correctSet.indexOf(o.value) !== -1) cls += ' correct';
        else if (rec.selected.indexOf(o.value) !== -1) cls += ' wrong';
        cls += ' disabled';
      } else if (q.type === 'multiple') {
        if (multipleSelected.indexOf(o.value) !== -1) cls += ' selected';
      }
      return '<button class="' + cls + '" data-action="pick" data-value="' + esc(o.value) + '">' +
        '<span class="opt-label">' + o.label + '</span><span class="opt-text">' + esc(o.text) + '</span></button>';
    }).join('');

    var footer = '';
    if (q.type === 'multiple' && !answered) {
      footer = '<button class="btn primary" data-action="submit-multiple"' + (multipleSelected.length ? '' : ' disabled') + '>提交答案</button>';
    }
    if (answered) {
      footer += feedbackHtml(q, rec);
    }

    var meta = '<div class="q-meta"><span class="tag">' + TYPE_LABELS[q.type] + '</span>' +
      '<span class="tag ghost">' + esc(q.category) + '</span>' +
      '<span class="q-num">第 ' + q.id + ' 题</span></div>';

    var prevDis = idx > 0 ? '' : ' disabled';
    var nextDis = idx < total - 1 ? '' : ' disabled';
    var nav = '<div class="q-nav">' +
      '<button class="btn ghost" data-action="prev"' + prevDis + '>上一题</button>' +
      '<button class="btn ghost" data-action="next"' + nextDis + '>下一题</button>' +
      '</div>';

    return '<section class="card question">' + meta +
      '<h2 class="q-title">' + esc(q.question) + '</h2>' +
      '<div class="options">' + optionHtml + '</div>' +
      '<div class="q-actions">' + footer + '</div>' + nav + '</section>';
  }

  function practiceView() {
    var list = getFiltered();
    if (!list.length) {
      return filterBarHtml() + '<section class="card empty"><p>没有符合条件的题目。</p></section>';
    }
    var idx = Math.min(Math.max(state.practiceIndex, 0), list.length - 1);
    state.practiceIndex = idx;
    var nav = '<div class="nav-hint">题号导航可上下滑动查看全部</div>' +
      '<div class="nav-wrap">' + navGridHtml(list, idx) + '</div>' +
      '<div class="progress-line">第 ' + (idx + 1) + ' / ' + list.length + ' 题</div>';
    return filterBarHtml() + nav + questionHtml(list[idx], 'practice', idx, list.length);
  }

  /* 题号导航：按题型分组，显示每道题的作答状态，点击跳转 */
  function navGridHtml(list, curIdx) {
    var groups = [
      { type: 'single', label: '单选题' },
      { type: 'judge', label: '判断题' },
      { type: 'multiple', label: '多选题' }
    ];
    var html = '';
    groups.forEach(function (g) {
      var items = [];
      list.forEach(function (q, i) {
        if (q.type === g.type) items.push({ q: q, i: i });
      });
      if (!items.length) return;
      html += '<div class="q-group"><div class="q-group-title">' + g.label + '（' + items.length + ' 题）</div><div class="q-grid">';
      items.forEach(function (it) {
        var cls = 'q-dot';
        var rec = state.records[it.q.id];
        if (rec && rec.answered) cls += rec.correct ? ' ok' : ' bad';
        if (it.i === curIdx) cls += ' current';
        html += '<button class="' + cls + '" data-action="jump" data-index="' + it.i + '">' + it.q.id + '</button>';
      });
      html += '</div></div>';
    });
    return html;
  }

  function wrongPracticeView() {
    var ids = sortedWrongIds();
    if (!ids.length) {
      return '<section class="card empty"><p>错题集已经清空，太棒了！</p>' +
        '<button class="btn primary" data-action="go-practice">回到练习</button></section>';
    }
    var idx = Math.min(Math.max(state.wrongIndex, 0), ids.length - 1);
    state.wrongIndex = idx;
    var q = QUESTION_MAP[ids[idx]];
    return '<div class="filter-bar"><button class="btn ghost" data-action="go-practice">返回练习</button>' +
      '<button class="btn ghost" data-action="wrong-list">返回错题列表</button>' +
      '<button class="btn danger" data-action="clear-wrong">清空错题集</button>' +
      '<span class="hint">错题重做 ' + (idx + 1) + ' / ' + ids.length + ' · 答对后自动移出错题集</span></div>' +
      questionHtml(q, 'wrong', idx, ids.length);
  }

  function wrongListView() {
    var ids = sortedWrongIds();
    var head = '<div class="filter-bar">' +
      '<button class="btn ghost" data-action="go-practice">返回练习</button>' +
      '<button class="btn primary" data-action="wrong-practice"' + (ids.length ? '' : ' disabled') + '>重做错题</button>' +
      '<button class="btn danger" data-action="clear-wrong"' + (ids.length ? '' : ' disabled') + '>清空错题集</button>' +
      '</div>';
    if (!ids.length) {
      return head + '<section class="card empty"><p>还没有错题。答错的题会自动收进这里。</p></section>';
    }
    var cards = ids.map(function (id) {
      var q = QUESTION_MAP[id];
      var rec = state.records[id] || { selected: [] };
      return '<section class="card wrong-item">' +
        '<div class="q-meta"><span class="tag">' + TYPE_LABELS[q.type] + '</span>' +
        '<span class="tag ghost">' + esc(q.category) + '</span>' +
        '<span class="q-num">第 ' + q.id + ' 题</span></div>' +
        '<h3 class="q-title">' + esc(q.question) + '</h3>' +
        '<p class="ans-line">你的答案：<span class="bad-text">' + esc(formatAnswer(q, rec.selected)) + '</span>　正确答案：<span class="ok-text">' + esc(formatAnswer(q, answerSet(q))) + '</span></p>' +
        '<div class="explain"><strong>解析：</strong>' + esc(q.explain) + '</div>' +
        '<div class="q-actions"><button class="btn ghost" data-action="redo-one" data-id="' + esc(id) + '">重做本题</button></div>' +
        '</section>';
    }).join('');
    return head + cards;
  }

  function render() {
    var root = document.getElementById('root');
    var badge = document.getElementById('wrong-count');
    if (badge) badge.textContent = String(state.wrongIds.length);
    if (!root) return;
    if (state.mode === 'wrongList') { root.innerHTML = wrongListView(); return; }
    if (state.mode === 'wrong') { root.innerHTML = wrongPracticeView(); return; }
    root.innerHTML = practiceView();
    scrollCurrentDotIntoView();
  }

  /* 让题号导航里的当前题号始终滚动到可视区域内 */
  function scrollCurrentDotIntoView() {
    var wrap = document.querySelector('.nav-wrap');
    if (!wrap) return;
    var cur = wrap.querySelector('.q-dot.current');
    if (!cur) return;
    var wrapRect = wrap.getBoundingClientRect();
    var curRect = cur.getBoundingClientRect();
    if (curRect.top < wrapRect.top) {
      wrap.scrollTop -= (wrapRect.top - curRect.top) + 8;
    } else if (curRect.bottom > wrapRect.bottom) {
      wrap.scrollTop += (curRect.bottom - wrapRect.bottom) + 8;
    }
  }

  /* ---------- 事件 ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');

    if (action === 'filter') { setFilter(el.getAttribute('data-key')); return; }
    if (action === 'shuffle') { toggleShuffle(); return; }

    if (action === 'jump') {
      clearAutoNext();
      state.practiceIndex = Number(el.getAttribute('data-index'));
      state.mode = 'practice';
      multipleSelected = [];
      saveState();
      render();
      return;
    }

    if (action === 'pick') {
      var q = currentQuestion();
      if (!q) return;
      var rec = state.records[q.id];
      if (state.mode === 'wrong' ? wrongSessionAnswered[q.id] : (rec && rec.answered)) return;
      var value = el.getAttribute('data-value');
      if (q.type === 'multiple') {
        var i = multipleSelected.indexOf(value);
        if (i === -1) multipleSelected.push(value); else multipleSelected.splice(i, 1);
        render();
      } else {
        recordAnswer(q, [value]);
        render();
        if ((q.type === 'single' || q.type === 'judge') && isCorrect(q, [value])) scheduleAutoNext(q);
      }
      return;
    }

    if (action === 'submit-multiple') {
      var q2 = currentQuestion();
      if (!q2 || !multipleSelected.length) return;
      recordAnswer(q2, multipleSelected.slice());
      render();
      return;
    }

    if (action === 'prev') { move(-1); return; }
    if (action === 'next') { move(1); return; }
    if (action === 'open-wrong') {
      clearAutoNext();
      if (sortedWrongIds().length) {
        startWrongPractice();
      } else {
        state.mode = 'wrongList';
        saveState();
        render();
      }
      return;
    }
    if (action === 'wrong-list') { state.mode = 'wrongList'; saveState(); render(); return; }
    if (action === 'wrong-practice') { startWrongPractice(); return; }
    if (action === 'go-practice') { clearAutoNext(); state.mode = 'practice'; multipleSelected = []; saveState(); render(); return; }
    if (action === 'restart') { restart(); return; }
    if (action === 'clear-wrong') { clearWrong(); return; }
    if (action === 'redo-one') { redoOne(el.getAttribute('data-id')); return; }
  });

  render();
})();
