import type { Project } from '@/types/projects';

export const koastUi: Project = {
  id: 'koast-ui',
  title: '@koast/ui',
  subtitle: 'React + TailwindCSS UI 라이브러리',
  description: {
    short:
      '사내 프런트엔드 기술을 React + Tailwind CSS로 정하자고 제안하고, 그 위에서 쓰는 공용 컴포넌트 29종을 혼자 만들어 npm에 배포했습니다.',
    full: `
      JSP, 타임리프, Vue가 섞여 있던 사내 프런트엔드의 **기술 표준화를 CTO에게 제안**하고, 신규 프로젝트의 표준이 된 React + Tailwind CSS 위에서 쓰는 **공용 컴포넌트 라이브러리를 만들어 npm에 공개 배포**했습니다.

      **한 일:**
      - 기술 스택 표준화 제안, 사내 React 스터디 운영 (6명 참여)
      - 컴포넌트 29종 개발. 타임라인, 지도 범례 같은 해양 서비스용 컴포넌트 포함
      - 설치만 하면 쓰도록 구성: Tailwind 설정과 CSS import 불필요, 런타임 의존성 없음
      - 색상 토큰 체계: CSV 하나를 원본으로 CSS 변수와 타입을 생성, 다크 모드와 프로젝트별 브랜드 색 주입 지원
      - Storybook 문서, GitHub Actions로 Storybook과 npm 배포 자동화
      - Claude Code 스킬을 패키지에 동봉

      **성과:**
      - 2025년 신규 프로젝트 4개 중 3개에 React, Tailwind CSS 적용
      - 2025년 4월 첫 배포 뒤 28개 버전 배포, 2026년 9월 1.1.0
      - Time Slider 구현 시간 약 8시간 → 10분 이내
      `,
  },
  images: {
    thumbnail: {
      url: '/projects/koast-ui/thumbnail.webp',
    },
    full: [
      {
        url: '/projects/koast-ui/components.webp',
        caption: '라이트 · 다크 테마의 컴포넌트',
      },
      { url: '/projects/koast-ui/1.webp', caption: '프로젝트 개요' },
      { url: '/projects/koast-ui/2.webp', caption: 'NPM 배포' },
      {
        url: '/projects/koast-ui/3.webp',
        caption: 'Github Actions 배포 자동화',
      },
      { url: '/projects/koast-ui/4.webp', caption: 'Storybook Docs' },
      { url: '/projects/koast-ui/5.webp', caption: 'Storybook Docs' },
    ],
  },
  urls: {
    github: 'https://github.com/koast-crew/koast-ui',
    demo: 'https://www.npmjs.com/package/@koast/ui',
    etc: [
      {
        title: 'Storybook Docs',
        url: 'https://koast-crew.github.io/koast-ui/',
      },
    ],
  },
  points: [
    {
      situation: `JSP, 타임리프, Vue 등 프레임워크 혼재로 팀 간 협업 기준과 개발 방식 불일치 발생`,
      task: `신규 프로젝트의 기술 스택을 단일 기준으로 정해 협업 효율과 코드 일관성 확보 필요`,
      decision: `
      Vue는 프로젝트 두 개를 해 봤는데, 쓸 만한 라이브러리가 없어 여러 개를 감싸서 쓰는 데 시간이 많이 들었습니다. React는 차트, 달력처럼 필요한 것이 바로 있었습니다. AI로 화면을 만드는 비중이 커질수록 학습된 자료가 많은 쪽이 유리하다고 보고 React를 골랐습니다. 처음에는 잘 돌아가는 것을 왜 바꾸느냐는 반응이어서, 기존 프로젝트는 두고 신규 프로젝트에만 적용하는 것으로 범위를 줄여 계속 설득했습니다.
      `,
      action: `CTO와 여러 협의를 거쳐 신규 프로젝트 표준 스택을 React + Tailwind CSS로 확정`,
      result: `2025년 신규 프로젝트 4개 중 3개에 React + Tailwind CSS 적용`,
    },
    {
      situation: `사내 인력 다수가 백엔드 중심이라 React 경험 부족으로 초기 개발 러닝커브 높음`,
      task: `백엔드 개발자도 실무 투입 가능한 수준으로 React 기본 역량을 빠르게 끌어올릴 교육 체계 필요`,
      action: `React 공식문서 기반 사내 스터디 운영, 6명 참여 구조로 핵심 개념/실습 중심 학습 진행`,
      result: `참여자 6명 중 4명이 그해 React 프로젝트에서 화면 담당`,
    },
    {
      situation: `백엔드 개발자의 React UI 구현 속도가 느려 화면 개발 병목 발생`,
      task: `반복 UI 구현 비용을 줄이고 공통 컴포넌트 재사용 기반 생산성 확보 필요`,
      action: `사내 공용 라이브러리 \`@koast/ui\` 개발로 백엔드 개발자도 즉시 조합 가능한 UI 컴포넌트 제공`,
      result: `컴포넌트 29종을 npm에 배포, 사내 프로젝트에서 설치해 사용`,
    },
    {
      situation: `Time Slider 등 해양 시각화 UI를 프로젝트마다 재구현해야 해 반복 개발 비효율 누적`,
      task: `도메인 특화 UI를 재사용 가능한 단일 컴포넌트로 표준화해 구현 시간 단축 필요`,
      action: `해양 기상 서비스 공통 요구를 반영한 Time Slider 컴포넌트를 라이브러리 형태로 설계`,
      result: `기존 약 8시간 소요되던 UI 구현 시간을 10분 이내로 단축`,
    },
    {
      images: [
        {
          url: '/projects/koast-ui/components.webp',
          caption: '라이트 · 다크 테마의 컴포넌트',
        },
      ],
      situation: `Tailwind로 만든 컴포넌트를 패키지로 배포하니, 쓰는 쪽 앱의 Tailwind 클래스와 기본 스타일이 서로 덮어쓰는 문제 발생`,
      task: `앱의 스타일을 건드리지 않으면서 설치만 하면 바로 쓰이는 패키지 구성 필요`,
      decision: `
      처음에는 설치 스크립트가 앱의 Tailwind 설정에 패키지 경로를 추가해, 앱의 Tailwind가 패키지의 클래스까지 만들게 했습니다. 좋은 방법이 아니라는 것은 알았지만 그때는 다른 수가 없었습니다. 앱의 설정과 버전에 따라 스타일이 달라졌고, 2026년 9월에 앱의 설정을 건드리지 않는 방식으로 바꿨습니다. 모든 클래스에 \`koast-\` 접두사를 붙이고 Tailwind 기본 초기화를 껐습니다. 그 대가로 컴포넌트를 몇 개 쓰든 CSS 51KB(gzip 6.9KB)가 통째로 들어갑니다.
      `,
      action: `전역 \`koast-\` 접두사, preflight 끄기, 명시도 0의 최소 리셋, 번들 진입점에서 CSS 자동 주입`,
      result: `Tailwind 설정과 CSS import 없이 \`npm install\`만으로 사용, 런타임 의존성 없음`,
    },
    {
      situation: `className으로 색을 덮어쓸 수 있으면 프로젝트마다 색이 달라져 디자인 시스템이 유지되지 않음`,
      task: `색의 일관성을 문서가 아니라 코드에서 지키게 할 방법 필요`,
      decision: `
      색을 넣는 통로를 세 가지로 줄였습니다. 정해진 값만 받는 prop, 프로젝트별 브랜드 색 주입, 다크 모드입니다. 자유롭게 색을 바꾸지 못하는 불편보다 프로젝트 간 일관성을 골랐습니다. 프로젝트 고유색을 쓰고 싶다는 요청이 와서 브랜드 색 주입은 열었고, 버튼 하나의 색을 바꾸는 요청은 받지 않았습니다.
      `,
      action: `색상 토큰의 원본을 CSV 하나로 두고 CSS 변수, Tailwind 테마, 타입을 스크립트로 생성. 임의의 색 값은 타입 에러로 차단`,
      result: `피그마에서 색이 바뀌면 CSV만 고치면 되는 구조, 다크 모드와 브랜드 색 교체 지원`,
    },
    {
      situation: `디자이너가 합류해 디자인 시스템을 만들면서 컴포넌트의 이름과 색이 시안과 어긋나기 시작`,
      task: `라이브러리를 디자이너의 디자인 시스템과 같은 이름, 같은 색으로 맞추기`,
      decision: `
      디자이너와 의논해 디자인 시스템에 맞추기로 했습니다. 이름을 조금씩 바꾸면 쓰는 쪽이 여러 번 고쳐야 해서 1.1.0에서 한 번에 바꿨습니다. 호환이 깨지는 변경이 13건이었습니다.
      `,
      action: `prop 이름과 값을 디자인 시스템의 용어로 통일하고, 바뀐 이름을 변경 기록에 모두 기재`,
      result: `Figma의 29종과 코드의 29종이 같은 이름과 같은 색상 토큰 사용`,
    },
    {
      situation: `AI 도구로 화면을 만들 때 라이브러리에 없는 prop을 지어내 잘못된 코드가 나옴`,
      task: `AI가 컴포넌트의 실제 사용법을 참고하게 할 방법 필요`,
      decision: `
      Storybook은 사람이 읽는 문서라 AI가 참고하기 어렵습니다. 컴포넌트의 props와 예제, 색 규칙을 Claude Code 스킬로 묶어 패키지에 함께 넣기로 했습니다.
      `,
      action: `타입 파일에서 컴포넌트별 레퍼런스를 자동 생성, \`npx @koast/ui init-skills\` 명령으로 프로젝트에 스킬 연결`,
      result: `라이브러리를 올리면 스킬 내용도 함께 갱신, props 문서를 손으로 관리하지 않음`,
    },
    {
      situation: `텍스트 문서만으로는 컴포넌트 실제 동작 확인이 어려워 사용 오류와 학습 비용 증가`,
      task: `컴포넌트 사용법과 동작 결과를 동시에 검증할 수 있는 문서/실험 환경 필요`,
      action: `Storybook 도입으로 실시간 플레이그라운드와 컴포넌트 문서를 통합 제공`,
      result: `개발자가 컴포넌트를 직접 테스트하며 적용 가능한 문서 환경 구축`,
    },
    {
      situation: `빌드/테스트/배포가 수동으로 운영되어 개발 사이클 지연과 환경별 휴먼 에러 위험 존재`,
      task: `릴리즈 프로세스를 자동화해 배포 속도와 버전 신뢰도를 동시에 확보할 CI/CD 체계 필요`,
      action: `GitHub Actions 기반 \`Build → Release → Storybook Deploy → NPM Publish\` 파이프라인 자동화 구축`,
      result: `배포 자동화와 버전 표준화로 팀 생산성 향상, 오류 없는 안정적 배포 환경 확보`,
    },
  ],
  startTime: '2025.03',
  endTime: '2026.09',
  // 2025년에 만들고 2026년 9월에 토큰 체계와 1.1.0을 낸 것이라 기간을 직접 적는다
  period: '2025.03 – 2026.09',
  role: 'PM · Frontend',
  team: 'KOAST',
  techStack: [
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'Vite',
    'Storybook',
    'Git',
    'Github Actions',
    'npm',
  ],
  review: [
    {
      title:
        '컴포넌트로 배포하니 서드파티 라이브러리의 문제를 그대로 겪었습니다',
      body: '사내에서만 쓰는 컴포넌트인데도 패키지로 배포하는 순간 외부 라이브러리와 같은 문제가 생겼습니다. 쓰는 쪽 앱의 Tailwind 클래스와 충돌했고, 프로젝트마다 다른 브랜드 색을 넣는 일도 까다로웠습니다. 접두사와 토큰으로 풀었지만 품이 많이 들었습니다.',
    },
    {
      title: '패키지를 스킬로 바꿨습니다',
      body: '패키지 개발은 2026년 9월의 1.1.0으로 마감했습니다. 지금은 패키지를 설치하지 않고 프로젝트마다 Claude 스킬을 넣습니다. 스킬에 컴포넌트별 시맨틱 색상 매핑과 요소별 기본 UI를 정의해 두어, 프로젝트 안에서 같은 수준의 UI가 만들어집니다. 충돌할 외부 스타일이 없고 색도 프로젝트 안에서 바로 정할 수 있습니다.',
    },
  ],
  retro: {
    stackIntro:
      'package.json, 빌드와 Storybook 설정, 배포 워크플로, src의 실제 import를 기준으로 정리했습니다. 설치만 돼 있고 쓰지 않는 패키지는 뺐습니다.',
    stack: [
      {
        tech: 'React · TypeScript',
        where: '컴포넌트 29종',
        why: '사내 공용 컴포넌트 라이브러리라 소비자 앱의 React 버전을 따르도록 peerDependency로 뒀습니다.',
      },
      {
        tech: 'Vite (라이브러리 모드) · vite-plugin-dts',
        where: 'ES · UMD 번들 · 타입 파일',
        why: '소비자가 스타일을 따로 import하지 않아도 되게 번들 앞에 CSS import를 넣었습니다.',
      },
      {
        tech: 'Tailwind CSS 3 · tailwind-merge',
        where: '컴포넌트 스타일 · className 병합',
        why: 'koast- 접두사와 preflight 끄기로 소비자 앱의 Tailwind와 클래스가 충돌하지 않게 했습니다.',
      },
      {
        tech: '토큰 생성 스크립트 (CSV)',
        where: '색상 CSS 변수 · Tailwind theme',
        why: '피그마에서 토큰이 바뀌면 CSV만 고치면 되도록 CSV를 단일 원본으로 뒀습니다.',
      },
      {
        tech: 'lucide-react',
        where: '컴포넌트 아이콘',
        why: '아이콘을 번들에 넣지 않고 소비자 앱의 것을 쓰도록 optional peer로 뒀습니다.',
      },
      {
        tech: 'Storybook 8',
        where: '컴포넌트 문서 · GitHub Pages',
        why: '실제 동작을 보면서 사용법을 확인하는 문서 겸 플레이그라운드로 썼습니다.',
      },
      {
        tech: 'GitHub Actions · npm',
        where: '빌드 · 버전 태그 · 릴리스 노트 · 배포',
        why: '머지 한 번으로 버전 태그, 릴리스 노트, npm 배포까지 이어지게 했습니다.',
      },
    ],
  },
};
