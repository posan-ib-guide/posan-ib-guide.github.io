/* 예시 문제 · 탐구 질문 화면
   데이터: data/exam-1.js, data/exam-2.js, data/rq.js   수식: vendor/katex (처음 필요할 때 불러옵니다) */

/* ---------- 수식 ---------- */
let katexState = 0; // 0 없음, 1 불러오는 중, 2 준비됨, 3 실패
function ensureKatex() {
  if (katexState) return;
  katexState = 1;
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = './vendor/katex/katex.css';
  document.head.appendChild(css);
  const js = document.createElement('script');
  js.src = './vendor/katex/katex.min.js';
  js.onload = () => { katexState = 2; renderMathIn(document); };
  js.onerror = () => { katexState = 3; };
  document.head.appendChild(js);
}
// 수식 뒤의 조사는 붙여 씁니다: "$L$ 을" → "L을"
const JOSA = /^ (은|는|이|가|을|를|의|에|에서|에는|로|으로|와|과|도|만|만큼|이고|이며|이므로|이면|이라|이라고|이라는|라고|라는|입니다|일|임을|임|인|배|개)(?=[\s.,)(]|$)/;
function rich(s) {
  return String(s).split('$').map((seg, i) => i % 2
    ? '<span class="tex" data-tex="' + esc(seg) + '">' + esc(seg) + '</span>'
    : esc(i ? seg.replace(JOSA, '$1') : seg).replace(/\n/g, '<br>')).join('');
}
// 소문항 번호: a → (a), a(i) → (a)(i), 1(a) → 1(a)
function partLabel(l) {
  if (!l) return '';
  if (/^[a-z]$/.test(l)) return '(' + l + ')';
  const m = l.match(/^([a-z])(\(.+\))$/);
  return m ? '(' + m[1] + ')' + m[2] : esc(l);
}
function renderMathIn(root) {
  const nodes = root.querySelectorAll('.tex:not([data-done])');
  if (!nodes.length) return;
  if (katexState !== 2) { ensureKatex(); return; }
  nodes.forEach((n) => {
    try { katex.render(n.dataset.tex, n, { throwOnError: false, strict: 'ignore' }); } catch (e) { n.textContent = n.dataset.tex; }
    n.dataset.done = '1';
  });
}

