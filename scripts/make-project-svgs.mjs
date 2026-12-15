// 스마트 양식장과 기상청 프로젝트의 구조도와 와이어프레임 SVG를 만든다.
// 보안서약 때문에 실제 화면 대신 쓰는 그림이다. 기관명은 넣지 않고, 화면 속 값은 모두 지어낸 예시다.
// 사용: node scripts/make-aqua-svgs.mjs  →  public/projects/aqua-farm/*.svg
import fs from 'node:fs';
import path from 'node:path';

let out = 'public/projects/aqua-farm';
fs.mkdirSync(out, { recursive: true });

const W = 1600;
const H = 900;
// 작업 보드(FigJam) 느낌: 밝은 캔버스, 흰 프레임, 물빛 청록과 신호색 코랄, 노란 메모지
const C = {
  canvas: '#ECEFEF',
  dot: '#CCD3D4',
  ink: '#14262B',
  sub: '#4A5C61',
  paper: '#FFFFFF',
  line: '#D5DCDD',
  soft: '#F3F6F6',
  teal: '#16807F',
  tealSoft: '#DCEFEE',
  coral: '#F0495B',
  coralSoft: '#FDE4E6',
  note: '#FFDF6B',
  noteTeal: '#9FE0D8',
  notePink: '#FFC2C8',
  noteGray: '#DFE4E5',
  red: '#E5484D',
  orange: '#F08A3C',
  yellow: '#DDAE1F',
  blue: '#3F7FE8',
  green: '#2E9E5B',
};
C.mute = '#879598'; // 흐린 글자
const FONT =
  "Pretendard, 'Pretendard Variable', 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// 글자 폭 어림: 한글은 넓고 영문·숫자는 좁다
const tw = (s, size) =>
  [...String(s)].reduce(
    (a, ch) =>
      a +
      (/[ㄱ-힣]/.test(ch)
        ? 0.93
        : ch === ' '
          ? 0.3
          : /[A-Z]/.test(ch)
            ? 0.68
            : 0.56) *
        size,
    0,
  );

const rect = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 10}" fill="${o.fill ?? C.paper}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw ?? 1.5}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.shadow ? ` filter="url(#${o.shadow})"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
const text = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size ?? 22}" font-weight="${o.weight ?? 500}" fill="${o.fill ?? C.ink}" text-anchor="${o.anchor ?? 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.deco ? ` text-decoration="${o.deco}"` : ''}>${esc(s)}</text>`;
const line = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke ?? C.line}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`;
const dot = (x, y, r, fill, o = {}) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw ?? 2}"` : ''}/>`;
const poly = (pts, o = {}) =>
  `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${o.stroke ?? C.coral}" stroke-width="${o.sw ?? 3.5}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;

// 보드 위의 연결선: 부드럽게 휘고 끝에 화살촉이 있다
const conn = (x1, y1, x2, y2, o = {}) => {
  const color = o.color ?? C.sub;
  const id = color === C.coral ? 'aC' : color === C.teal ? 'aT' : 'aS';
  const v = o.vertical;
  const d = v
    ? `M${x1} ${y1} C${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`
    : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
  let s = `<path d="${d}" fill="none" stroke="${color}" stroke-width="${o.sw ?? 2.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} marker-end="url(#${id})" stroke-linecap="round"/>`;
  if (!o.noStart) s += dot(x1, y1, 4.5, color);
  if (o.label) {
    const lw = tw(o.label, 17) + 20;
    const lx = (x1 + x2) / 2 + (o.lx ?? 0);
    const ly = (y1 + y2) / 2 + (o.ly ?? 0);
    s +=
      rect(lx - lw / 2, ly - 15, lw, 30, { fill: C.canvas, rx: 15 }) +
      text(lx, ly + 6, o.label, {
        size: 17,
        fill: color,
        anchor: 'middle',
        weight: 600,
      });
  }
  return s;
};

// Figma 프레임: 위에 작은 이름, 흰 판
const frame = (x, y, w, h, name, o = {}) =>
  text(x + 2, y - 12, name, { size: 17, fill: C.mute, weight: 500 }) +
  rect(x, y, w, h, { rx: o.rx ?? 14, shadow: 'sh', fill: o.fill ?? C.paper });

// 메모지: 살짝 기울어 있다
const sticky = (x, y, w, h, lines, o = {}) => {
  const size = o.size ?? 20;
  const lh = size * 1.5;
  let s = `<g transform="rotate(${o.rot ?? 0} ${x + w / 2} ${y + h / 2})">`;
  s += rect(x, y, w, h, { fill: o.fill ?? C.note, rx: 4, shadow: 'shNote' });
  lines.forEach(
    (l, i) =>
      (s += text(x + 18, y + 22 + size + i * lh, l, {
        size,
        weight: i === 0 && o.bold ? 700 : 500,
        fill: o.color ?? C.ink,
        deco: o.strike ? 'line-through' : undefined,
      })),
  );
  if (o.by)
    s += text(x + 18, y + h - 16, o.by, { size: 15, fill: '#00000080' });
  return s + '</g>';
};

// 번호 핀과 그 설명. 핀 번호는 와이어프레임 위의 같은 번호를 가리킨다.
// 휴대폰용 판을 만드는 동안에는 핀을 키우고, 설명은 모아 두었다가 화면 아래에 크게 쓴다
let MOBILE = false;
let mNotes = [];
let mTitle = null;
const pin = (x, y, n) =>
  MOBILE
    ? dot(x, y, 27, C.coral, { stroke: '#fff', sw: 4 }) +
      text(x, y + 11, n, {
        size: 31,
        weight: 800,
        fill: '#fff',
        anchor: 'middle',
      })
    : dot(x, y, 17, C.coral, { stroke: '#fff', sw: 3 }) +
      text(x, y + 7, n, {
        size: 19,
        weight: 700,
        fill: '#fff',
        anchor: 'middle',
      });
const note = (x, y, n, title, lines) => {
  if (MOBILE) {
    mNotes.push({ n, title, lines });
    return '';
  }
  let s =
    pin(x + 17, y + 2, n) +
    text(x + 48, y + 9, title, { size: 21, weight: 700 });
  lines.forEach(
    (l, i) =>
      (s += text(x + 48, y + 42 + i * 29, l, { size: 18.5, fill: C.sub })),
  );
  return s;
};

const pill = (x, y, s, o = {}) => {
  const size = o.size ?? 17;
  const w = tw(s, size) + (o.pad ?? 22);
  const h = o.h ?? size + 15;
  return {
    w,
    svg:
      rect(x, y, w, h, {
        fill: o.fill ?? C.soft,
        rx: h / 2,
        stroke: o.stroke,
      }) +
      text(x + w / 2, y + h / 2 + size * 0.35, s, {
        size,
        weight: o.weight ?? 600,
        fill: o.color ?? C.sub,
        anchor: 'middle',
      }),
  };
};
const cursor = (x, y, name, color) =>
  `<path d="M${x} ${y}l0 26l7-7l5 12l5-2l-5-12l10 0z" fill="${color}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>` +
  rect(x + 16, y + 26, tw(name, 16) + 20, 28, { fill: color, rx: 14 }) +
  text(x + 26, y + 46, name, { size: 16, fill: '#fff', weight: 600 });

const title = (t, sub) =>
  MOBILE
    ? ((mTitle = { t, sub }), '')
    : text(60, 74, t, { size: 40, weight: 800, ls: '-0.5' }) +
      (sub ? text(60, 112, sub, { size: 21, fill: C.sub }) : '');

const doc = (
  body,
  w = W,
  h = H,
) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}">
<defs>
<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="${C.dot}"/></pattern>
<filter id="sh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#14262B" flood-opacity="0.10"/></filter>
<filter id="shNote" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#14262B" flood-opacity="0.16"/></filter>
${[
  ['aS', C.sub],
  ['aC', C.coral],
  ['aT', C.teal],
]
  .map(
    ([id, c]) =>
      `<marker id="${id}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L11 6L1 11" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></marker>`,
  )
  .join('\n')}
