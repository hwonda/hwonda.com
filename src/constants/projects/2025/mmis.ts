import type { Project } from '@/types/projects';

// 기상청 2023 · 2024 · 2025 사업을 한 프로젝트로 합친 것
export const mmis: Project = {
  id: 'mmis',
  title: '기상청',
  subtitle: '외주 코드 인수부터 대국민 서비스 UI/UX 개편까지',
  description: {
    short:
      '기상청 대국민 서비스를 3년 동안 맡아 외주 코드를 사내로 가져오고, 모바일 랜딩페이지를 만들고, PC/Mobile UI/UX 개편에서 방안 문서와 시안, 화면 개발을 맡았습니다.',
    full: `
      기상청 대국민 서비스의 프론트엔드를 2023년부터 2025년까지 3차에 걸쳐 맡았습니다. 외주로 만들어진 코드를 사내 개발로 가져와 정리하는 일부터 시작해, 모바일 랜딩페이지를 기획·개발했고, 마지막에는 **PC/Mobile UI/UX 개편의 방안 문서를 엮고 메인 화면 시안을 그린 뒤 내비게이션, 범례, 검색, 모바일 화면을 개발**했습니다.

      **2023 · 외주 개발에서 사내 개발로 전환**
      - 2년간 누적된 고객사 요구사항 우선순위 정리 및 해결 계획 수립
      - 컴포넌트 구조 리팩토링 및 타입 시스템 개선 주도
      - PR 리뷰 프로세스 및 rebase 브랜치 전략 도입
      - 80여 개 버그 점검 및 수정 관리
      - OpenLayers 렌더링 최적화 전략 수립

      **2024 · 모바일 랜딩페이지 개발**
      - 모바일 환경 중심 정보 구조 재설계
      - 주요 기상 정보 한 화면 집중 배치 UI 기획
      - 디바운싱/캐싱 전략 적용 타임슬라이더 컴포넌트 설계
      - 모바일 UI 구성 및 스타일 가이드 정립

      **2025 · 대국민 서비스 UI/UX 개선**
      - 프런트 세 명이 나눠 쓴 고도화 방안 문서의 목차를 잡고 엮음, 항목마다 우선순위 부여
      - 메인 화면 시안 세 가지를 Figma로 그리고 실무진 확인을 거쳐 확정
      - 내비게이션 구조, 범례, 검색 재설계 (타임슬라이더는 기존 조작 유지)
      - UI 컴포넌트 표준화 및 PC/Mobile 공통 UX 기준 수립
      - 2,000라인 이상 레거시 코드 모듈화 및 리팩토링 주도

      **성과:**
      - 사용자 만족도 4점 → 8점 (개편 전후 사용자 조사, 참여자 약 300명 · 600명), 평균 체류시간 6분 → 3분 (접속 로그, 전후 한 달)
      - 시안 확정 뒤 2개월 안에 PC 개편 완료, 이어서 모바일 개편
      - 80여 개 버그 수정으로 서비스 안정성 개선, 확장 가능한 프론트엔드 구조로 리팩토링
      - 모바일 핵심 기상 정보 탐색성 개선, 불필요한 API 요청 감소로 인터랙션 성능 향상
      `,
  },
  points: [
    // 2025 · 대국민 서비스 UI/UX 개선
    {
      images: [
        {
          url: '/projects/mmis/redesign.svg',
          mobileUrl: '/projects/mmis/redesign-m.svg',
          caption: '다시 설계한 세 곳과 그대로 둔 곳 (와이어프레임)',
        },
      ],
      situation: `
      2025 · 기존 UI 가독성과 사용 흐름이 낮아 사용자가 원하는 정보를 빠르게 찾기 어려운 구조
      `,
      task: `
      실무진 요구를 반영해 핵심 탐색 흐름을 재설계하고 사용성 지표 개선
      `,
      decision: `
      방안 문서의 항목마다 우선순위를 붙이고, 메뉴와 범례처럼 모든 화면에 걸린 것을 먼저 하기로 했습니다. 타임슬라이더는 실무진이 익숙한 조작이라 그대로 두고 색과 글꼴만 맞췄습니다. 시정분포도의 해상 전환, 독도 전용 페이지, 방송 시간표는 데이터나 다른 화면에 걸린 일이라 이번에 하지 않았습니다.
      `,
      action: `
      흩어져 있던 메뉴를 왼쪽 한곳에 모으고, 이미지였던 범례를 코드로 다시 만들고, 검색 창을 열고 닫을 수 있게 재설계
      `,
      result: `
      사용자 만족도 **4점 → 8점** (개편 전후 사용자 조사, 참여자 약 300명 · 600명), 평균 체류시간 **6분 → 3분** (접속 로그, 전후 한 달)
      `,
    },
    {
      images: [
        {
          url: '/projects/mmis/unify.svg',
          mobileUrl: '/projects/mmis/unify-m.svg',
          caption: 'PC와 Mobile을 한 기준으로 (구조도)',
        },
      ],
      situation: `
      2025 · PC/Mobile이 별도 URL로 운영되며 UI 구조와 디자인 차이로 사용자 경험 일관성 저하
      `,
      task: `
      디바이스가 달라도 동일한 인지 흐름을 제공할 공통 UX 기준 통합
      `,
      action: `
      두 환경의 UI 구조와 디자인 비교 분석 후 공통 UX 기준으로 통합 정리
      `,
      result: `
      디바이스와 무관하게 일관된 사용자 경험 제공 가능한 UI 구조 구축
      `,
    },
    {
      images: [
        {
          url: '/projects/mmis/modular.svg',
          mobileUrl: '/projects/mmis/modular-m.svg',
          caption: '2,000줄 컴포넌트를 기능 단위로 (구조도)',
        },
      ],
      situation: `2025 · 2,000라인 이상 단일 메서드 구조의 컴포넌트로 수정/기능 추가 난이도 높음`,
      task: `
      유지보수성과 확장성을 높일 수 있도록 기능 단위 모듈화 구조 전환
      `,
      action: `
      UI 단위에서 기능 단위로 컴포넌트를 분리해 구조 모듈화
      `,
      result: `
      메뉴 항목 추가 작업이 **한 시간에서 몇 분 수준으로 단축** (잰 값이 아닌 어림)
      `,
    },
    {
      images: [
        {
          url: '/projects/mmis/decision.svg',
          mobileUrl: '/projects/mmis/decision-m.svg',
          caption: '시안을 고르게 한 과정 (구조도)',
        },
      ],
      situation: `
      2025 · 메인 화면의 메뉴 구조를 바꾸는 개편이라 말로 설명해서는 실무진과 방향을 맞추기 어려움
      `,
      task: `
      실무진이 직접 보고 고를 수 있는 시안으로 방향 확정
      `,
      decision: `
      메뉴가 아래로 열리는 안과 오른쪽으로 열리는 안을 같은 화면 크기로 나란히 보여 드렸습니다. 아래로 열리는 안은 하위 메뉴가 많은 항목에서 목록이 화면 밖으로 넘어가서, 오른쪽으로 열리는 안으로 정했습니다.
      `,
      action: `
      Figma로 메인 화면 시안 세 가지를 그려 두 가지로 좁히고, 확정 뒤 실무진이 보낸 수정 요청(PC 8개, 모바일 4개)을 모두 반영
      `,
      result: `
      시안 확정 뒤 2개월 안에 PC 개편 완료, 이어서 모바일 개편 완료
      `,
    },
    // 2024 · 모바일 랜딩페이지 개발
    {
      images: [
        {
          url: '/projects/mmis/mobile-landing.svg',
          mobileUrl: '/projects/mmis/mobile-landing-m.svg',
          caption: '모바일 랜딩페이지 (와이어프레임)',
        },
      ],
      situation: `
      2024 · 기존 서비스가 PC 중심 구조라 모바일에서 주요 기상 정보에 빠르게 접근하기 어려운 문제 존재
      `,
      task: `
      모바일 환경에서 핵심 기상 정보를 한 화면 중심으로 탐색 가능한 정보 구조 재설계 필요
      `,
      action: `
      모바일 사용 환경 기준으로 랜딩 정보 구조와 UI를 재설계하고 핵심 기상 정보를 한 화면에 집중 배치
      `,
      result: `
      모바일 사용자가 핵심 기상 정보를 빠르게 탐색 가능한 UI 구조 구축
      `,
    },
    {
      images: [
        {
          url: '/projects/mmis/timeslider.svg',
          mobileUrl: '/projects/mmis/timeslider-m.svg',
          caption: '타임슬라이더의 요청 줄이기 (구조도)',
        },
      ],
      situation: `
      2024 · 시간대별 기상 데이터 조회 시 잦은 API 요청으로 인터랙션 끊김 발생
      `,
      task: `
      조회 정확도는 유지하면서 불필요 호출을 줄일 수 있는 타임슬라이더 처리 전략 필요
      `,
      action: `
      디바운싱과 캐싱 전략 적용한 타임슬라이더 컴포넌트 자체 개발
      `,
      result: `
      불필요한 API 요청 감소, 부드러운 사용자 인터랙션 제공
      `,
    },
    {
      situation: `
      2024 · 모바일 UI 기준이 명확하지 않아 페이지 간 시각/구조 일관성 부족
      `,
      task: `
      랜딩 기준 공통 스타일과 구성 원칙을 수립해 모바일 경험 일관성 확보 필요
      `,
      action: `
      모바일 랜딩 페이지를 기준으로 UI 구성과 스타일 가이드 정리
      `,
      result: `
      모바일 환경에서 일관된 사용자 경험 제공 가능한 UI 구조 구축
      `,
    },
    // 2023 · 외주 개발에서 사내 개발로 전환
    {
      images: [
        {
          url: '/projects/mmis/refactor.svg',
          mobileUrl: '/projects/mmis/refactor-m.svg',
          caption: '넘겨받은 코드 정리 (구조도)',
        },
      ],
      situation: `
      2023 · 외주 개발 과정에서 \`any\` 타입 남용과 대형 컴포넌트 구조로 코드 중복 및 유지보수 난이도 증가
      `,
      task: `
      타입 안정성과 재사용성을 높일 수 있도록 기능 단위 구조 재정비 필요
      `,
      action: `
      지도/차트/컨트롤/입력 UI를 기능 단위로 분리하고 기능별 폴더 구조 재정리, 공통 타입 모듈 별도 구성
      `,
      result: `
      컴포넌트 재사용성과 코드 가독성 개선, 확장 가능한 프론트엔드 구조로 리팩토링
      `,
    },
    {
      images: [
        {
          url: '/projects/mmis/map.svg',
          mobileUrl: '/projects/mmis/map-m.svg',
          caption: '좌표 500개를 그리는 지도 (구조도)',
        },
      ],
      situation: `
      2023 · 약 500개 좌표 데이터 지도 렌더링 시 초기 로딩과 인터랙션 성능 저하 발생
      `,
      task: `
      대량 좌표 처리 시에도 응답성을 유지할 렌더링 최적화 전략 필요
      `,
      action: `
      OpenLayers 레이어 그룹핑과 지연 로딩 적용
      `,
      result: `
      지도 초기 로딩 속도와 사용자 인터랙션 성능 개선
      `,
    },
    {
      images: [
        {
          url: '/projects/mmis/process.svg',
          mobileUrl: '/projects/mmis/process-m.svg',
          caption: '협업 방식과 버그 정리 (구조도)',
        },
      ],
      situation: `
      2023 · PR 기반 협업 부재와 누적 버그로 코드 관리 품질과 서비스 안정성 저하
      `,
      task: `
      협업 프로세스 표준화와 대규모 버그 정리를 병행해 운영 안정성 회복 필요
      `,
      action: `
      PR 리뷰 프로세스와 rebase 브랜치 전략 도입, 전체 버그 점검 및 수정 수행
      `,
      result: `
      80여 개 버그 수정으로 서비스 안정성 개선, 협업 효율 향상
      `,
    },
  ],
  images: {
    thumbnail: { url: '/projects/mmis/thumbnail.svg' },
    full: [
      {
        url: '/projects/mmis/overview.svg',
        mobileUrl: '/projects/mmis/overview-m.svg',
        caption: '3년 동안 맡은 일 (구조도)',
      },
      {
        url: '/projects/mmis/redesign.svg',
        mobileUrl: '/projects/mmis/redesign-m.svg',
        caption: '2025 다시 설계한 세 곳과 그대로 둔 곳 (와이어프레임)',
      },
      {
        url: '/projects/mmis/mobile-landing.svg',
        mobileUrl: '/projects/mmis/mobile-landing-m.svg',
        caption: '2024 모바일 랜딩페이지 (와이어프레임)',
      },
    ],
  },
  urls: {
    demo: 'https://marine.kma.go.kr/mmis/',
    etc: [{ title: '모바일', url: 'https://marine.kma.go.kr/mmis/m' }],
  },
  startTime: '2023.04',
  endTime: '2025.10',
  // 연속된 기간이 아니라 해마다 따로 진행한 사업이라 기간을 직접 적는다
  period: '3차 · 2023–2025',
  role: 'PM · UI/UX · Frontend Lead',
  team: 'Koast',
  techStack: [
    'Vue.js',
    'Vuex',
    'TypeScript',
    'SCSS',
    'Axios',
    'OpenLayers',
    'React-Native',
    'Docker',
    'Jira',
    'Figma',
    'Git',
  ],
  review: [
    {
      title: '무엇을 얼마나 올릴지 정하지 않았습니다',
      body: '방안 문서에 개선 방향은 자세히 적었지만 지표는 정하지 않았습니다. 그래서 끝난 뒤에 결과 숫자를 찾아야 했습니다. 체류시간이 줄어든 것도 빨리 찾고 나간 것인지 못 찾고 나간 것인지 가릴 수 없습니다. 다시 한다면 착수할 때 원하는 정보까지의 클릭 수를 지표로 정하겠습니다.',
    },
    {
      title: '범례를 네 가지로 만들었다가 두 가지로 줄였습니다',
      body: '범례 유형을 실무진과 먼저 맞췄다면 만들지 않아도 됐을 일입니다. 화면을 만들기 전에 유형부터 확인받겠습니다.',
    },
  ],
  retro: {
    stackIntro:
      '포털(marine-front)과 스마트(ocean-front) 두 Vue 앱의 package.json과 제가 작업한 코드의 실제 import를 기준으로 정리했습니다.',
    stack: [
      {
        tech: 'Vue 3 · TypeScript',
        where: '포털 PC·모바일 · 스마트 화면 전체',
        why: '외주 코드의 any 남용으로 생긴 타입 오류를 줄이고 공통 타입을 모으려고 새 컴포넌트를 모두 TypeScript로 썼습니다. Vue 3는 외주 때 정해진 스택입니다.',
      },
      {
        tech: 'Vuex 4',
        where: '메뉴 · 레이어 선택 · 항로 · 북마크 · 랜딩 상태',
        why: '지도, 메뉴, 팝업처럼 떨어진 컴포넌트가 같은 선택 상태를 써야 해서 기존 스토어 구조에 맞췄습니다.',
      },
      {
        tech: 'OpenLayers 6 · proj4',
        where: '포털 지도 · 격자선 · 스마트 예측 지도',
        why: '기상 격자 이미지, 해구·예보구역 GeoJSON, 위경도 격자선을 좌표계 변환과 함께 한 지도에 겹쳐야 했습니다.',
      },
      {
        tech: 'Highcharts · highcharts-vue',
        where: '어황 · 대교 · 랜딩 · 앙상블 차트',
        why: '시계열 관측값과 여러 모델의 예측값을 한 차트에서 비교해야 해서 기존 차트 모듈에 맞췄습니다.',
      },
      {
        tech: 'Axios',
        where: 'API 서비스 모듈',
        why: '두 앱의 API 계층이 이미 Axios 인스턴스 기반이었습니다.',
      },
      {
        tech: 'CSS 변수 · SCSS',
        where: '개편 스타일 · 컴포넌트 스타일',
        why: 'PC와 모바일의 색상, 레이아웃 기준을 CSS 변수(--uiux)로 묶어 한곳에서 관리하려고 했습니다.',
      },
      {
        tech: 'Swiper',
        where: '모바일 메뉴 · 이슈 카드',
        why: '모바일에서 메뉴와 카드를 손가락으로 넘기는 UI가 필요했습니다.',
      },
      {
        tech: 'vue-datepicker',
        where: '스마트 날짜 · 기간 선택 모듈',
        why: '분석 화면마다 조회 기간 입력이 필요해서 공통 모듈로 묶었습니다.',
      },
      {
        tech: 'xlsx · html2canvas · gif.js',
        where: '엑셀 다운로드 · 경로도 GIF',
        why: '분석 결과를 보고용 파일로 내보내야 했습니다. gifencoder에서 의존성 오류가 나서 gif.js로 바꿨습니다.',
      },
    ],
  },
};