/* ---------- 그림 ---------- */
function figXY(f) {
  const W = 520, H = 330, L = 62, R = 14, T = 14, B = 54;
  const [x0, x1, dx] = f.xr, [y0, y1, dy] = f.yr;
  const X = (v) => L + (v - x0) / (x1 - x0) * (W - L - R), Y = (v) => H - B - (v - y0) / (y1 - y0) * (H - T - B);
  const fx = (v) => String(+v.toFixed(3));
  let s = '';
  for (let v = x0; v <= x1 + 1e-9; v += dx) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)"/><text x="' + X(v) + '" y="' + (H - B + 19) + '" text-anchor="middle">' + fx(v) + '</text>';
  for (let v = y0; v <= y1 + 1e-9; v += dy) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--line)"/><text x="' + (L - 8) + '" y="' + (Y(v) + 5) + '" text-anchor="end">' + fx(v) + '</text>';
  s += '<path d="M' + L + ' ' + T + 'V' + (H - B) + 'H' + (W - R) + '" fill="none" stroke="var(--ink)" stroke-width="1.6"/>';
  (f.lines || []).forEach((l) => { s += '<line x1="' + X(l[0]) + '" y1="' + Y(l[1]) + '" x2="' + X(l[2]) + '" y2="' + Y(l[3]) + '" stroke="var(--ink)" stroke-width="1.8"/>'; });
  f.series.forEach((se, k) => {
    if (se.join) s += '<polyline points="' + se.pts.map((p) => X(p[0]) + ',' + Y(p[1])).join(' ') + '" fill="none" stroke="var(--ink)" stroke-width="1.8"' + (k ? ' stroke-dasharray="6 5"' : '') + '/>';
    se.pts.forEach((p, i) => {
      const e = Array.isArray(se.ey) ? se.ey[i] : se.ey;
      if (e) s += '<path d="M' + X(p[0]) + ' ' + Y(p[1] - e) + 'V' + Y(p[1] + e) + 'm-5 0h10M' + (X(p[0]) - 5) + ' ' + Y(p[1] - e) + 'h10" stroke="var(--ink)" stroke-width="1.5" fill="none"/>';
      s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4.2" fill="' + (k ? 'var(--surface)' : 'var(--ink)') + '" stroke="var(--ink)" stroke-width="1.8"/>';
    });
    if (se.name) { const q = se.pts[se.pts.length - 1]; s += '<text x="' + X(q[0]) + '" y="' + (Y(q[1]) - 12) + '" text-anchor="end" font-weight="700">' + esc(se.name) + '</text>'; }
  });
  s += '<text x="' + (L + (W - L - R) / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-weight="700">' + esc(f.x) + '</text>' +
    '<text transform="translate(16 ' + (T + (H - T - B) / 2) + ') rotate(-90)" text-anchor="middle" font-weight="700">' + esc(f.y) + '</text>';
  const desc = f.series.map((se) => (se.name ? se.name + ': ' : '') + se.pts.map((p) => '(' + p.join(', ') + ')').join(' ')).join('; ');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(f.y + ' 대 ' + f.x + ' 그래프. ' + desc) + '" font-size="14" fill="var(--ink)">' + s + '</svg>';
}
function figEcon(k) {
  const g = (d, w, dash) => '<path d="' + d + '" fill="none" stroke="var(--ink)" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="5 5"' : '') + '/>';
  const t = (x, y, s, a, b) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '"' + (b ? ' font-weight="700"' : '') + '>' + s + '</text>';
  const ax = g('M60 20V270H430', 1.8) + t(52, 30, 'P', 'end', 1) + t(430, 290, 'Q', 'end', 1);
  if (k === 'tax') {
    // Qd=120-2P, Qs=-20+2P, 세금 10. 좌표: x=60+Q*4.6 (Q 0~75), y=270-(P-5)*4.2 (P 5~62)
    const X = (q) => 60 + q * 4.6, Y = (p) => 270 - (p - 5) * 4.2;
    return '<svg viewBox="0 0 460 300" role="img" aria-label="종량세 10달러 부과 그래프. 소비자 가격 35에서 40, 생산자 가격 30, 거래량 50에서 40" font-size="14" fill="var(--ink)">' +
      '<rect x="60" y="' + Y(40) + '" width="' + (X(40) - 60) + '" height="' + (Y(30) - Y(40)) + '" fill="var(--exam-soft)"/>' +
      '<path d="M' + X(40) + ' ' + Y(40) + 'L' + X(50) + ' ' + Y(35) + 'L' + X(40) + ' ' + Y(30) + 'Z" fill="var(--ia-soft)" stroke="var(--ia)"/>' + ax +
      g('M' + X(4) + ' ' + Y(58) + 'L' + X(74) + ' ' + Y(23)) + t(X(74) + 4, Y(23) + 5, 'D', 'start', 1) +
      g('M' + X(0) + ' ' + Y(10) + 'L' + X(74) + ' ' + Y(47)) + t(X(74) + 4, Y(47) + 5, 'S', 'start', 1) +
      g('M' + X(0) + ' ' + Y(20) + 'L' + X(70) + ' ' + Y(55)) + t(X(70) + 4, Y(55) + 2, 'S + 세금', 'start', 1) +
      g('M60 ' + Y(40) + 'H' + X(40) + 'V270M60 ' + Y(35) + 'H' + X(50) + 'V270M60 ' + Y(30) + 'H' + X(40), 1.2, 1) +
      t(54, Y(40) + 5, '40', 'end') + t(54, Y(35) + 5, '35', 'end') + t(54, Y(30) + 5, '30', 'end') + t(X(40), 287, '40', 'middle') + t(X(50), 287, '50', 'middle') +
      t(X(18), Y(36.5), '조세 수입', 'middle') + '</svg>';
  }
  return '<svg viewBox="0 0 460 300" role="img" aria-label="소비의 부정적 외부효과 그래프. 시장 소비량이 사회적 최적량보다 많다" font-size="14" fill="var(--ink)">' +
    '<path d="M205 162.5L262 130L262 195Z" fill="var(--ia-soft)" stroke="var(--ia)"/>' + ax +
    g('M80 233.8L385 59.5') + t(388, 48, 'MPC = MSC', 'middle', 1) + g('M100 37.5L385 200.4') + t(389, 206, 'MPB', 'start', 1) + g('M80 91.1L330 233.9') + t(334, 240, 'MSB', 'start', 1) +
    g('M205 162.5V270M262 130V270', 1.2, 1) + t(205, 287, 'Q최적', 'middle') + t(264, 287, 'Q시장', 'middle') + t(284, 136, '후생 손실', 'start', 1) + '</svg>';
}
const FIG_SVG = {
  slope: '<svg viewBox="-46 0 446 176" role="img" aria-label="높이 1.80미터, 길이 3.0미터 경사면 위의 물체" font-size="15" fill="var(--ink)"><path d="M50 160L360 160L50 30Z" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="1.8"/><rect x="66" y="14" width="36" height="24" transform="rotate(22.8 66 38)" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/><path d="M34 30V160M29 30h10M29 160h10" stroke="var(--ink)" fill="none"/><text x="24" y="100" text-anchor="end">1.80 m</text><text x="225" y="84">3.0 m</text></svg>',
  pulley: '<svg viewBox="0 0 300 220" role="img" aria-label="원판형 도르래에 감긴 줄에 매달린 추" font-size="15" fill="var(--ink)"><path d="M90 12H210M150 12V70" stroke="var(--ink)" stroke-width="2"/><circle cx="150" cy="70" r="44" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><circle cx="150" cy="70" r="3.5"/><path d="M150 70L181 39" stroke="var(--ink)"/><text x="160" y="45" text-anchor="end">R</text><text x="124" y="92" text-anchor="middle">M</text><path d="M194 70V160" stroke="var(--ink)" stroke-width="1.8"/><rect x="176" y="160" width="36" height="32" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="194" y="181" text-anchor="middle">m</text><path d="M232 130V176m-5-9l5 9 5-9" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="242" y="158">a</text></svg>'
};
function tableHTML(t) {
  return '<table><thead><tr>' + t.head.map((h) => '<th scope="col">' + rich(h) + '</th>').join('') + '</tr></thead><tbody>' +
    t.rows.map((r) => '<tr>' + r.map((c, i) => i ? '<td>' + rich(c) + '</td>' : '<th scope="row">' + rich(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table>';
}
function figHTML(f) {
  if (!f) return '';
  const body = f.t === 'xy' ? figXY(f) : f.t === 'table' ? tableHTML(f) : f.t === 'econ' ? figEcon(f.k) : FIG_SVG[f.t] || '';
  return '<figure class="fig">' + body + (f.cap ? '<figcaption>' + esc(f.cap) + '</figcaption>' : '') + '</figure>';
}

/* ---------- IB 공식 공개 시험지 (2025) ---------- */
const OFF_BASE = 'https://ibo.org/globalassets/new-structure/university-admission/pdfs/subject-guides-documents/';
const OFF_PAGE = 'https://ibo.org/university-admission/IB-subject-guides/IB-subject-guides-documents/';
function officialLinks(sid, paper, lvl) {
  const l = lvl.toLowerCase(), out = [];
  const add = (t, f) => out.push([t, OFF_BASE + f + '.pdf']);
  const std = { math: 'mathematics-analysis-and-approaches', physics: 'physics', chem: 'chemistry', biology: 'biology' }[sid];
  const n = paper.toLowerCase().replace('p', '');
  if (std) {
    add(lvl + ' 시험지', l + '-sample-exam-paper-' + n + '--' + std);
    if (!(sid === 'math' && paper === 'P3')) add(lvl + ' 채점 기준', l + '-mark-scheme-paper-' + n + '--' + std);
  } else if (sid === 'economics') {
    if (paper === 'P2') { add('SL·HL 시험지', 'sl-and-hl-sample-exam-paper-2--economics'); add('SL·HL 채점 기준', 'sl-and-hl-mark-scheme-paper-2--economics'); }
    else if (paper === 'P3') { add('HL 시험지', 'hl-sample-exam-paper-3---economics'); add('HL 채점 기준', 'hl-mark-scheme-paper-3--economics'); }
    else { add(lvl + ' 시험지', l + '-sample-exam-paper-1--economics'); add(lvl + ' 채점 기준', l + '-mark-scheme-paper-1--economics'); }
  } else if (sid === 'history') {
    if (paper === 'P1') add('SL·HL 채점 기준', 'sl-and-hl-mark-scheme-paper-1--history');
    if (paper === 'P2') { add('SL·HL 시험지', 'sl-and-hl-sample-exam-paper-2--history'); add('SL·HL 채점 기준', 'sl-and-hl-mark-scheme-paper-2--history'); }
    if (paper === 'P3') { add('HL 시험지 (아시아·오세아니아)', 'hl-sample-exam-paper-3--history-of-asia-and-oceana'); add('HL 채점 기준', 'hl-mark-scheme-paper-3--history-of-asia-and-oceana'); }
  } else if (sid === 'englishb') {
    if (paper === 'P1') { add(lvl + ' 시험지', l + '-sample-exam-paper-1--english-b'); add(lvl + ' 채점 기준', l + '-mark-scheme-paper-1--english-b'); }
    if (paper === 'P2') { add(lvl + ' 듣기 시험지', l + '-sample-exam-listening-comprehension--english-b'); add(lvl + ' 듣기 채점 기준', l + '-mark-scheme-listening-comprehension--english-b'); }
  } else if (sid === 'langlit') {
    if (paper === 'P1') add('HL 시험지 (English A)', 'hl-sample-exam-paper-1--english-a-language-and-literature');
    if (paper === 'P2') add('시험지 (English A)', 'sl-and-hl-sample-exam-paper-2--english-a-language-and-literature');
  }
  if (out.length) out.push(['IB 공개 자료 전체', OFF_PAGE]);
  return out;
}

/* ---------- 문항 카드 ---------- */
const PAPER_LABEL = {
  P1: 'Paper 1', P2: 'Paper 2', P3: 'Paper 3', P1A: 'Paper 1A · 객관식', P1B: 'Paper 1B · 자료 분석',
  IO: '개별 구술 (Individual oral)', CP: 'Collaborative Project', RP: 'Research Presentation', PP: 'Production Proposal'
};
const PAPER_ORDER = ['P1', 'P1A', 'P1B', 'P2', 'P3', 'IO', 'CP', 'RP', 'PP'];
const bank = () => window.EXAM_BANK || [];
const openAns = {}, mcqPick = {};
const isMcq = (q) => Array.isArray(q.opts);
const lvBadge = (lv) => lv.length > 1 ? '<span class="lv both">SL · HL</span>' : '<span class="lv ' + lv[0].toLowerCase() + '">' + lv[0] + '</span>';

function sheetHTML(q) {
  const open = !!openAns[q.id];
  let h = '<article class="sheet" id="q-' + q.id + '"><div class="sheet-head">' + lvBadge(q.lv) +
    '<span class="tp">' + (q.sec ? esc(q.sec) + ' · ' : '') + esc(q.topic) + '</span><span class="mk">' + q.marks + '점</span></div>';
  if (q.intro) h += '<p class="intro">' + esc(q.intro) + '</p>';
  if (q.text) h += '<div class="passage"><h4>' + esc(q.text.title) + '</h4>' + q.text.body.map((p) => '<p>' + esc(p) + '</p>').join('') + '</div>';
  if (q.sources) h += q.sources.map((s) => '<div class="source"><h4>사료 ' + s.n + ' · ' + esc(s.by) + '</h4>' + (s.table ? '<div class="fig">' + tableHTML(s.table) + '</div>' : '<p>' + esc(s.body) + '</p>') +
    (s.link ? '<a href="' + s.link + '" target="_blank" rel="noopener">원문: ' + esc(s.ln) + '</a>' : '') + '</div>').join('');
  if (q.audio) h += '<div class="audio"><button type="button" class="linkbtn" data-say="' + q.id + '" style="flex:none">음성 듣기</button><button type="button" class="linkbtn" data-say-stop style="flex:none">멈춤</button></div>';
  if (q.stem) h += '<p class="stem">' + rich(q.stem) + '</p>';
  h += figHTML(q.fig);
  if (isMcq(q)) {
    const pick = mcqPick[q.id], done = pick !== undefined;
    h += '<ol class="mcq">' + q.opts.map((o, i) => {
      const cls = done ? (i === q.key ? 'ok' : i === pick ? 'no' : '') : '';
      const vd = done ? (i === q.key ? '정답' : i === pick ? '내 답' : '') : '';
      return '<li><button type="button" class="' + cls + '" data-mcq="' + q.id + ':' + i + '"' + (done ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + rich(o) + '</span>' + (vd ? '<span class="vd">' + vd + '</span>' : '') + '</button></li>';
    }).join('') + '</ol>';
    if (done) h += '<div class="ans" role="status"><h4>' + (pick === q.key ? '맞았습니다' : '정답은 ' + 'ABCD'[q.key] + '입니다') + '</h4><p class="why">' + rich(q.why) + '</p><button type="button" class="reveal" data-mcq-reset="' + q.id + '">다시 풀기</button></div>';
    return h + '</article>';
  }
  h += '<ol class="parts">' + q.parts.map((p) => '<li' + (p.l ? '' : ' class="nl"') + '><span class="pl">' + partLabel(p.l) + '</span><span>' + (p.hl && q.lv.length > 1 ? '<span class="hlonly">HL</span>' : '') + rich(p.q) + '</span><span class="pm">[' + p.m + ']</span></li>').join('') + '</ol>';
  h += '<button type="button" class="reveal" data-ans="' + q.id + '" aria-expanded="' + open + '">' + (open ? '답안 접기' : q.guide ? '답안 설계 보기' : '풀이와 채점 기준 보기') + '</button>';
  if (open) {
    h += '<div class="ans">';
    if (q.audio) h += '<h4>대본</h4><div class="script">' + q.audio.map((a) => '<p><b>' + a[0] + '</b> ' + esc(a[1]) + '</p>').join('') + '</div>';
    if (q.guide) h += '<h4>' + esc(q.guideTitle || '답안 설계') + '</h4><dl>' + q.guide.map(([t, d]) => '<dt>' + esc(t) + '</dt><dd>' + esc(d) + '</dd>').join('') + '</dl>';
    if (q.parts[0].a) h += q.parts.map((p) => '<div class="apart"><b>' + partLabel(p.l) + '</b><ul>' + p.a.map(([m, t]) => '<li><span>' + rich(t) + '</span><i>' + m + '점</i></li>').join('') + '</ul></div>').join('');
    h += figHTML(q.afig);
    if (q.tip) h += '<p class="xtip"><strong>주의할 점:</strong> ' + rich(q.tip) + '</p>';
    h += '</div>';
  }
  return h + '</article>';
}
function refreshSheet(id) {
  const el = document.getElementById('q-' + id), q = bank().find((x) => x.id === id);
  if (!el || !q) return;
  const t = document.createElement('template');
  t.innerHTML = sheetHTML(q);
  const fresh = t.content.firstElementChild;
  el.replaceWith(fresh);
  renderMathIn(fresh);
  return fresh;
}

/* ---------- 시험지별 묶음 ---------- */
function paperGroupsHTML(sub, lvl, paper) {
  const ld = sub.levels[lvl];
  const qs = bank().filter((q) => q.s === sub.id && q.lv.includes(lvl) && (paper === 'ALL' || q.p === paper || (paper === 'P1' && q.p.startsWith('P1'))));
  const keys = PAPER_ORDER.filter((k) => qs.some((q) => q.p === k));
  return keys.map((k) => {
    const part = ld.parts.find((p) => p.short === k) || ld.parts.find((p) => p.short === k.slice(0, 2)) || ld.parts.find((p) => k === 'IO' && p.short.startsWith('IO'));
    const link = officialLinks(sub.id, k, lvl);
    const meta = part ? (k.startsWith('P1') && k.length > 2 ? 'Paper 1 전체 ' : '') + part.dur + (typeof part.marks === 'number' ? ' · ' + part.marks + '점' : '') + ' · 최종 성적의 ' + part.weight + '%' : '';
    return '<section class="pgroup"><header><h3>' + PAPER_LABEL[k] + '</h3><p>' + esc(meta) + '</p></header>' +
      (link.length ? '<div class="official"><span>IB 공식 공개본 (2025, 영어):</span>' + link.map(([t, u]) => '<a href="' + u + '" target="_blank" rel="noopener">' + esc(t) + '</a>').join('') + '</div>' : '<div class="official"></div>') +
      qs.filter((q) => q.p === k).map(sheetHTML).join('') + '</section>';
  }).join('');
}
function paperSeg(sub, lvl, cur) {
  const has = PAPER_ORDER.filter((k) => bank().some((q) => q.s === sub.id && q.lv.includes(lvl) && q.p === k));
  return '<div class="chips" role="group" aria-label="시험지 선택"><button type="button" data-xp="ALL" aria-pressed="' + (cur === 'ALL') + '">전체</button>' +
    has.map((k) => '<button type="button" data-xp="' + k + '" aria-pressed="' + (cur === k || (cur === 'P1' && k.startsWith('P1'))) + '">' + PAPER_LABEL[k].split(' · ')[0].replace(' (Individual oral)', '') + '</button>').join('') + '</div>';
}

/* ---------- 예시 문제 화면 ---------- */
let exS = 'physics', exL = 'HL', exP = 'ALL';
try { const v = JSON.parse(localStorage.getItem('ib_exam_v1')); if (v && SUBJECTS.some((s) => s.id === v.s)) { exS = v.s; exL = v.l; } } catch (e) {}
function setExam(s, l, p) {
  const sub = SUBJECTS.find((x) => x.id === s);
  if (!sub) return;
  exS = s; exL = sub.levels[l] ? l : (sub.levels.HL ? 'HL' : 'SL'); exP = p || 'ALL';
  if (exP === 'P3' && !bank().some((q) => q.s === s && q.p === 'P3' && q.lv.includes(exL))) exL = 'HL';
  try { localStorage.setItem('ib_exam_v1', JSON.stringify({ s: exS, l: exL })); } catch (e) {}
}
function renderExam() {
  const sub = SUBJECTS.find((x) => x.id === exS);
  const count = (s, p) => bank().filter((q) => q.s === s && q.p.startsWith(p)).length;
  const rows = SUBJECTS.map((s) => {
    const g = GROUP_INFO[s.id].group;
    const cells = s.id === 'theatre'
      ? '<td colspan="3"><button type="button" data-xm="theatre:ALL" aria-pressed="' + (exS === 'theatre') + '">3문항<small>지필 시험 없음 · 과제형</small></button></td>'
      : ['P1', 'P2', 'P3'].map((p) => {
        const n = count(s.id, p);
        if (!n) return '<td class="none">없음</td>';
        const on = exS === s.id && (exP === 'ALL' || exP.startsWith(p));
        return '<td><button type="button" data-xm="' + s.id + ':' + p + '" aria-pressed="' + on + '" aria-label="' + esc(s.name) + ' ' + PAPER_LABEL[p] + ' ' + n + '문항">' + n + '문항' + (p === 'P3' ? '<small>HL</small>' : '') + '</button></td>';
      }).join('');
    return '<tr class="g' + g + '"><th scope="row">' + esc(s.name.replace('한국어 A: ', '')) + '</th>' + cells + '</tr>';
  }).join('');
  $('#examBody').innerHTML =
    '<table class="xmatrix"><thead><tr><th style="width:34%"><span hidden>과목</span></th><th scope="col">Paper 1</th><th scope="col">Paper 2</th><th scope="col">Paper 3</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<div class="xbar g' + GROUP_INFO[sub.id].group + '" id="examTop"><h2>' + esc(sub.name) + '</h2>' + lvSwitchHTML(sub, exL, 'xl') + '</div>' +
    paperSeg(sub, exL, exP) + paperGroupsHTML(sub, exL, exP);
  renderMathIn($('#examBody'));
}
function lvSwitchHTML(sub, lvl, attr) {
  const ls = ['SL', 'HL'].filter((l) => sub.levels[l]);
  if (ls.length === 1) return '<div class="lvswitch one"><button type="button" aria-pressed="true" disabled>' + ls[0] + '만 개설</button></div>';
  return '<div class="lvswitch" role="group" aria-label="레벨 선택">' + ls.map((l) => '<button type="button" data-' + attr + '="' + l + '" aria-pressed="' + (l === lvl) + '">' + l + '</button>').join('') + '</div>';
}

/* ---------- 탐구 질문 ---------- */
let rqS = 'ALL', rqK = 'ALL';
const RQ_LEVEL_NOTE = '<div class="plainnote"><p><strong>실제 사례</strong>는 학생이 제출한 과제의 주제를 우리말로 짧게 옮긴 것입니다. IB가 공개한 소논문 표본에는 성적이 없고, Clastify의 성적은 그 사이트에 표시된 값입니다. 정확한 질문은 원문에서 확인하세요.</p><p>질문을 그대로 가져다 쓰면 학문적 진실성 위반이 될 수 있습니다. 변인을 정하는 방식과 범위를 좁히는 방식을 참고하세요.</p></div>';
function rqBlocks(sid, k) {
  const real = window.RQ_REAL.filter((r) => r.s === sid), make = window.RQ_MAKE.filter((r) => r.s === sid);
  let h = '';
  if (k !== 'MAKE' && real.length) h += '<h3 class="rqh">실제 학생의 질문</h3><ul class="rqlist">' + real.map((r) =>
    '<li><p class="q">' + esc(r.q) + '</p><p class="m">' + esc(r.kind) + (r.lv && !r.kind.includes('HL') ? ' ' + r.lv : '') + (r.g ? ' · 표시 성적 ' + r.g : '') + ' · <a href="' + r.url + '" target="_blank" rel="noopener">' + (r.src === 'ib' ? 'IB 공개 표본' : 'Clastify') + '</a></p></li>').join('') + '</ul>';
  if (sid === 'langlit' && k !== 'MAKE') h += '<p class="fine">English A 과제의 사례입니다. 한국어 A와 언어는 다르지만 질문을 세우는 방식은 같습니다.</p>';
  if (sid === 'englishb' && k !== 'MAKE') h += '<p class="fine">영어 B의 내부 평가는 구술이라 연구 질문이 없습니다. 소논문(EE) 사례만 실었습니다.</p>';
  if (k !== 'REAL' && make.length) h += '<h3 class="rqh">약한 질문을 고치는 연습</h3>' + make.map((r) =>
    '<div class="rqfix"><p class="k">' + esc(r.kind) + ' · 고치기 전</p><p class="b">' + esc(r.bad) + '</p><p class="k">고친 뒤</p><p class="g">' + esc(r.good) + '</p><p>' + esc(r.why) + '</p><ul>' + r.how.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul><p><strong>주의:</strong> ' + esc(r.warn) + '</p></div>').join('');
  return h;
}
function renderRQ() {
  const subs = SUBJECTS.filter((s) => rqS === 'ALL' || s.id === rqS);
  $('#rqBody').innerHTML =
    '<div class="chips" role="group" aria-label="과목 선택"><button type="button" data-rqs="ALL" aria-pressed="' + (rqS === 'ALL') + '">전 과목</button>' +
    SUBJECTS.map((s) => '<button type="button" data-rqs="' + s.id + '" aria-pressed="' + (rqS === s.id) + '">' + esc(s.name.replace('한국어 A: ', '')) + '</button>').join('') + '</div>' +
    '<div class="seg" role="group" aria-label="종류 선택">' + [['ALL', '모두'], ['REAL', '실제 학생의 질문'], ['MAKE', '고치는 연습']].map(([k, t]) => '<button type="button" data-rqk="' + k + '" aria-pressed="' + (rqK === k) + '">' + t + '</button>').join('') + '</div>' +
    '<div style="height:16px"></div>' + RQ_LEVEL_NOTE +
    subs.map((s) => '<section class="rqsub g' + GROUP_INFO[s.id].group + '" id="rq-' + s.id + '"><h2>' + esc(s.name) + '</h2>' + rqBlocks(s.id, rqK) + '</section>').join('');
}

/* ---------- 전체 검색 ---------- */
let searchIndex = null;
function buildIndex() {
  const out = [], strip = (s) => String(s || '').replace(/\$/g, '').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}^_\\]/g, ' ').replace(/\s+/g, ' ');
  SUBJECTS.forEach((s) => ['SL', 'HL'].forEach((l) => { if (s.levels[l]) out.push({ g: '과목', t: s.name + ' ' + l, d: s.summary + ' ' + s.scopeCommon.join(' ') + ' ' + (l === 'HL' && s.scopeHLOnly ? s.scopeHLOnly.join(' ') : '') + ' ' + s.en, a: 'data-route="' + lvlKey(s.id, l) + '"' }); }));
  CORES.forEach((c) => out.push({ g: '과목', t: c.name, d: c.summary + ' ' + c.en, a: 'data-route="' + c.id + '"' }));
  bank().forEach((q) => { const s = SUBJECTS.find((x) => x.id === q.s); out.push({ g: '예시 문제', t: s.name + ' ' + PAPER_LABEL[q.p].split(' (')[0] + ' · ' + q.topic, d: strip((q.stem || '') + ' ' + (q.parts || []).map((p) => p.q).join(' ')), a: 'data-qgo="' + q.id + '"' }); });
  window.RQ_REAL.forEach((r) => out.push({ g: '탐구 질문', t: r.q, d: SUBJECTS.find((x) => x.id === r.s).name + ' ' + r.kind + ' 실제 사례', a: 'data-rqgo="' + r.s + '"' }));
  window.RQ_MAKE.forEach((r) => out.push({ g: '탐구 질문', t: r.good, d: SUBJECTS.find((x) => x.id === r.s).name + ' ' + r.kind + ' 고치는 연습 ' + r.bad, a: 'data-rqgo="' + r.s + '"' }));
  COMMAND_TERMS.forEach((c) => out.push({ g: '용어', t: c.en + ' · ' + c.ko, d: c.desc, a: 'data-gloss-go="CMD:' + esc(c.en) + '"' }));
  GLOSSARY.forEach((x) => out.push({ g: '용어', t: x.ko + ' (' + x.en + ')', d: x.desc, a: 'data-gloss-go="' + esc(x.ko) + '"' }));
  Object.keys(INTERVIEWS).forEach((k) => INTERVIEWS[k].forEach((iv) => out.push({ g: '인터뷰', t: iv.q, d: iv.who + ' · ' + iv.tag + ' · ' + iv.a, a: 'data-ivgo="' + k + '"' })));
  return out;
}
function searchHTML(q) {
  searchIndex = searchIndex || buildIndex();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = searchIndex.filter((x) => { const t = (x.t + ' ' + x.d).toLowerCase(); return words.every((w) => t.includes(w)); });
  if (!hits.length) return '<p class="nohit">"' + esc(q) + '"에 맞는 내용이 없습니다. 단어를 줄이거나 영어 용어로 찾아보세요.</p>';
  const re = new RegExp('(' + words.map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
  const mark = (s) => esc(s).replace(re, '<mark>$1</mark>');
  const snip = (d) => { const i = d.toLowerCase().indexOf(words[0]); const a = Math.max(0, i - 30); return (a ? '…' : '') + d.slice(a, a + 90) + (d.length > a + 90 ? '…' : ''); };
  return ['과목', '예시 문제', '탐구 질문', '용어', '인터뷰'].map((g) => {
    const l = hits.filter((h) => h.g === g); if (!l.length) return '';
    l.sort((a, b) => words.every((w) => b.t.toLowerCase().includes(w)) - words.every((w) => a.t.toLowerCase().includes(w)));
    return '<h3>' + g + ' ' + l.length + '</h3>' + l.slice(0, 8).map((h) => '<button type="button" ' + h.a + '><b>' + mark(h.t) + '</b><span>' + mark(snip(h.d)) + '</span></button>').join('') + (l.length > 8 ? '<p class="fine">' + (l.length - 8) + '개가 더 있습니다. 검색어를 더 자세히 입력하세요.</p>' : '');
  }).join('');
}

/* ---------- 듣기 음성 (기기의 음성 합성 기능) ---------- */
function speakScript(id) {
  const q = bank().find((x) => x.id === id);
  if (!q || !('speechSynthesis' in window)) { openAns[id] = true; refreshSheet(id); return; }
  speechSynthesis.cancel();
  const vs = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  const names = [...new Set(q.audio.map((a) => a[0]))];
  q.audio.forEach((a) => {
    const u = new SpeechSynthesisUtterance(a[1]); u.lang = 'en-GB'; u.rate = .95;
    const i = names.indexOf(a[0]); if (vs.length) u.voice = vs[i % vs.length]; u.pitch = i ? 1.15 : .95;
    speechSynthesis.speak(u);
  });
}

/* ---------- 클릭 처리 (이 화면들만) : 처리했으면 true ---------- */
function bankClick(e) {
  const at = (n) => { const el = e.target.closest('[' + n + ']'); return el ? el.getAttribute(n) : null; };
  let v;
  if ((v = at('data-ans'))) { openAns[v] = !openAns[v]; const el = refreshSheet(v); if (el) el.querySelector('.reveal').focus({ preventScroll: true }); return true; }
  if ((v = at('data-mcq'))) { const [id, i] = v.split(':'); if (mcqPick[id] === undefined) { mcqPick[id] = +i; refreshSheet(id); } return true; }
  if ((v = at('data-mcq-reset'))) { delete mcqPick[v]; refreshSheet(v); return true; }
  if ((v = at('data-say'))) { speakScript(v); return true; }
  if (e.target.closest('[data-say-stop]')) { if ('speechSynthesis' in window) speechSynthesis.cancel(); return true; }
  if ((v = at('data-xm'))) { const [s, p] = v.split(':'); setExam(s, exS === s ? exL : 'HL', p); go('exam'); document.getElementById('examTop').scrollIntoView({ block: 'start' }); return true; }
  if ((v = at('data-xl'))) { setExam(exS, v, exP === 'P3' && v === 'SL' ? 'ALL' : exP); renderExam(); return true; }
  if ((v = at('data-xp'))) {
    if (mainView === 'detail') { detailPaper = v; renderDetail(currentRoute); } else { setExam(exS, exL, v); renderExam(); }
    return true;
  }
  if ((v = at('data-exam-go'))) { setExam(v, 'HL', 'ALL'); go('exam'); document.getElementById('examTop').scrollIntoView({ block: 'start' }); return true; }
  if ((v = at('data-qgo'))) {
    const q = bank().find((x) => x.id === v); setExam(q.s, q.lv.includes('HL') ? 'HL' : 'SL', q.p); go('exam');
    const el = document.getElementById('q-' + v); if (el) el.scrollIntoView({ block: 'start' }); return true;
  }
  if ((v = at('data-rqgo'))) { rqS = v; rqK = 'ALL'; go('rq'); window.scrollTo(0, 0); return true; }
  if ((v = at('data-rqs'))) { rqS = v; renderRQ(); return true; }
  if ((v = at('data-rqk'))) { rqK = v; renderRQ(); return true; }
  if ((v = at('data-gloss-go'))) { const cmd = v.startsWith('CMD:'); glossCat = cmd ? 'CMD' : 'ALL'; glossQuery = cmd ? v.slice(4) : v; $('#glossSearch').value = glossQuery; go('glossary'); window.scrollTo(0, 0); return true; }
  if ((v = at('data-ivgo'))) { innerTab = 'interview'; go('detail', v); window.scrollTo(0, 0); return true; }
  return false;
}