</defs>
<rect width="${w}" height="${h}" fill="${C.canvas}"/>
<rect width="${w}" height="${h}" fill="url(#dots)"/>
${body}
</svg>
`;
const save = (name, body) =>
  MOBILE
    ? saveWireMobile(name, body)
    : fs.writeFileSync(path.join(out, name), doc(body));

// ── 와이어프레임 공통: 왼쪽 메뉴가 있는 앱 화면 ─────────────────────
const MENU = [
  '대시보드',
  '알림',
  '수조',
  '사육',
  '분석 · 예측',
  '데이터',
  '설정',
];
const app = (x, y, w, h, name, pageTitle, active, desc) => {
  let s = frame(x, y, w, h, name);
  s += `<path d="M${x + 14} ${y}h156v${h}h-156a14 14 0 0 1-14-14v-${h - 28}a14 14 0 0 1 14-14z" fill="${C.soft}"/>`;
  s +=
    dot(x + 30, y + 34, 9, C.teal) +
    text(x + 48, y + 41, '스마트 양식', { size: 17, weight: 700 });
  MENU.forEach((m, i) => {
    const yy = y + 78 + i * 42;
    if (i === active)
      s += rect(x + 12, yy - 6, 146, 34, { fill: C.tealSoft, rx: 8 });
    s += rect(x + 24, yy + 3, 15, 15, {
      fill: i === active ? C.teal : '#C3CCCD',
      rx: 4,
    });
    s += text(x + 50, yy + 17, m, {
      size: 16,
      weight: i === active ? 700 : 500,
      fill: i === active ? C.teal : C.sub,
    });
  });
  s += text(x + 198, y + 50, pageTitle, { size: 26, weight: 800 });
  if (desc) s += text(x + 198, y + 78, desc, { size: 15.5, fill: C.mute });
  return s;
};
const AX = 60; // 앱 프레임 위치
const AY = 150;
const AW = 1070;
const AH = 700;
const CX = AX + 198; // 본문 시작 x
const NX = 1175; // 오른쪽 설명 칸 x
const axes = (x, y, w, h, xl, yl, xt, yt) => {
  let s = '';
  yt.forEach((t, i) => {
    const yy = y + h - (h / (yt.length - 1)) * i;
    s +=
      line(x, yy, x + w, yy, { stroke: i === 0 ? '#9AA7AA' : '#E6EBEB' }) +
      text(x - 10, yy + 5, t, { size: 14, fill: C.mute, anchor: 'end' });
  });
  xt.forEach(
    (t, i) =>
      (s += text(x + (w / (xt.length - 1)) * i, y + h + 24, t, {
        size: 14,
        fill: C.mute,
        anchor: 'middle',
      })),
  );
  s +=
    text(x - 10, y - 16, yl, { size: 14, fill: C.mute, anchor: 'end' }) +
    text(x + w, y + h + 48, xl, { size: 14, fill: C.mute, anchor: 'end' });
  return s;
};
const slider = (x, y, w, label, value, ratio) =>
  text(x, y, label, { size: 15.5, fill: C.sub }) +
  text(x + w, y, value, { size: 15.5, weight: 700, anchor: 'end' }) +
  line(x, y + 20, x + w, y + 20, { stroke: '#E1E7E7', sw: 6 }) +
  line(x, y + 20, x + w * ratio, y + 20, { stroke: C.teal, sw: 6 }) +
  dot(x + w * ratio, y + 20, 9, '#fff', { stroke: C.teal, sw: 3 });
const button = (x, y, w, label, primary) =>
  rect(x, y, w, 40, {
    fill: primary ? C.teal : '#fff',
    stroke: primary ? undefined : C.line,
    rx: 8,
  }) +
  text(x + w / 2, y + 26, label, {
    size: 16,
    weight: 700,
    fill: primary ? '#fff' : C.sub,
    anchor: 'middle',
  });
const sevColor = {
  긴급: C.red,
  경고: C.orange,
  주의: C.yellow,
  관심: C.blue,
  정상: C.green,
};

// ── 1. 성장 예측 ────────────────────────────────────────────────────
const wireframes = () => {
  {
    let s = title('성장 예측 화면', '와이어프레임 · 화면 속 값은 예시입니다');
    s += app(
      AX,
      AY,
      AW,
      AH,
      '분석 / 성장 예측',
      '성장 예측',
      4,
      '실측 무게를 올리고, 조건을 바꿔 가며 성장 곡선을 비교합니다',
    );
    const gx = CX + 46;
    const gy = AY + 150;
    const gw = 480;
    const gh = 380;
    s += rect(CX, AY + 104, 560, 520, { stroke: C.line, rx: 12 });
    s += axes(
      gx,
      gy,
      gw,
      gh,
      '사육 주차',
      '무게 (g)',
      ['0', '8', '16', '24', '32', '40'],
      ['0', '200', '400', '600', '800'],
    );
    const curve = [
      [0, 0.04],
      [0.1, 0.07],
      [0.2, 0.13],
      [0.3, 0.22],
      [0.4, 0.34],
      [0.5, 0.48],
      [0.6, 0.62],
      [0.7, 0.74],
      [0.8, 0.83],
      [0.9, 0.9],
      [1, 0.94],
    ];
    s += poly(
      curve.map(([a, b]) => [gx + a * gw, gy + gh - b * gh]),
      { stroke: C.coral },
    );
    s += poly(
      curve.map(([a, b]) => [gx + a * gw, gy + gh - b * gh * 0.8]),
      { stroke: '#B9C4C6', dash: '7 7', sw: 2.5 },
    );
    [
      [0, 0.05],
      [0.1, 0.06],
      [0.2, 0.15],
      [0.3, 0.2],
      [0.4, 0.36],
      [0.5, 0.46],
    ].forEach(
      ([a, b]) =>
        (s += dot(gx + a * gw, gy + gh - b * gh, 6.5, '#fff', {
          stroke: C.teal,
          sw: 3,
        })),
    );
    s +=
      dot(CX + 30, AY + 600, 6, '#fff', { stroke: C.teal, sw: 3 }) +
      text(CX + 44, AY + 605, '실측', { size: 14.5, fill: C.sub });
    s +=
      line(CX + 96, AY + 600, CX + 126, AY + 600, {
        stroke: C.coral,
        sw: 3.5,
      }) + text(CX + 134, AY + 605, '예측', { size: 14.5, fill: C.sub });
    s +=
      line(CX + 186, AY + 600, CX + 216, AY + 600, {
        stroke: '#B9C4C6',
        sw: 2.5,
        dash: '7 7',
      }) + text(CX + 224, AY + 605, '이전 조건', { size: 14.5, fill: C.sub });
    const px = CX + 584;
    s +=
      rect(px, AY + 104, 260, 520, { stroke: C.line, rx: 12 }) +
      text(px + 22, AY + 142, '조건', { size: 18, weight: 700 });
    [
      ['초기 무게', '12 g', 0.25],
      ['수온', '24 °C', 0.62],
      ['하루 사료량', '2.4 %', 0.48],
      ['사육 기간', '40 주', 0.8],
    ].forEach(
      ([l, v, r], i) => (s += slider(px + 22, AY + 190 + i * 84, 216, l, v, r)),
    );
    s +=
      rect(px + 22, AY + 524, 216, 76, { fill: C.soft, rx: 8 }) +
      text(px + 36, AY + 554, '예상 출하 무게', { size: 14.5, fill: C.mute }) +
      text(px + 36, AY + 584, '752 g', { size: 22, weight: 800 });
    s +=
      button(CX, AY + 642, 132, '엑셀 올리기') +
      button(CX + 144, AY + 642, 132, '엑셀 내려받기') +
      button(px + 150, AY + 642, 110, '저장', true);
    s +=
      pin(CX - 2, AY + 640, 1) +
      pin(px + 2, AY + 210, 2) +
      pin(px + 146, AY + 640, 3);
    s += note(NX, 210, 1, '엑셀을 올리면 실측 점이 찍힙니다', [
      '수식을 직접 넣어 계산하던 단계를',
      '화면이 대신합니다.',
    ]);
    s += note(NX, 360, 2, '조건을 움직이면 곡선이 바로 바뀝니다', [
      '계산을 서버에 맡기지 않고',
      '화면에서 합니다.',
    ]);
    s += note(NX, 510, 3, '저장할 때만 서버로 보냅니다', [
      '화면이 계산한 값을 그대로 저장합니다.',
    ]);
    s += sticky(NX + 30, 650, 300, 130, ['분석 한 번', '40분 → 2분'], {
      rot: -2,
      size: 25,
      bold: true,
    });
    save('wf-growth.svg', s);
  }

  // ── 2. 수질 시뮬레이션 ──────────────────────────────────────────────
  {
    let s = title(
      '수질 시뮬레이션 화면',
      '와이어프레임 · 화면 속 값은 예시입니다',
    );
    s += app(
      AX,
      AY,
      AW,
      AH,
      '분석 / 수질 시뮬레이션',
      '수질 시뮬레이션',
      4,
      '여과 조건을 바꿨을 때 수질이 어떻게 변하는지 미리 봅니다',
    );
    const gx = CX + 46;
    const gy = AY + 150;
    const gw = 480;
    const gh = 250;
    s += rect(CX, AY + 104, 560, 372, { stroke: C.line, rx: 12 });
    s += axes(
      gx,
      gy,
      gw,
      gh,
      '경과 일수',
      '농도 (mg/L)',
      ['0', '5', '10', '15', '20', '25'],
      ['0', '1', '2', '3'],
    );
    const mk = (f) =>
      Array.from({ length: 11 }, (_, i) => [
        gx + (i / 10) * gw,
        gy + gh - f(i / 10) * gh,
      ]);
    s += poly(
      mk((t) => 0.85 * Math.exp(-((t - 0.25) ** 2) / 0.03) + 0.08),
      { stroke: C.coral },
    );
    s += poly(
      mk((t) => 0.7 * Math.exp(-((t - 0.5) ** 2) / 0.04) + 0.05),
      { stroke: C.blue },
    );
    s += poly(
      mk((t) => 0.1 + 0.75 / (1 + Math.exp(-(t - 0.6) * 10))),
      { stroke: C.teal },
    );
    [
      ['암모니아', C.coral],
      ['아질산', C.blue],
      ['질산', C.teal],
    ].forEach(
      ([n, c], i) =>
        (s +=
          line(CX + 26 + i * 120, AY + 456, CX + 54 + i * 120, AY + 456, {
            stroke: c,
            sw: 3.5,
          }) +
          text(CX + 62 + i * 120, AY + 461, n, { size: 14.5, fill: C.sub })),
    );
    s +=
      rect(CX, AY + 494, 560, 130, { stroke: C.line, rx: 12 }) +
      text(CX + 22, AY + 528, '적용한 모델', { size: 16, weight: 700 });
    s += `<text x="${CX + 22}" y="${AY + 572}" font-size="21" font-style="italic" fill="${C.ink}" font-family="Georgia, 'Times New Roman', serif">dC/dt = (Q / V)·(C<tspan baseline-shift="sub" font-size="14">in</tspan> − C) − k·C</text>`;
    s += text(
      CX + 22,
      AY + 604,
      'C 농도 · Q 유입량 · V 수조 부피 · k 여과 속도',
      { size: 14.5, fill: C.mute },
    );
    const px = CX + 584;
    s +=
      rect(px, AY + 104, 260, 520, { stroke: C.line, rx: 12 }) +
      text(px + 22, AY + 142, '조건', { size: 18, weight: 700 });
    [
      ['초기 농도', '0.8 mg/L', 0.3],
      ['유입량', '120 L/분', 0.55],
      ['여과 효율', '85 %', 0.85],
      ['수온', '22 °C', 0.5],
      ['기간', '25 일', 0.65],
    ].forEach(
      ([l, v, r], i) => (s += slider(px + 22, AY + 190 + i * 82, 216, l, v, r)),
    );
    s +=
      button(CX, AY + 642, 132, '엑셀 내려받기') +
      button(px + 150, AY + 642, 110, '저장', true);
    s += pin(CX + 2, AY + 512, 1) + pin(px + 2, AY + 210, 2);
    s += note(NX, 210, 1, '모델 수식을 그대로 보여 줍니다', [
      '어떤 계산으로 나온 곡선인지',
      '연구진이 확인할 수 있습니다.',
    ]);
    s += note(NX, 360, 2, '조건을 바꿔 가며 비교합니다', [
      '성장 예측과 같은 방식으로',
      '화면에서 바로 계산합니다.',
    ]);
    s += sticky(
      NX + 30,
      520,
      310,
      150,
      ['40분씩 걸리던 작업이', '여기였기 때문에', '가장 먼저 만들었습니다'],
      { rot: 2, fill: C.noteTeal },
    );
    save('wf-water.svg', s);
  }

  // ── 3. 수조 모니터링 ────────────────────────────────────────────────
  {
    let s = title(
      '수조 모니터링 화면',
      '와이어프레임 · 화면 속 값은 예시입니다',
    );
    s += app(
      AX,
      AY,
      AW,
      AH,
      '수조 / 모니터링',
      '수조 모니터링',
      2,
      '수조별 센서 상태와 최신 값, 알림을 봅니다',
    );
    let lx = CX;
    [
      ['전체', '8'],
      ['긴급', '0'],
      ['경고', '2'],
      ['주의', '2'],
      ['관심', '1'],
      ['정상', '2'],
      ['연결 끊김', '1'],
    ].forEach(([n, c]) => {
      const p = pill(lx, AY + 100, `${n} ${c}`, {
        fill: n === '전체' ? C.ink : C.soft,
        color: n === '전체' ? '#fff' : C.sub,
        size: 15,
      });
      if (sevColor[n]) s += '';
      s += p.svg;
      lx += p.w + 8;
    });
    const tanks = [
      ['수조 01', '정상', []],
      ['수조 02', '경고', [0]],
      ['수조 03', '끊김', []],
      ['수조 04', '주의', [3]],
      ['수조 05', '정상', []],
      ['수조 06', '관심', [1]],
      ['수조 07', '경고', [0, 2]],
      ['수조 08', '주의', [3]],
    ];
    const rows = [
      [
        '수온',
        ['18.4', '26.9', '18.1', '18.6', '18.2', '18.5', '27.4', '18.3'],
        '°C',
      ],
      [
        '용존산소',
        ['7.8', '7.5', '7.9', '7.7', '8.0', '신호 없음', '7.4', '7.6'],
        'mg/L',
      ],
      ['pH', ['7.2', '7.1', '7.3', '7.2', '7.2', '7.1', '6.1', '7.3'], ''],
      [
        '수위',
        ['0.52', '0.51', '0.50', '0.38', '0.53', '0.52', '0.51', '0.36'],
        'm',
      ],
    ];
    tanks.forEach(([name, st, hi], i) => {
      const x = CX + (i % 4) * 214;
      const y = AY + 156 + Math.floor(i / 4) * 262;
      const off = st === '끊김';
      const c = off ? '#A9B4B6' : sevColor[st];
      s += rect(x, y, 200, 246, {
        stroke: c,
        sw: off ? 1.5 : 2.5,
        dash: off ? '6 6' : undefined,
        rx: 12,
        fill: off ? '#FAFBFB' : '#fff',
      });
      s += text(x + 16, y + 34, name, {
        size: 18,
        weight: 800,
        fill: off ? C.mute : C.ink,
      });
      s +=
        dot(x + 150, y + 28, 5, off ? '#C3CCCD' : C.green) +
        text(x + 160, y + 33, off ? '끊김' : '연결', {
          size: 13,
          fill: C.mute,
        });
      rows.forEach(([label, vals, unit], r) => {
        const yy = y + 66 + r * 36;
        const h = hi.includes(r);
        if (h) s += rect(x + 8, yy - 20, 184, 30, { fill: c, rx: 6, op: 0.16 });
        s += text(x + 16, yy, label, {
          size: 15,
          fill: off ? '#B4BFC1' : C.sub,
        });
        const v = vals[i];
        s += text(x + 184, yy, v === '신호 없음' ? v : `${v} ${unit}`.trim(), {
          size: 15,
          weight: h ? 800 : 600,
          fill: off ? '#B4BFC1' : h ? c : C.ink,
          anchor: 'end',
        });
      });
      s += line(x + 16, y + 198, x + 184, y + 198, { stroke: '#E6EBEB' });
      s += text(
        x + 16,
        y + 226,
        off
          ? '마지막 수신 12.02'
          : st === '정상'
            ? '알림 없음'
            : `${st} ${hi.length}건`,
        {
          size: 14,
          fill: off ? C.mute : st === '정상' ? C.mute : c,
          weight: 600,
        },
      );
    });
    s +=
      pin(CX + 4, AY + 160, 1) +
      pin(CX + 428 + 196, AY + 160, 2) +
      pin(CX + 214 + 202, AY + 216, 3);
    s += note(NX, 210, 1, '표를 카드로 바꿨습니다', [
      '수조 하나가 카드 한 장입니다.',
      '테두리 색이 가장 높은 알림 단계입니다.',
    ]);
    s += note(NX, 360, 2, '끊긴 수조는 회색 점선 카드', [
      '값이 멈춘 것인지 끊긴 것인지',
      '마지막 수신 날짜로 구분합니다.',
    ]);
    s += note(NX, 510, 3, '문제가 있는 값만 색을 칠합니다', [
      '정상 값은 그대로 두어',
      '눈이 가야 할 곳만 남깁니다.',
    ]);
    s += cursor(NX + 190, 690, 'PM', C.coral);
    save('wf-monitoring.svg', s);
  }

  // ── 4. 3D 모니터링 ──────────────────────────────────────────────────
  {
    let s = title(
      '3D 모니터링 화면',
      '와이어프레임 · 계약 범위 밖에서 추가로 만든 화면입니다',
    );
    s += app(
      AX,
      AY,
      AW,
      AH,
      '수조 / 3D 모니터링',
      '3D 모니터링',
      2,
      '수조의 실제 배치대로 상태를 봅니다',
    );
    const vx = CX;
    const vy = AY + 100;
    s += rect(vx, vy, 844, 572, { fill: '#182A30', rx: 12 });
    // 바닥
    const P = (u, v) => [vx + 422 + (u - v) * 86, vy + 250 + (u + v) * 44];
    const floor = [P(-0.4, -0.4), P(4.4, -0.4), P(4.4, 2.4), P(-0.4, 2.4)];
    s += `<polygon points="${floor.map((p) => p.join(',')).join(' ')}" fill="#22383F" stroke="#35525A" stroke-width="1.5"/>`;
    for (let u = 0; u <= 4; u++)
      s += line(...P(u, -0.4), ...P(u, 2.4), { stroke: '#2C464E' });
    for (let v = 0; v <= 2; v++)
      s += line(...P(-0.4, v), ...P(4.4, v), { stroke: '#2C464E' });
    const st = ['정상', '경고', '끊김', '주의', '정상', '관심', '경고', '주의'];
    const order = [0, 1, 2, 3, 4, 5, 6, 7].sort(
      (a, b) => (a % 4) + Math.floor(a / 4) - ((b % 4) + Math.floor(b / 4)),
    );
    order.forEach((i) => {
      const [x, y] = P((i % 4) + 0.5, Math.floor(i / 4) * 1.1 + 0.45);
      const c = st[i] === '끊김' ? C.mute : sevColor[st[i]];
      s += `<path d="M${x - 46} ${y - 18}v22a46 22 0 0 0 92 0v-22z" fill="#3B5962"/>`;
      s += `<ellipse cx="${x}" cy="${y - 18}" rx="46" ry="22" fill="${st[i] === '끊김' ? '#4A636B' : '#4FB3B0'}" stroke="${c}" stroke-width="4"/>`;
      s += line(x, y - 40, x, y - 78, { stroke: '#9DB0B4', sw: 2 });
      s +=
        rect(x - 30, y - 106, 60, 30, { fill: c, rx: 6 }) +
        text(x, y - 85, String(i + 1).padStart(2, '0'), {
          size: 17,
          weight: 800,
          fill: '#fff',
          anchor: 'middle',
        });
    });
    // 전광판
    s +=
      rect(vx + 22, vy + 22, 270, 214, {
        fill: '#0E1B1F',
        stroke: '#35525A',
        rx: 10,
      }) +
      text(vx + 40, vy + 54, '알림 전광판', {
        size: 16,
        weight: 700,
        fill: '#fff',
      });
    [
      ['02', '경고', '수온 높음'],
      ['07', '경고', '수온 높음 · pH 낮음'],
      ['04', '주의', '수위 낮음'],
      ['08', '주의', '수위 낮음'],
      ['03', '끊김', '연결 끊김'],
    ].forEach(([n, sv, m], i) => {
      const yy = vy + 74 + i * 31;
      s +=
        rect(vx + 40, yy, 34, 22, {
          fill: sv === '끊김' ? C.mute : sevColor[sv],
          rx: 5,
        }) +
        text(vx + 57, yy + 16, n, {
          size: 13.5,
          weight: 800,
          fill: '#fff',
          anchor: 'middle',
        });
      s += text(vx + 84, yy + 16, m, { size: 14.5, fill: '#D5E0E2' });
    });
    s +=
      rect(vx + 650, vy + 22, 172, 40, {
        fill: '#0E1B1F',
        stroke: '#35525A',
        rx: 20,
      }) +
      rect(vx + 664, vy + 32, 38, 20, { fill: C.teal, rx: 10 }) +
      dot(vx + 692, vy + 42, 7, '#fff') +
      text(vx + 712, vy + 48, '자동 순회', {
        size: 15,
        fill: '#fff',
        weight: 600,
      });
    s += pin(vx + 296, vy + 40, 1) + pin(vx + 646, vy + 42, 2);
    s += note(NX, 210, 1, '전광판에 알림을 모았습니다', [
      '수조 번호 순으로 정리하고,',
      '항상 카메라 쪽을 보게 했습니다.',
    ]);
    s += note(NX, 360, 2, '자동 순회', [
      '켜 두면 카메라가 알림이 있는',
      '수조를 차례로 비춥니다.',
    ]);
    s += sticky(
      NX + 20,
      520,
      320,
      150,
      [
        '카드 화면과 같은 색을 써서',
        '두 화면을 오가도',
        '같은 상태로 읽힙니다',
      ],
      { rot: -2, fill: C.notePink },
    );
    save('wf-3d.svg', s);
  }

  // ── 5. 알림 목록 ────────────────────────────────────────────────────
  {
    let s = title('알림 화면', '와이어프레임 · 화면 속 값은 예시입니다');
    s += app(
      AX,
      AY,
      AW,
      AH,
      '알림 / 센서 · 장비',
      '알림',
      1,
      '수질 경고와 센서 · 장비 오류가 언제, 어디서 났는지 보고 확인한 사람을 남깁니다',
    );
    s += rect(CX, AY + 100, 844, 78, { fill: C.soft, rx: 10 });
    ['수조 그룹', '수조', '상태', '중요도', '확인 여부', '알림 일시'].forEach(
      (n, i) => {
        const x = CX + 18 + i * 137;
        s +=
          text(x, AY + 126, n, { size: 13.5, fill: C.mute }) +
          rect(x, AY + 134, 124, 32, { stroke: C.line, rx: 6 }) +
          text(x + 12, AY + 155, '전체', { size: 14.5, fill: C.sub });
        s += `<path d="M${x + 102} ${AY + 147}l5 5l5-5" fill="none" stroke="${C.mute}" stroke-width="2" stroke-linecap="round"/>`;
      },
    );
    const col = [
      CX + 18,
      CX + 120,
      CX + 232,
      CX + 330,
      CX + 470,
      CX + 640,
      CX + 746,
    ];
    [
      '수조',
      '상태',
      '중요도',
      '구분',
      '알림 내용',
      '알림 일시',
      '확인',
    ].forEach(
      (h, i) =>
        (s += text(col[i], AY + 216, h, {
          size: 14.5,
          weight: 700,
          fill: C.sub,
        })),
    );
    s += line(CX, AY + 230, CX + 844, AY + 230, { stroke: '#9AA7AA' });
    const data = [
      [
        '수조 07',
        '진행 중',
        '경고',
        '수질 경고',
        '수온 정상 범위 이탈',
        '12.03 09:41',
        '',
      ],
      [
        '수조 02',
        '진행 중',
        '경고',
        '수질 경고',
        '수온 정상 범위 이탈',
        '12.03 08:52',
        '',
      ],
      [
        '수조 04',
        '진행 중',
        '주의',
        '센서 · 장비',
        '수위 값 멈춤',
        '12.03 08:10',
        '',
      ],
      [
        '수조 03',
        '진행 중',
        '경고',
        '센서 · 장비',
        '장비 연결 끊김',
        '12.02 23:14',
        '확인 김○○',
      ],
      [
        '수조 06',
        '진행 중',
        '관심',
        '센서 · 장비',
        '용존산소 신호 없음',
        '12.02 17:30',
        '',
      ],
      [
        '수조 08',
        '정상 복귀',
        '주의',
        '센서 · 장비',
        '데이터 수신 지연',
        '12.01 11:42',
        '확인 이○○',
      ],
      [
        '수조 01',
        '정상 복귀',
        '관심',
        '수질 경고',
        'pH 정상 범위 접근',
        '11.30 14:21',
        '확인 김○○',
      ],
      [
        '수조 05',
        '정상 복귀',
        '주의',
        '센서 · 장비',
        '수위 값 멈춤',
        '11.29 07:45',
        '확인 이○○',
      ],
    ];
    data.forEach((r, i) => {
      const y = AY + 266 + i * 50;
      if (i % 2) s += rect(CX, y - 28, 844, 50, { fill: '#F8FAFA', rx: 0 });
      s += text(col[0], y, r[0], { size: 15.5, weight: 700 });
      s +=
        dot(col[1] + 5, y - 5, 5, r[1] === '진행 중' ? C.red : C.green) +
        text(col[1] + 16, y, r[1], { size: 15, fill: C.sub });
      s +=
        dot(col[2] + 5, y - 5, 5, sevColor[r[2]]) +
        text(col[2] + 16, y, r[2], { size: 15, fill: C.sub });
      s +=
        text(col[3], y, r[3], { size: 15, fill: C.sub }) +
        text(col[4], y, r[4], { size: 15.5 }) +
        text(col[5], y, r[5], { size: 15, fill: C.sub });
      s += r[6]
        ? text(col[6], y, r[6], { size: 14.5, fill: C.mute })
        : rect(col[6], y - 21, 84, 32, { fill: C.teal, rx: 7 }) +
          text(col[6] + 42, y, '확인하기', {
            size: 14.5,
            weight: 700,
            fill: '#fff',
            anchor: 'middle',
          });
      s += line(CX, y + 22, CX + 844, y + 22, { stroke: '#E6EBEB' });
    });
    s += text(CX, AY + 668, '총 128건', { size: 14.5, fill: C.mute });
    ['‹', '1', '2', '3', '›'].forEach(
      (n, i) =>
        (s +=
          rect(CX + 660 + i * 38, AY + 646, 32, 32, {
            fill: n === '1' ? C.ink : '#fff',
            stroke: n === '1' ? undefined : C.line,
            rx: 7,
          }) +
          text(CX + 676 + i * 38, AY + 668, n, {
            size: 15,
            weight: 700,
            fill: n === '1' ? '#fff' : C.sub,
            anchor: 'middle',
          })),
    );
    s +=
      pin(CX + 2, AY + 104, 1) +
      pin(col[4] - 16, AY + 211, 2) +
      pin(col[6] - 16, AY + 211, 3);
    s += note(NX, 210, 1, '필터를 여섯 개로 줄였습니다', [
      '기간 프리셋, 구분, 센서, 오류 종류',
      '필터는 뺐습니다.',
    ]);
    s += note(NX, 360, 2, '알림 이름은 화면 용어로', [
      '장비 용어 대신 "값 멈춤",',
      '"장비 연결 끊김"으로 보여 줍니다.',
    ]);
    s += note(NX, 510, 3, '확인한 사람과 시간이 남습니다', [
      '같은 알림은 한 번만 확인됩니다.',
    ]);
    save('wf-alarm.svg', s);
  }
};
wireframes();

// ── 6. 시스템 구조 ──────────────────────────────────────────────────
const node = (x, y, w, h, name, lines, o = {}) => {
  let s = rect(x, y, w, h, { rx: 14, shadow: 'sh', stroke: o.stroke, sw: 2.5 });
  s +=
    rect(x + 20, y + 20, 36, 36, { fill: o.tint ?? C.soft, rx: 9 }) +
    (o.icon ?? '');
  s += text(x + 68, y + 46, name, { size: 22, weight: 800 });
  lines.forEach(
    (l, i) =>
      (s += text(x + 22, y + 90 + i * 30, l, { size: 18, fill: C.sub })),
  );
  return s;
};
const section = (x, y, w, h, name, fill, color) =>
  rect(x, y, w, h, { fill, rx: 20, op: 0.55 }) +
  rect(x, y, w, h, {
    fill: 'none',
    stroke: color,
    sw: 1.5,
    rx: 20,
    dash: '2 7',
  }) +
  pill(x + 20, y - 18, name, { fill: color, color: '#fff', size: 17, h: 36 })
    .svg;
{
  let s = title(
    '시스템 구조',
    '2025년에 분석 플랫폼을 만들고, 2026년에 센서 쪽을 붙였습니다',
  );
  s += section(60, 190, 1100, 290, '2026 · 센서 알림', C.tealSoft, C.teal);
  s += section(
    60,
    540,
    1100,
    290,
    '2025 · 연구진용 분석',
    C.coralSoft,
    C.coral,
  );
  const wave = (x, y) =>
    `<path d="M${x} ${y}q5-8 10 0t10 0" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-linecap="round"/>`;
  s += node(
    100,
    250,
    250,
    180,
    '현장 센서',
    ['수온 · 용존산소 · pH', '수위 · 유량'],
    { tint: C.tealSoft, icon: wave(128, 290) },
  );
  s += node(
    440,
    250,
    280,
    180,
    '센서 시스템',
    ['값을 모으고', '오류를 판정해 알림 생성'],
    { tint: C.tealSoft, stroke: C.teal, icon: dot(478, 288, 8, C.teal) },
  );
  s += node(
    810,
    250,
    310,
    180,
    '양식장 플랫폼 서버',
    ['알림 조회, 확인 기록', '사육 · 분석 데이터 저장'],
    { icon: rect(840, 280, 16, 16, { fill: C.sub, rx: 3 }) },
  );
  s +=
    conn(350, 340, 436, 340, { color: C.teal }) +
    conn(720, 340, 806, 340, { color: C.teal, label: '조회만', ly: -30 });
  s += node(100, 600, 250, 180, '연구진', ['실측 데이터 엑셀'], {
    tint: C.coralSoft,
    icon: dot(138, 638, 8, C.coral),
  });
  s += node(
    440,
    600,
    680,
    180,
    '화면에서 바로 계산',
    [
      '엑셀 파싱 → 성장 예측 · 수질 시뮬레이션',
      '값을 바꾸면 서버를 거치지 않고 그래프가 바뀜',
    ],
    {
      tint: C.coralSoft,
      stroke: C.coral,
      icon: `<path d="M468 646l8-10l7 6l9-12" fill="none" stroke="${C.coral}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    },
  );
  s += conn(350, 690, 436, 690, { color: C.coral });
  s += conn(965, 600, 965, 434, {
    color: C.coral,
    vertical: true,
    label: '저장할 때만 PUT',
    lx: 96,
  });
  s += node(
    1250,
    400,
    290,
    200,
    '화면',
    ['대시보드 · 알림', '수조 모니터링 · 3D', '분석 · 예측'],
    { stroke: C.ink, icon: rect(1280, 430, 16, 12, { fill: C.ink, rx: 2 }) },
  );
  s +=
    conn(1120, 340, 1246, 460, { color: C.sub }) +
    conn(1120, 690, 1246, 540, { color: C.sub });
  s += sticky(
    1250,
    200,
    270,
    130,
    ['판정은 센서 시스템이,', '플랫폼은 그 결과를', '받아 보여 줍니다'],
    { rot: 2, size: 19 },
  );
  s += sticky(
    1260,
    660,
    270,
    130,
    [
      '계산식이 화면에만 있어',
      '2026년에 서버로 옮기는',
      '일이 과업이 됐습니다',
    ],
    { rot: -2, fill: C.notePink, size: 19 },
  );
  save('structure.svg', s);
}

// ── 7. 요구사항을 받은 방식 ─────────────────────────────────────────
{
  let s = title(
    '요구사항을 받은 방식',
    '연구진이 답하는 데 드는 시간을 줄이는 쪽으로 바꿨습니다',
  );
  s += section(60, 190, 700, 300, '처음', C.noteGray, C.mute);
  s += sticky(
    100,
    240,
    290,
    150,
    ['회의에서', '"필요한 기능을', '말씀해 주세요"'],
    { fill: C.noteGray, rot: -2, size: 22 },
  );
  s += sticky(
    430,
    270,
    290,
    150,
    ['연구진이 본업으로 바빠', '답이 늦었습니다', ''],
    { fill: '#fff', rot: 2, size: 21, by: '일정이 위험해짐' },
  );
  s += section(840, 190, 700, 300, '바꾼 뒤', C.tealSoft, C.teal);
  s += sticky(
    880,
    240,
    290,
    150,
    ['질문을 항목별로', '쪼갠 폼으로', '물었습니다'],
    { rot: 2, size: 22 },
  );
  s += sticky(
    1210,
    270,
    290,
    150,
    ['화면을 먼저 그려 가서', '"틀린 곳을', '짚어 주세요"'],
    { fill: C.noteTeal, rot: -2, size: 22 },
  );
  s += conn(760, 340, 836, 340, { color: C.coral, sw: 3.5 });
  s += text(60, 580, '진행한 순서', { size: 19, fill: C.mute, weight: 600 });
  const steps = [
    ['기존 메뉴와 사용자 여정 정리', 'Miro'],
    ['요구사항 받기', '네이버 폼'],
    ['화면으로 합의', 'Figma'],
    ['기능 단위 Task로', 'Jira'],
    ['매주 이슈 공유', '스프린트'],
  ];
  steps.forEach(([a, b], i) => {
    const x = 60 + i * 300;
    s += rect(x, 610, 270, 150, { rx: 14, shadow: 'sh' });
    s +=
      dot(x + 34, 646, 15, C.ink) +
      text(x + 34, 652, i + 1, {
        size: 17,
        weight: 800,
        fill: '#fff',
        anchor: 'middle',
      });
    s +=
      text(x + 22, 704, a, { size: 20, weight: 700 }) +
      pill(x + 22, 718, b, { fill: C.soft, size: 15.5, h: 28 }).svg;
    if (i < 4) s += conn(x + 270, 685, x + 298, 685, { noStart: true });
  });
  s += cursor(690, 430, '연구진', C.teal);
  save('flow-requirements.svg', s);
}

// ── 8. 분석 시간 전후 ───────────────────────────────────────────────
{
  let s = title(
    '분석 한 번에 걸리는 시간',
    '막대 길이가 걸린 시간입니다. 연구원 3명의 작업을 옆에서 보고 잰 값입니다',
  );
  const x0 = 60;
  const full = 1200; // 40분
  const track = (y, label, big, color, segs, w) => {
    let r = text(x0, y - 22, label, { size: 22, weight: 800, fill: color });
    r += rect(x0, y, w, 110, {
      fill: color === C.coral ? C.coral : '#fff',
      rx: 14,
      shadow: 'sh',
    });
    let x = x0;
    const sw = w / segs.length;
    segs.forEach((n, i) => {
      if (i)
        r += line(x, y + 16, x, y + 94, {
          stroke: color === C.coral ? '#ffffff80' : C.line,
          dash: '4 6',
        });
      if (w > 200)
        r +=
          dot(x + 30, y + 36, 13, C.soft) +
          text(x + 30, y + 42, i + 1, {
            size: 15,
            weight: 800,
            fill: C.sub,
            anchor: 'middle',
          }) +
          text(x + 22, y + 82, n, { size: 19.5, weight: 600, fill: C.sub });
      x += sw;
    });
    r += text(x0 + w + 30, y + 76, big, {
      size: 68,
      weight: 800,
      fill: color,
      ls: '-2',
    });
    return r;
  };
  s += track(
    250,
    '기존 · 엑셀 수식으로 직접 계산',
    '40분',
    C.sub,
    ['원시 데이터 받기', '엑셀에 붙여 넣기', '수식으로 계산', '그래프 그리기'],
    full,
  );
  s += track(520, '개편 뒤 · 화면에서 계산', '2분', C.coral, ['a'], full / 20);
  [
    ['엑셀 올리기', 0],
    ['화면이 계산해 차트로', 1],
    ['조건을 바꿔 비교', 2],
  ].forEach(([n, i]) => {
    const p = pill(x0 + 300 + i * 0, 0, n, {});
    void p;
  });
  let px = x0;
  ['엑셀 올리기', '화면이 계산해 차트로', '조건을 바꿔 비교'].forEach(
    (n, i) => {
      const p = pill(px, 660, `${i + 1}  ${n}`, {
        fill: '#fff',
        stroke: C.line,
        size: 18,
        h: 40,
        pad: 30,
      });
      s += p.svg;
      px += p.w + 12;
    },
  );
  s += sticky(
    1000,
    590,
    420,
    190,
    [
      '처음에는 데이터를 더 많이',
      '보여 주면 된다고 생각했습니다.',
      '지켜보니 시간이 드는 곳은',
      '보기 전의 엑셀 가공이었습니다.',
    ],
    { rot: -2, size: 21 },
  );
  save('flow-analysis.svg', s);
}

// ── 9. 계산 위치 ────────────────────────────────────────────────────
{
  let s = title(
    '계산을 어디서 할 것인가',
    '조작에 바로 반응하게 하려고 세 가지를 차례로 해 봤습니다',
  );
  const lane = (y, n, name, verdict, vcolor, steps, color) => {
    let r =
      dot(86, y + 55, 22, color) +
      text(86, y + 63, n, {
        size: 22,
        weight: 800,
        fill: '#fff',
        anchor: 'middle',
      });
    r +=
      text(126, y + 48, name, { size: 23, weight: 800 }) +
      text(126, y + 80, verdict, { size: 18.5, fill: vcolor, weight: 600 });
    let x = 500;
    steps.forEach(([label, w, kind], i) => {
      const fill =
        kind === 'wait' ? C.noteGray : kind === 'hit' ? color : '#fff';
      r += rect(x, y + 14, w, 82, {
        fill,
        rx: 12,
        shadow: kind === 'wait' ? undefined : 'sh',
        stroke: kind === 'wait' ? C.mute : undefined,
        dash: kind === 'wait' ? '5 6' : undefined,
      });
      r += text(x + w / 2, y + 63, label, {
        size: 18.5,
        weight: 700,
        fill: kind === 'hit' ? '#fff' : C.sub,
        anchor: 'middle',
      });
      if (i < steps.length - 1)
        r += conn(x + w, y + 55, x + w + 24, y + 55, { noStart: true });
      x += w + 26;
    });
    return r;
  };
  s += lane(
    190,
    1,
    '서버에서 계산',
    '값을 바꿀 때마다 기다림',
    C.mute,
    [
      ['값 조정', 150],
      ['서버 요청', 150],
      ['응답 대기', 300, 'wait'],
      ['그래프', 150],
    ],
    C.mute,
  );
  s += lane(
    360,
    2,
    '디바운싱 추가',
    '요청은 줄었지만 여전히 느림',
    C.mute,
    [
      ['값 조정', 150],
      ['잠시 묶어서 요청', 210],
      ['응답 대기', 240, 'wait'],
      ['그래프', 150],
    ],
    C.mute,
  );
  s += lane(
    530,
    3,
    '프런트에서 계산',
    '조작에 바로 반응',
    C.teal,
    [
      ['값 조정', 150],
      ['화면에서 계산 · 그래프', 280, 'hit'],
    ],
    C.teal,
  );
  s +=
    conn(956, 615, 1180, 615, {
      color: C.teal,
      dash: '6 7',
      label: '저장할 때만 PUT',
      noStart: true,
    }) +
    rect(1184, 574, 150, 82, { rx: 12, shadow: 'sh' }) +
    text(1259, 623, '서버', {
      size: 18.5,
      weight: 700,
      fill: C.sub,
      anchor: 'middle',
    });
  s +=
    line(60, 345, 1540, 345, { stroke: C.line, dash: '3 7' }) +
    line(60, 515, 1540, 515, { stroke: C.line, dash: '3 7' });
  s += sticky(
    60,
    710,
    560,
    130,
    ['대가: 계산식이 화면에만 남아', '화면 밖에서는 이 계산을 쓸 수 없습니다'],
    { rot: -1, fill: C.notePink, size: 21 },
  );
  s += sticky(
    700,
    720,
    560,
    130,
    [
      '이듬해 계산을 외부에 열어 달라는 요청이 오자',
      '서버로 옮기는 일이 새 과업이 됐습니다',
    ],
    { rot: 1, size: 21 },
  );
  save('flow-calc.svg', s);
}

// ── 10. 누가 무엇을 정했나 ──────────────────────────────────────────
{
  let s = title(
    '누가 무엇을 정했나',
    '기획자와 디자이너 없이 백엔드 1명, 프런트 1명이 진행했습니다',
  );
  const colx = [60, 560, 1060];
  [
    [
      'PM · 프런트 (본인)',
      C.coralSoft,
      C.coral,
      [['무엇을 먼저', '만들지'], ['화면 구성'], ['일정']],
      C.note,
    ],
    [
      '백엔드 담당자',
      C.tealSoft,
      C.teal,
      [['데이터 모델'], ['계산 로직']],
      C.noteTeal,
    ],
    [
      '연구진',
      C.noteGray,
      C.mute,
      [['연구 모델의', '수식'], ['결과 검증']],
      '#fff',
    ],
  ].forEach(([name, fill, color, notes, nfill], i) => {
    s += section(colx[i], 190, 480, 380, name, fill, color);
    notes.forEach(
      (n, k) =>
        (s += sticky(
          colx[i] + 34 + (k % 2) * 220,
          236 + Math.floor(k / 2) * 164 + (k % 2) * 16,
          196,
          140,
          n,
          { fill: nfill, rot: [-2, 2, -1][k], size: 21, bold: true },
        )),
    );
  });
  s += text(60, 650, '서로 묻고 기다리는 시간을 줄이려고 문서로 남긴 것', {
    size: 19,
    fill: C.mute,
    weight: 600,
  });
  [
    ['화면', 'Figma'],
    ['API 명세', 'Swagger · Confluence'],
    ['진행 상황', 'Jira 칸반'],
    ['산출물과 WBS', 'Spreadsheet'],
  ].forEach(([a, b], i) => {
    const x = 60 + i * 375;
    s +=
      rect(x, 680, 350, 110, { rx: 14, shadow: 'sh' }) +
      text(x + 24, 728, a, { size: 22, weight: 800 }) +
      text(x + 24, 762, b, { size: 18, fill: C.sub });
  });
  save('roles.svg', s);
}

// ── 11. 2026 범위 나누기 ────────────────────────────────────────────
{
  let s = title(
    '2026년 범위 나누기',
    '8월부터 12월까지 과업 51개. 센서 판정은 하드웨어 팀이 전담했습니다',
  );
  s += section(
    60,
    200,
    640,
    520,
    '하드웨어 팀이 맡은 범위',
    C.tealSoft,
    C.teal,
  );
  s += sticky(100, 260, 250, 130, ['센서 판정'], {
    fill: C.noteTeal,
    rot: -2,
    size: 24,
    bold: true,
  });
  s += sticky(400, 280, 250, 130, ['점검 이력의', '뒷단'], {
    fill: C.noteTeal,
    rot: 2,
    size: 24,
    bold: true,
  });
  s +=
    rect(110, 470, 250, 96, { rx: 12, shadow: 'sh' }) +
    text(235, 510, '직접 만든 탐지 엔진', {
      size: 18,
      weight: 700,
      fill: C.mute,
      anchor: 'middle',
      deco: 'line-through',
    }) +
    text(235, 540, '9월', { size: 16, fill: C.mute, anchor: 'middle' });
  s +=
    rect(400, 470, 250, 96, { rx: 12, shadow: 'sh', stroke: C.teal, sw: 2.5 }) +
    text(525, 510, '센서 시스템의 판정', {
      size: 18,
      weight: 800,
      anchor: 'middle',
    }) +
    text(525, 540, '받아서 보여 주기', {
      size: 16,
      fill: C.sub,
      anchor: 'middle',
    });
  s += conn(360, 518, 396, 518, { color: C.teal, noStart: true });
  s += text(110, 452, '판정 방식이 중간에 바뀌었습니다', {
    size: 18,
    fill: C.teal,
    weight: 700,
  });
  s += pill(100, 640, '하드웨어 팀이 말한 2달을 그대로 일정에 넣음', {
    fill: C.teal,
    color: '#fff',
    size: 18,
    h: 42,
    pad: 34,
  }).svg;
  s += section(780, 200, 760, 230, 'PM · 프런트 (본인)', C.coralSoft, C.coral);
  [
    ['WBS 51개 정리', '일정 관리'],
    ['알림 · 수조', '모니터링 화면'],
    ['3D 모니터링', '(범위 밖 추가)'],
  ].forEach(
    (n, k) =>
      (s += sticky(815 + k * 240, 248, 210, 140, n, {
        rot: [-2, 1, -1][k],
        size: 20,
        bold: true,
      })),
  );
  s += section(780, 490, 760, 230, '백엔드 담당자', C.noteGray, C.mute);
  [['센서 시스템', '연동 API'], ['오류 기준 설정'], ['확인 기록 저장']].forEach(
    (n, k) =>
      (s += sticky(815 + k * 240, 538, 210, 140, n, {
        fill: '#fff',
        rot: [1, -2, 2][k],
        size: 20,
        bold: true,
      })),
  );
  s +=
    rect(60, 770, 1480, 84, { rx: 14, shadow: 'sh' }) +
    dot(104, 812, 17, C.ink) +
    `<path d="M96 812l6 6l11-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += text(
    138,
    820,
    '바뀐 일이 하드웨어 팀이 맡은 범위 안에 있어서, 개발 일정에는 영향이 없었습니다',
    { size: 21, weight: 700 },
  );
  save('scope-2026.svg', s);
}

// ── 12. 알림 용어 ───────────────────────────────────────────────────
{
  let s = title(
    '알림 이름을 화면 용어로',
    '센서 시스템이 보내는 이름을 양식장 화면에서 바꿔 보여 줍니다',
  );
  s += text(60, 196, '센서 시스템이 보내는 이름', {
    size: 19,
    fill: C.mute,
    weight: 600,
  });
  s += frame(760, 190, 780, 520, '알림 / 목록');
  s +=
    text(790, 240, '알림 내용', { size: 16, weight: 700, fill: C.sub }) +
    text(1250, 240, '중요도', { size: 16, weight: 700, fill: C.sub }) +
    line(780, 256, 1520, 256, { stroke: '#9AA7AA' });
  [
    ['노드 오프라인', '장비 연결 끊김', '경고'],
    ['RTU 통신 이상', '장비 통신 끊김', '경고'],
    ['센서 신선도 이상', '데이터 수신 지연', '주의'],
    ['센서 미발견', '센서 신호 없음', '관심'],
    ['값 고착', '값 멈춤', '주의'],
  ].forEach(([a, b, sv], i) => {
    const y = 226 + i * 88;
    s += sticky(60 + (i % 2) * 24, y, 300, 66, [a], {
      fill: C.noteGray,
      rot: i % 2 ? 1.5 : -1.5,
      size: 21,
      color: C.sub,
    });
    s += conn(392, y + 33, 772, y + 77, { color: C.coral });
    s +=
      text(790, y + 85, b, { size: 23, weight: 800 }) +
      dot(1256, y + 78, 6, sevColor[sv]) +
      text(1270, y + 85, sv, { size: 18, fill: C.sub });
    s +=
      rect(1400, y + 60, 100, 36, { fill: C.teal, rx: 8 }) +
      text(1450, y + 84, '확인하기', {
        size: 15.5,
        weight: 700,
        fill: '#fff',
        anchor: 'middle',
      });
    s += line(780, y + 110, 1520, y + 110, { stroke: '#E6EBEB' });
  });
  s += text(60, 790, '중요도 이름과 색도 통일했습니다', {
    size: 19,
    fill: C.mute,
    weight: 600,
  });
  let x = 60;
  ['긴급', '경고', '주의', '관심'].forEach((n) => {
    const p = pill(x, 808, n, {
      fill: sevColor[n],
      color: '#fff',
      size: 18,
      h: 40,
      pad: 36,
    });
    s += p.svg;
    x += p.w + 12;
  });
  s += sticky(
    800,
    740,
    420,
    110,
    [
      '화면에서만 바꿨습니다. 원본 이름도',
      '바꿔 달라는 요청을 문서로 남겼습니다',
    ],
    { rot: -1, size: 19 },
  );
  save('terms.svg', s);
}

// ── 13. 대표 이미지: 보드를 멀리서 본 모습 ──────────────────────────
{
  const mini = (x, y, w, h, name, body) =>
    `<g>${frame(x, y, w, h, name)}${body}</g>`;
  let s = '';
  // 모니터링 카드
  let b = rect(820, 150, 120, 500, { fill: C.soft, rx: 0 });
  const cs = [C.green, C.orange, '#A9B4B6', C.yellow, C.green, C.blue];
  cs.forEach((c, i) => {
    const x = 970 + (i % 3) * 190;
    const y = 220 + Math.floor(i / 3) * 210;
    b += rect(x, y, 172, 190, {
      stroke: c,
      sw: 3,
      rx: 12,
      dash: c === '#A9B4B6' ? '6 6' : undefined,
    });
    b += rect(x + 16, y + 20, 70, 14, { fill: C.ink, rx: 7 });
    for (let r = 0; r < 4; r++)
      b +=
        rect(x + 16, y + 58 + r * 30, 50, 9, { fill: '#C3CCCD', rx: 5 }) +
        rect(x + 110, y + 58 + r * 30, 46, 9, {
          fill: r === i % 4 && c !== C.green ? c : '#9AA7AA',
          rx: 5,
        });
  });
  b += rect(970, 172, 200, 22, { fill: C.ink, rx: 6 });
  s += mini(820, 150, 740, 500, '수조 / 모니터링', b);
  // 성장 예측 차트
  let g = '';
  for (let i = 0; i < 5; i++)
    g += line(500, 470 + i * 60, 760, 470 + i * 60, { stroke: '#E6EBEB' });
  g += poly(
    [
      [500, 700],
      [560, 690],
      [620, 650],
      [680, 590],
      [720, 540],
      [760, 500],
    ],
    { sw: 5 },
  );
  [
    [500, 696],
    [560, 686],
    [620, 656],
    [680, 596],
  ].forEach(([x, y]) => (g += dot(x, y, 8, '#fff', { stroke: C.teal, sw: 4 })));
  g += rect(470, 420, 140, 20, { fill: C.ink, rx: 6 });
  s += mini(440, 390, 350, 350, '분석 / 성장 예측', g);
  s += sticky(110, 330, 260, 150, ['분석 한 번', '40분 → 2분'], {
    rot: -3,
    size: 28,
    bold: true,
  });
  s += sticky(90, 600, 270, 130, ['시간이 드는 곳은', '엑셀 가공이었다'], {
    rot: 2,
    fill: C.noteTeal,
    size: 21,
  });
  s += sticky(
    1180,
    700,
    280,
    130,
    ['판정은 센서 시스템,', '화면은 받아 보여 주기'],
    { rot: -2, fill: C.notePink, size: 20 },
  );
  s += conn(372, 420, 436, 500, { color: C.coral });
  s += conn(362, 660, 436, 620, { color: C.teal });
  s += cursor(900, 720, 'PM', C.coral);
  save('thumbnail.svg', s);
}

// ── 휴대폰용 판 ─────────────────────────────────────────────────────
// 가로 800짜리 세로로 긴 그림이다. 휴대폰 폭(약 340px)으로 줄어도 본문이 11px 이상으로 보이도록 글자를 키웠다.
const MW = 800;
const wrap = (s, size, maxW) => {
  const lines = [];
  let cur = '';
  for (const word of String(s).split(' ')) {
    const t = cur ? `${cur} ${word}` : word;
    if (cur && tw(t, size) > maxW) {
      lines.push(cur);
      cur = word;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
};
const mobileBoard = (name, build, bw = MW) => {
  let s = '';
  let y = 78;
  let x = 40;
  let w = bw - 80;
  const b = {
    title(t, sub) {
      wrap(t, 46, w).forEach((l) => {
        s += text(x, y, l, { size: 46, weight: 800, ls: '-0.5' });
        y += 58;
      });
      if (sub) {
        y -= 8;
        wrap(sub, 27, w).forEach((l) => {
          s += text(x, y, l, { size: 27, fill: C.sub });
          y += 40;
        });
      }
      y += 22;
    },
    para(t, o = {}) {
      const size = o.size ?? 27;
      wrap(t, size, w).forEach((l) => {
        s += text(x, y + size, l, {
          size,
          fill: o.fill ?? C.mute,
          weight: o.weight ?? 600,
        });
        y += size * 1.45;
      });
      y += 14;
    },
    gap(n) {
      y += n;
    },
    card(nameText, lines = [], o = {}) {
      const pad = 26;
      const iw = w - pad * 2 - (o.badge ? 64 : 0);
      const nl = nameText ? wrap(nameText, 31, iw) : [];
      const bl = lines.flatMap((l) => wrap(l, 27, iw));
      const h = pad + nl.length * 42 + bl.length * 39 + pad - 6;
      s += rect(x, y, w, h, {
        rx: 16,
        shadow: 'sh',
        stroke: o.stroke,
        sw: 3,
        fill: o.fill,
      });
      let tx = x + pad;
      if (o.badge) {
        s +=
          dot(x + pad + 22, y + pad + 20, 24, o.badgeColor ?? C.ink) +
          text(x + pad + 22, y + pad + 30, o.badge, {
            size: 27,
            weight: 800,
            fill: '#fff',
            anchor: 'middle',
          });
        tx += 64;
      }
      let ty = y + pad + 28;
      nl.forEach((l) => {
        s += text(tx, ty, l, {
          size: 31,
          weight: 800,
          fill: o.color ?? C.ink,
          deco: o.strike ? 'line-through' : undefined,
        });
        ty += 42;
      });
      bl.forEach((l) => {
        s += text(tx, ty - 2, l, { size: 27, fill: o.subColor ?? C.sub });
        ty += 39;
      });
      y += h + 16;
    },
    note(t, o = {}) {
      const size = 28;
      const lines = wrap(t, size, w - 56);
      const h =
        22 + size + (lines.length - 1) * size * 1.5 + 28 + (o.by ? 34 : 0);
      s += sticky(x + 4, y, w - 8, h, lines, {
        size,
        rot: o.rot ?? -0.6,
        fill: o.fill,
        by: o.by,
        color: o.color,
      });
      y += h + 24;
    },
    arrow(label, color = C.sub) {
      const cx = x + 56;
      const id = color === C.coral ? 'aC' : color === C.teal ? 'aT' : 'aS';
      y -= 4;
      s += `<path d="M${cx} ${y}V${y + 44}" stroke="${color}" stroke-width="4" fill="none" marker-end="url(#${id})" stroke-linecap="round"/>`;
      if (label)
        s += text(cx + 30, y + 32, label, {
          size: 26,
          weight: 700,
          fill: color,
        });
      y += 62;
    },
    // 알약을 줄바꿈하며 늘어놓는다. chain이면 사이에 화살표를 넣는다.
    pills(items, o = {}) {
      let px = x;
      const h = 50;
      items.forEach((it, i) => {
        const [label, st = {}] = Array.isArray(it) ? it : [it];
        const pw = tw(label, 26) + 40;
        const arrowW = o.chain && i ? 34 : 0;
        if (px > x && px + arrowW + pw > x + w) {
          px = x;
          y += h + 12;
        }
        if (arrowW && px > x) {
          s += text(px + 3, y + 34, '→', {
            size: 26,
            fill: C.mute,
            weight: 700,
          });
          px += arrowW;
        }
        s += rect(px, y, pw, h, {
          fill: st.fill ?? o.fill ?? '#fff',
          rx: o.square ? 10 : h / 2,
          stroke: st.stroke ?? o.stroke,
          sw: 2,
          dash: st.dash,
          shadow: o.square ? 'shNote' : undefined,
        });
        s += text(px + pw / 2, y + 34, label, {
          size: 26,
          weight: 700,
          fill: st.color ?? o.color ?? C.ink,
          anchor: 'middle',
        });
        px += pw + 12;
      });
      y += h + 22;
    },
    group(nameText, fill, color, fn) {
      const y0 = y;
      const saved = s;
      s = '';
      y += 70;
      x += 22;
      w -= 44;
      fn();
      x -= 22;
      w += 44;
      const inner = s;
      const gh = y - y0 - 22;
      s =
        saved +
        rect(x, y0 + 22, w, gh, { fill, rx: 22, op: 0.55 }) +
        rect(x, y0 + 22, w, gh, {
          fill: 'none',
          stroke: color,
          sw: 2,
          rx: 22,
          dash: '3 9',
        }) +
        pill(x + 20, y0, nameText, {
          fill: color,
          color: '#fff',
          size: 25,
          h: 46,
          pad: 36,
        }).svg +
        inner;
      y += 30;
    },
    // 가로 판에서는 옆으로 나란히, 휴대폰 판에서는 위에서 아래로 쌓는다
    columns(fns, o = {}) {
      if (bw === MW) {
        fns.forEach((f) => f());
        return;
      }
      const gap = o.gap ?? 44;
      const ratios = o.ratios ?? fns.map(() => 1);
      const total = ratios.reduce((a, r) => a + r, 0);
      const x0 = x;
      const w0 = w;
      const y0 = y;
      const unit = (w0 - gap * (fns.length - 1)) / total;
      let cx = x0;
      let maxY = y0;
      fns.forEach((f, i) => {
        x = cx;
        w = unit * ratios[i];
        y = y0;
        f();
        maxY = Math.max(maxY, y);
        cx += w + gap;
      });
      x = x0;
      w = w0;
      y = maxY;
    },
    raw(fn) {
      const r = fn(x, y, w);
      s += r.svg;
      y += r.h;
    },
  };
  build(b);
  if (bw === MW) {
    fs.writeFileSync(path.join(out, name), doc(s, MW, Math.round(y + 24)));
    return;
  }
  // 가로 판은 16:9를 지킨다. 내용이 길면 판을 키우고 가운데에 놓는다.
  const h = Math.max(H, Math.round(y + 30));
  const fullW = Math.round(Math.max(bw, (h * 16) / 9));
  fs.writeFileSync(
    path.join(out, name),
    doc(`<g transform="translate(${(fullW - bw) / 2} 0)">${s}</g>`, fullW, h),
  );
};

// 와이어프레임: 앱 화면만 잘라 위에 놓고, 번호 설명을 아래에 크게 쓴다
const saveWireMobile = (name, body) => {
  const notes = mNotes;
  const head = mTitle;
  mNotes = [];
  mTitle = null;
  mobileBoard(name.replace('.svg', '-m.svg'), (b) => {
    b.title(head.t, head.sub);
    b.raw((x, y) => {
      const vx = AX - 14;
      const vy = AY - 38;
      const vw = AW + 28;
      const vh = AH + 58;
      const w = MW - 32;
      const h = (w * vh) / vw;
      return {
        svg: `<svg x="16" y="${y}" width="${w}" height="${h}" viewBox="${vx} ${vy} ${vw} ${vh}">${body}</svg>`,
        h: h + 26,
      };
    });
    notes.forEach((n) =>
      b.card(n.title, [n.lines.join(' ')], {
        badge: n.n,
        badgeColor: C.coral,
      }),
    );
  });
};
MOBILE = true;
wireframes();
MOBILE = false;

mobileBoard('structure-m.svg', (b) => {
  b.title(
    '시스템 구조',
    '2025년에 분석 플랫폼을 만들고, 2026년에 센서 쪽을 붙였습니다',
  );
  b.group('2026 · 센서 알림', C.tealSoft, C.teal, () => {
    b.card('현장 센서', ['수온 · 용존산소 · pH · 수위 · 유량']);
    b.arrow('', C.teal);
    b.card('센서 시스템', ['값을 모으고 오류를 판정해 알림 생성'], {
      stroke: C.teal,
    });
    b.arrow('조회만', C.teal);
    b.card('양식장 플랫폼 서버', ['알림 조회, 확인 기록 저장']);
    b.gap(6);
    b.note('판정은 센서 시스템이, 플랫폼은 그 결과를 받아 보여 줍니다', {
      rot: 0.6,
    });
  });
  b.group('2025 · 연구진용 분석', C.coralSoft, C.coral, () => {
    b.card('연구진', ['실측 데이터 엑셀']);
    b.arrow('', C.coral);
    b.card(
      '화면에서 바로 계산',
      [
        '엑셀 파싱 → 성장 예측 · 수질 시뮬레이션',
        '값을 바꾸면 서버를 거치지 않고 그래프가 바뀜',
      ],
      { stroke: C.coral },
    );
    b.arrow('저장할 때만 PUT', C.coral);
    b.card('양식장 플랫폼 서버', ['사육 · 분석 데이터 저장']);
    b.gap(6);
    b.note(
      '계산식이 화면에만 있어 2026년에 서버로 옮기는 일이 과업이 됐습니다',
      {
        fill: C.notePink,
      },
    );
  });
});

mobileBoard('flow-requirements-m.svg', (b) => {
  b.title(
    '요구사항을 받은 방식',
    '연구진이 답하는 데 드는 시간을 줄이는 쪽으로 바꿨습니다',
  );
  b.group('처음', C.noteGray, C.mute, () => {
    b.note('회의에서 "필요한 기능을 말씀해 주세요"', { fill: C.noteGray });
    b.note('연구진이 본업으로 바빠 답이 늦었고, 일정이 위험해졌습니다', {
      fill: '#fff',
      rot: 0.6,
    });
  });
  b.arrow('', C.coral);
  b.group('바꾼 뒤', C.tealSoft, C.teal, () => {
    b.note('질문을 항목별로 쪼갠 폼으로 물었습니다', { rot: 0.6 });
    b.note('화면을 먼저 그려 가서 "틀린 곳을 짚어 주세요"', {
      fill: C.noteTeal,
    });
  });
  b.para('진행한 순서');
  [
    ['기존 메뉴와 사용자 여정 정리', 'Miro'],
    ['요구사항 받기', '네이버 폼'],
    ['화면으로 합의', 'Figma'],
    ['기능 단위 Task로', 'Jira'],
    ['매주 이슈 공유', '스프린트'],
  ].forEach(([a, tag], i) => b.card(a, [tag], { badge: i + 1 }));
});

mobileBoard('flow-analysis-m.svg', (b) => {
  b.title(
    '분석 한 번에 걸리는 시간',
    '막대 길이가 걸린 시간입니다. 연구원 3명의 작업을 옆에서 보고 잰 값입니다',
  );
  const track = (label, big, color, ratio) =>
    b.raw((x, y, w) => ({
      svg:
        text(x, y + 30, label, { size: 28, weight: 800, fill: color }) +
        text(x, y + 132, big, {
          size: 92,
          weight: 800,
          fill: color,
          ls: '-2',
        }) +
        rect(x, y + 158, Math.max(w * ratio, 36), 54, {
          fill: color === C.coral ? C.coral : '#fff',
          rx: 12,
          shadow: 'sh',
        }),
      h: 238,
    }));
  track('기존 · 엑셀 수식으로 직접 계산', '40분', C.sub, 1);
  b.pills(
    [
      '1 원시 데이터 받기',
      '2 엑셀에 붙여 넣기',
      '3 수식으로 계산',
      '4 그래프 그리기',
    ],
    {
      stroke: C.line,
      color: C.sub,
    },
  );
  b.gap(26);
  track('개편 뒤 · 화면에서 계산', '2분', C.coral, 1 / 20);
  b.pills(['1 엑셀 올리기', '2 화면이 계산해 차트로', '3 조건을 바꿔 비교'], {
    stroke: C.line,
    color: C.sub,
  });
  b.gap(16);
  b.note(
    '처음에는 데이터를 더 많이 보여 주면 된다고 생각했습니다. 지켜보니 시간이 드는 곳은 보기 전의 엑셀 가공이었습니다.',
  );
});

mobileBoard('flow-calc-m.svg', (b) => {
  b.title(
    '계산을 어디서 할 것인가',
    '조작에 바로 반응하게 하려고 세 가지를 차례로 해 봤습니다',
  );
  const wait = { fill: C.noteGray, stroke: C.mute, dash: '5 6', color: C.sub };
  const lane = (n, nameText, verdict, color, steps) => {
    b.card(nameText, [verdict], {
      badge: n,
      badgeColor: color,
      subColor: color === C.teal ? C.teal : C.sub,
    });
    b.pills(steps, { chain: true, square: true, color: C.sub });
    b.gap(14);
  };
  lane(1, '서버에서 계산', '값을 바꿀 때마다 기다림', C.mute, [
    '값 조정',
    '서버 요청',
    ['응답 대기', wait],
    '그래프',
  ]);
  lane(2, '디바운싱 추가', '요청은 줄었지만 여전히 느림', C.mute, [
    '값 조정',
    '잠시 묶어서 요청',
    ['응답 대기', wait],
    '그래프',
  ]);
  lane(3, '프런트에서 계산', '조작에 바로 반응', C.teal, [
    '값 조정',
    ['화면에서 계산 · 그래프', { fill: C.teal, color: '#fff' }],
  ]);
  b.gap(-14);
  b.arrow('저장할 때만 PUT', C.teal);
  b.pills(['서버'], { square: true, color: C.sub });
  b.gap(10);
  b.note(
    '대가: 계산식이 화면에만 남아 화면 밖에서는 이 계산을 쓸 수 없습니다',
    {
      fill: C.notePink,
    },
  );
  b.note(
    '이듬해 계산을 외부에 열어 달라는 요청이 오자 서버로 옮기는 일이 새 과업이 됐습니다',
    {
      rot: 0.6,
    },
  );
});

mobileBoard('roles-m.svg', (b) => {
  b.title(
    '누가 무엇을 정했나',
    '기획자와 디자이너 없이 백엔드 1명, 프런트 1명이 진행했습니다',
  );
  b.group('PM · 프런트 (본인)', C.coralSoft, C.coral, () =>
    b.pills(['무엇을 먼저 만들지', '화면 구성', '일정'], {
      square: true,
      fill: C.note,
    }),
  );
  b.group('백엔드 담당자', C.tealSoft, C.teal, () =>
    b.pills(['데이터 모델', '계산 로직'], { square: true, fill: C.noteTeal }),
  );
  b.group('연구진', C.noteGray, C.mute, () =>
    b.pills(['연구 모델의 수식', '결과 검증'], { square: true }),
  );
  b.para('서로 묻고 기다리는 시간을 줄이려고 문서로 남긴 것');
  [
    ['화면', 'Figma'],
    ['API 명세', 'Swagger · Confluence'],
    ['진행 상황', 'Jira 칸반'],
    ['산출물과 WBS', 'Spreadsheet'],
  ].forEach(([a, t]) => b.card(a, [t]));
});

mobileBoard('scope-2026-m.svg', (b) => {
  b.title(
    '2026년 범위 나누기',
    '8월부터 12월까지 과업 51개. 센서 판정은 하드웨어 팀이 전담했습니다',
  );
  b.group('하드웨어 팀이 맡은 범위', C.tealSoft, C.teal, () => {
    b.pills(['센서 판정', '점검 이력의 뒷단'], {
      square: true,
      fill: C.noteTeal,
    });
    b.para('판정 방식이 중간에 바뀌었습니다', { fill: C.teal, weight: 700 });
    b.card('직접 만든 탐지 엔진', ['9월'], {
      strike: true,
      color: C.mute,
      subColor: C.mute,
    });
    b.arrow('', C.teal);
    b.card('센서 시스템의 판정', ['받아서 보여 주기'], { stroke: C.teal });
    b.card('', ['하드웨어 팀이 말한 2달을 그대로 일정에 넣음'], {
      fill: C.teal,
      subColor: '#fff',
    });
  });
  b.group('PM · 프런트 (본인)', C.coralSoft, C.coral, () =>
    b.pills(
      [
        'WBS 51개 정리 · 일정 관리',
        '알림 · 수조 모니터링 화면',
        '3D 모니터링 (범위 밖 추가)',
      ],
      { square: true, fill: C.note },
    ),
  );
  b.group('백엔드 담당자', C.noteGray, C.mute, () =>
    b.pills(['센서 시스템 연동 API', '오류 기준 설정', '확인 기록 저장'], {
      square: true,
    }),
  );
  b.card(
    '바뀐 일이 하드웨어 팀이 맡은 범위 안에 있어서, 개발 일정에는 영향이 없었습니다',
    [],
    {
      stroke: C.ink,
    },
  );
});

mobileBoard('terms-m.svg', (b) => {
  b.title(
    '알림 이름을 화면 용어로',
    '센서 시스템이 보내는 이름을 양식장 화면에서 바꿔 보여 줍니다',
  );
  [
    ['노드 오프라인', '장비 연결 끊김', '경고'],
    ['RTU 통신 이상', '장비 통신 끊김', '경고'],
    ['센서 신선도 이상', '데이터 수신 지연', '주의'],
    ['센서 미발견', '센서 신호 없음', '관심'],
    ['값 고착', '값 멈춤', '주의'],
  ].forEach(([a, n, sv]) =>
    b.raw((x, y, w) => ({
      svg:
        rect(x, y, w, 118, { rx: 16, shadow: 'sh' }) +
        text(x + 26, y + 44, a, {
          size: 25,
          fill: C.mute,
          deco: 'line-through',
        }) +
        text(x + 26, y + 92, `→ ${n}`, { size: 32, weight: 800 }) +
        dot(x + w - 110, y + 60, 9, sevColor[sv]) +
        text(x + w - 92, y + 70, sv, { size: 27, fill: C.sub, weight: 600 }),
      h: 134,
    })),
  );
  b.gap(10);
  b.para('중요도 이름과 색도 통일했습니다');
  b.pills(
    ['긴급', '경고', '주의', '관심'].map((n) => [
      n,
      { fill: sevColor[n], color: '#fff' },
    ]),
  );
  b.note(
    '화면에서만 바꿨습니다. 원본 이름도 바꿔 달라는 요청을 문서로 남겼습니다',
  );
});

// ── 기상청 ──────────────────────────────────────────────────────────
// 보안서약 때문에 화면 캡처 대신 쓰는 그림이다. 한 번 쓰면 PC용(가로)과 휴대폰용(세로)이 같이 나온다.
out = 'public/projects/mmis';
fs.mkdirSync(out, { recursive: true });
const duo = (name, build) => {
  mobileBoard(`${name}.svg`, build, W);
  mobileBoard(`${name}-m.svg`, build);
};
const bigPin = (x, y, n) =>
  dot(x, y, 30, C.coral, { stroke: '#fff', sw: 5 }) +
  text(x, y + 12, n, { size: 34, weight: 800, fill: '#fff', anchor: 'middle' });
const bars = (x, y, widths, o = {}) =>
  widths
    .map((bwid, i) =>
      rect(x, y + i * (o.gap ?? 26), bwid, o.h ?? 12, {
        fill: o.fill ?? '#C3CCCD',
        rx: 6,
      }),
    )
    .join('');
// 지도 서비스의 일반적인 모양. 실제 화면 배치를 옮긴 것이 아니다.
const wfMap = (x, y, w) => {
  const vw = 1000;
  const vh = 640;
  let g = rect(0, 0, vw, vh, { rx: 16, shadow: 'sh' });
  g += dot(34, 36, 12, C.teal) + rect(56, 26, 90, 20, { fill: C.ink, rx: 6 });
  [0, 1, 2, 3, 4].forEach(
    (i) =>
      (g += rect(210 + i * 96, 28, 72, 16, {
        fill: i === 0 ? C.teal : '#C3CCCD',
        rx: 8,
      })),
  );
  g +=
    rect(690, 16, 286, 40, { fill: C.soft, rx: 20, stroke: C.line }) +
    dot(716, 36, 8, 'none', { stroke: C.mute, sw: 3 }) +
    rect(736, 30, 120, 12, { fill: '#C3CCCD', rx: 6 });
  g += line(0, 72, vw, 72, { stroke: C.line });
  g += `<rect x="0" y="73" width="210" height="${vh - 73 - 16}" fill="${C.soft}"/>`;
  g += bars(24, 104, [130, 110, 150, 96, 140, 120, 104], { gap: 44, h: 16 });
  g += `<rect x="210" y="73" width="790" height="467" fill="#D9E8EE"/>`;
  g += `<path d="M470 73c-30 60 10 110-20 170s-70 70-50 140s80 90 60 157h250c30-70-30-120 0-190s70-90 40-160s-80-60-70-117z" fill="#EEF1E4"/>`;
  [0, 1, 2, 3].forEach(
    (i) =>
      (g +=
        line(210, 150 + i * 100, 1000, 150 + i * 100, {
          stroke: '#ffffff90',
          dash: '4 8',
        }) +
        line(330 + i * 180, 73, 330 + i * 180, 540, {
          stroke: '#ffffff90',
          dash: '4 8',
        })),
  );
  g +=
    `<ellipse cx="350" cy="300" rx="90" ry="60" fill="${C.teal}" opacity="0.28"/>` +
    `<ellipse cx="350" cy="300" rx="50" ry="32" fill="${C.teal}" opacity="0.4"/>` +
    `<ellipse cx="880" cy="420" rx="70" ry="50" fill="${C.blue}" opacity="0.25"/>`;
  g +=
    rect(840, 96, 136, 150, { rx: 10, shadow: 'shNote' }) +
    bars(856, 116, [60, 90, 76, 84], { gap: 30 });
  g += `<rect x="210" y="540" width="790" height="${vh - 540 - 16}" fill="#fff"/>`;
  g +=
    dot(256, 584, 22, C.teal) +
    `<path d="M249 573l18 11l-18 11z" fill="#fff"/>` +
    line(310, 584, 960, 584, { stroke: '#E1E7E7', sw: 8 }) +
    line(310, 584, 560, 584, { stroke: C.teal, sw: 8 }) +
    dot(560, 584, 14, '#fff', { stroke: C.teal, sw: 5 });
  for (let i = 0; i < 9; i++)
    g += line(310 + i * 81, 600, 310 + i * 81, 610, { stroke: C.mute, sw: 2 });
  g += bigPin(196, 110, 1) + bigPin(676, 36, 2) + bigPin(832, 110, 3);
  const h = (w * vh) / vw;
  return {
    svg: `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="-14 -14 ${vw + 28} ${vh + 28}">${g}</svg>`,
    h: h + 24,
  };
};
// 휴대폰 화면의 일반적인 모양
const wfPhone = (x, y, w) => {
  const vw = 420;
  const vh = 760;
  let g = rect(0, 0, vw, vh, { rx: 44, fill: C.ink });
  g += rect(12, 12, vw - 24, vh - 24, { rx: 34 });
  g += dot(44, 58, 10, C.teal) + rect(62, 49, 110, 18, { fill: C.ink, rx: 6 });
  g += rect(330, 46, 56, 24, { fill: C.soft, rx: 12 });
  [0, 1, 2, 3].forEach((i) => {
    const cx = 32 + (i % 2) * 184;
    const cy = 100 + Math.floor(i / 2) * 132;
    g +=
      rect(cx, cy, 172, 118, { rx: 14, fill: C.soft }) +
      rect(cx + 16, cy + 18, 70, 12, { fill: '#C3CCCD', rx: 6 }) +
      rect(cx + 16, cy + 46, 96, 30, {
        fill: [C.teal, C.blue, C.orange, C.ink][i],
        rx: 8,
      }) +
      rect(cx + 16, cy + 90, 120, 10, { fill: '#C3CCCD', rx: 5 });
  });
  g += `<rect x="32" y="376" width="356" height="230" rx="14" fill="#D9E8EE"/>`;
  g += `<path d="M190 376c-20 50 20 80 0 120s-40 60-20 110h150c20-50-20-80 0-120s30-60 10-110z" fill="#EEF1E4"/>`;
  g += `<ellipse cx="120" cy="490" rx="56" ry="38" fill="${C.teal}" opacity="0.32"/>`;
  g +=
    dot(60, 670, 20, C.teal) +
    `<path d="M54 660l16 10l-16 10z" fill="#fff"/>` +
    line(100, 670, 380, 670, { stroke: '#E1E7E7', sw: 8 }) +
    line(100, 670, 220, 670, { stroke: C.teal, sw: 8 }) +
    dot(220, 670, 13, '#fff', { stroke: C.teal, sw: 5 });
  g += bigPin(400, 166, 1) + bigPin(400, 670, 2);
  const dw = Math.min(w, 380);
  const h = (dw * vh) / vw;
  return {
    svg: `<svg x="${x + (w - dw) / 2}" y="${y}" width="${dw}" height="${h}" viewBox="-20 -10 ${vw + 40} ${vh + 20}">${g}</svg>`,
    h: h + 24,
  };
};
const wait = { fill: C.noteGray, stroke: C.mute, dash: '5 6', color: C.sub };
const timeBar = (b, label, big, color, ratio) =>
  b.raw((x, y, w) => ({
    svg:
      text(x, y + 30, label, { size: 28, weight: 800, fill: color }) +
      text(x, y + 132, big, { size: 92, weight: 800, fill: color, ls: '-2' }) +
      rect(x, y + 158, Math.max(w * ratio, 36), 54, {
        fill: color === C.coral ? C.coral : '#fff',
        rx: 12,
        shadow: 'sh',
      }),
    h: 238,
  }));

const overview = (b) => {
  b.title(
    '기상청 대국민 서비스 3년',
    '해마다 따로 진행한 사업 세 번을 이어서 맡았습니다',
  );
  b.columns([
    () =>
      b.group('2023 · 외주에서 사내로', C.noteGray, C.mute, () => {
        b.card('외주 코드를 넘겨받음', ['any 타입, 큰 컴포넌트, 쌓인 버그']);
        b.arrow('');
        b.card('구조와 타입 정리', ['기능 단위 폴더, 공통 타입 모듈']);
        b.card('PR 리뷰 · rebase 전략 도입');
        b.gap(6);
        b.note('버그 80여 개 수정', { fill: '#fff' });
      }),
    () =>
      b.group('2024 · 모바일 랜딩페이지', C.tealSoft, C.teal, () => {
        b.card('PC 중심 서비스', ['모바일에서 핵심 정보에 닿기 어려움']);
        b.arrow('', C.teal);
        b.card('모바일 정보 구조 재설계', ['핵심 기상 정보를 한 화면에']);
        b.card('타임슬라이더', ['디바운싱 · 캐싱']);
        b.gap(6);
        b.note('모바일 스타일 가이드 정리', { fill: C.noteTeal, rot: 0.6 });
      }),
    () =>
      b.group('2025 · UI/UX 전면 개편', C.coralSoft, C.coral, () => {
        b.card('실무진과 불편 사항 도출');
        b.arrow('', C.coral);
        b.card('핵심 흐름 재설계', ['내비게이션 구조 · 범례 · 검색']);
        b.card('PC · Mobile 공통 UX 기준');
        b.gap(6);
        b.note('시안 확정 뒤 2개월 안에 PC 개편, 이어서 모바일');
      }),
  ]);
};
duo('overview', overview);

duo('redesign', (b) => {
  b.title('2025 · 다시 설계한 세 곳', '와이어프레임 · 화면 배치는 예시입니다');
  b.columns(
    [
      () => b.raw(wfMap),
      () => {
        b.para('기상청 실무진과 불편 사항을 모은 뒤 고른 곳입니다');
        b.card('내비게이션 구조', ['흩어진 메뉴를 왼쪽 한곳에'], {
          badge: 1,
          badgeColor: C.coral,
        });
        b.card('검색', ['열고 닫는 검색 창'], {
          badge: 2,
          badgeColor: C.coral,
        });
        b.card('범례', ['이미지 대신 코드로 그린 범례'], {
          badge: 3,
          badgeColor: C.coral,
        });
        b.note(
          '타임슬라이더는 익숙한 조작이라 그대로 두고 색과 글꼴만 맞췄습니다',
          {
            fill: '#fff',
          },
        );
      },
    ],
    { ratios: [1.5, 1] },
  );
});

duo('unify', (b) => {
  b.title(
    '2025 · PC와 Mobile을 한 기준으로',
    'PC와 Mobile이 다른 주소로 운영되며 UI 구조와 디자인이 서로 달랐습니다',
  );
  b.columns([
    () =>
      b.group('전', C.noteGray, C.mute, () => {
        b.card('PC', ['별도 주소, 별도 UI']);
        b.card('Mobile', ['별도 주소, 별도 UI']);
        b.gap(6);
        b.note('기기에 따라 사용 경험이 달랐습니다', { fill: '#fff' });
      }),
    () =>
      b.group('한 일', C.tealSoft, C.teal, () => {
        b.card('모든 화면을 사용자 흐름대로 나열', [], {
          badge: 1,
          badgeColor: C.teal,
        });
        b.card('두 환경의 UI 구조와 디자인 비교', [], {
          badge: 2,
          badgeColor: C.teal,
        });
        b.card('공통 UX 기준으로 정리', [], { badge: 3, badgeColor: C.teal });
      }),
    () =>
      b.group('뒤', C.coralSoft, C.coral, () => {
        b.card(
          '공통 UX 기준',
          ['UI 컴포넌트 표준화', '색상 · 레이아웃을 CSS 변수로'],
          {
            stroke: C.coral,
          },
        );
        b.gap(6);
        b.note('메뉴마다 달랐던 범례도 메뉴와 짝지어 정리했습니다');
      }),
  ]);
});

duo('modular', (b) => {
  b.title(
    '2025 · 2,000줄 컴포넌트를 기능 단위로',
    '막대 길이가 메뉴 추가, API 연동, UI 수정에 걸리는 시간입니다',
  );
  b.columns(
    [
      () => {
        timeBar(b, '전 · 단일 메서드 2,000줄 이상', '60분', C.sub, 1);
        b.gap(20);
        timeBar(b, '뒤 · 기능 단위 모듈', '5분', C.coral, 1 / 12);
      },
      () =>
        b.group('나눈 방식', C.tealSoft, C.teal, () => {
          b.card(
            'UI 단위로 묶인 컴포넌트',
            ['한 곳을 고치려면 전체를 읽어야 함'],
            {
              strike: false,
            },
          );
          b.arrow('', C.teal);
          b.card('기능 단위 모듈', ['메뉴, API 연동, UI를 따로 고칠 수 있음'], {
            stroke: C.teal,
          });
        }),
    ],
    { ratios: [1.3, 1] },
  );
});

duo('decision', (b) => {
  b.title(
    '2025 · 시안을 고르게 한 과정',
    '말로 설명하는 대신 시안을 나란히 놓고 실무진이 고르게 했습니다',
  );
  b.columns(
    [
      () =>
        b.group('시안 좁히기', C.noteGray, C.mute, () => {
          b.pills(['시안 3개', '2개', '1개'], {
            chain: true,
            square: true,
            color: C.sub,
          });
          b.card(
            '메뉴가 아래로 열리는 안',
            ['하위 메뉴가 많으면 화면 밖으로 넘어감'],
            {
              strike: true,
            },
          );
          b.card('메뉴가 오른쪽으로 열리는 안', ['최종 선택'], {
            stroke: C.teal,
          });
        }),
      () =>
        b.group('실제 진행', C.tealSoft, C.teal, () => {
          b.card('고도화 방안 문서로 문제와 방향 정리', [], {
            badge: 1,
            badgeColor: C.teal,
          });
          b.card('Figma로 메인 화면 시안 작성', [], {
            badge: 2,
            badgeColor: C.teal,
          });
          b.card('실무진 확인과 수정 요청 반영', [], {
            badge: 3,
            badgeColor: C.teal,
          });
          b.card('개발 · GitLab MR', [], { badge: 4, badgeColor: C.teal });
          b.gap(6);
          b.note('시안 확정 뒤 PC 개편까지 2개월이 걸렸습니다', {
            rot: 0.6,
          });
        }),
    ],
    { ratios: [1, 1.2] },
  );
});

duo('mobile-landing', (b) => {
  b.title('2024 · 모바일 랜딩페이지', '와이어프레임 · 화면 배치는 예시입니다');
  b.columns(
    [
      () => b.raw(wfPhone),
      () => {
        b.card(
          '핵심 기상 정보를 한 화면에',
          ['PC 중심 구조라 모바일에서는 핵심 정보에 빨리 닿기 어려웠습니다'],
          {
            badge: 1,
            badgeColor: C.coral,
          },
        );
        b.card(
          '타임슬라이더',
          ['시간대를 옮길 때 끊기지 않도록 요청을 줄였습니다'],
          {
            badge: 2,
            badgeColor: C.coral,
          },
        );
        b.gap(6);
        b.note(
          '이 화면을 기준으로 모바일 UI 구성과 스타일 가이드를 정리했습니다',
        );
      },
    ],
    { ratios: [1, 1.4] },
  );
});

duo('timeslider', (b) => {
  b.title(
    '2024 · 타임슬라이더의 요청 줄이기',
    '시간대를 옮길 때마다 요청이 나가 조작이 끊겼습니다',
  );
  b.columns([
    () =>
      b.group('전', C.noteGray, C.mute, () => {
        b.pills(
          ['슬라이더 이동', '매번 API 요청', ['응답 대기', wait], '화면 갱신'],
          {
            chain: true,
            square: true,
            color: C.sub,
          },
        );
        b.note('잦은 요청으로 조작이 끊겼습니다', { fill: '#fff' });
      }),
    () =>
      b.group('디바운싱', C.tealSoft, C.teal, () => {
        b.pills(
          [
            '슬라이더 이동',
            ['멈춘 뒤 한 번만 요청', { fill: C.teal, color: '#fff' }],
            '화면 갱신',
          ],
          { chain: true, square: true, color: C.sub },
        );
        b.note('움직이는 동안에는 요청을 보내지 않습니다', {
          fill: C.noteTeal,
          rot: 0.6,
        });
      }),
    () =>
      b.group('캐싱', C.coralSoft, C.coral, () => {
        b.pills(
          [
            '이미 본 시간대',
            ['요청 없이 바로 표시', { fill: C.coral, color: '#fff' }],
          ],
          { chain: true, square: true, color: C.sub },
        );
        b.note('받아 둔 응답을 다시 씁니다');
      }),
  ]);
});

duo('refactor', (b) => {
  b.title(
    '2023 · 넘겨받은 코드 정리',
    '외주에서 만든 코드를 사내 개발로 가져왔습니다',
  );
  b.columns([
    () =>
      b.group('넘겨받은 상태', C.noteGray, C.mute, () => {
        b.pills(['any 타입 남용', '큰 컴포넌트', '코드 중복'], {
          square: true,
        });
      }),
    () =>
      b.group('정리한 구조', C.tealSoft, C.teal, () => {
        b.para('기능 단위로 분리하고 기능별 폴더로 정리', {
          fill: C.teal,
          weight: 700,
        });
        b.pills(['지도', '차트', '컨트롤', '입력 UI'], {
          square: true,
          fill: C.noteTeal,
        });
        b.card('공통 타입 모듈', ['타입을 한곳에 모음'], { stroke: C.teal });
      }),
  ]);
});

duo('map', (b) => {
  b.title(
    '2023 · 좌표 500개를 그리는 지도',
    '처음 열 때와 조작할 때 느렸습니다',
  );
  b.columns([
    () =>
      b.group('전', C.noteGray, C.mute, () => {
        b.card('좌표 약 500개', ['지도에 한꺼번에 그림']);
        b.gap(6);
        b.note('초기 로딩과 조작이 느렸습니다', { fill: '#fff' });
      }),
    () =>
      b.group('뒤', C.tealSoft, C.teal, () => {
        b.card('레이어 그룹핑', ['OpenLayers 레이어를 묶어서 관리'], {
          stroke: C.teal,
        });
        b.card('지연 로딩', ['필요한 시점에 불러오기'], { stroke: C.teal });
      }),
  ]);
});

duo('process', (b) => {
  b.title(
    '2023 · 협업 방식과 버그 정리',
    'PR 기반 협업이 없었고 버그가 쌓여 있었습니다',
  );
  b.columns([
    () =>
      b.group('협업 방식', C.tealSoft, C.teal, () => {
        b.card('PR 리뷰 프로세스 도입', ['코드를 합치기 전에 서로 확인']);
        b.card('rebase 브랜치 전략 도입', ['이력을 한 줄로 정리']);
      }),
    () =>
      b.group('버그', C.coralSoft, C.coral, () => {
        b.raw((x, y) => ({
          svg: text(x, y + 92, '80여 개', {
            size: 92,
            weight: 800,
            fill: C.coral,
            ls: '-2',
          }),
          h: 124,
        }));
        b.para('전체를 점검한 뒤 수정했습니다', { fill: C.sub });
      }),
  ]);
});
fs.copyFileSync(
  path.join(out, 'overview.svg'),
  path.join(out, 'thumbnail.svg'),
);

console.log('완료');
