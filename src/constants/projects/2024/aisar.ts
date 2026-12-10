import type { Project } from '@/types/projects';
import { getProjectPeriod } from '@/utils/dateUtils';

export const aisar: Project = {
  id: 'aisar',
  title: '수색구조 시스템',
  subtitle: '해양 수색구조 의사결정 지원 시스템',
  description: {
    short:
      '해양경찰청 수색구조 시스템 UI/UX 개선 프로젝트를 주도하여 긴급 상황 대응 효율을 향상시켰습니다.',
    full: `
      해양경찰청 수색구조 시스템의 지도 시각화 개선을 위해 **UI/UX 재설계 프로젝트**를 진행했습니다.

      **주요 활동:**
      - 데이터 우선순위 기반 색상 체계 재정의 (20개 → 7개 핵심 Color Set)
      - 공공기관 상황실 환경 고려한 UI 재설계
      - 3,000라인 이상 레거시 코드 기능 단위 모듈화 주도
      - 이벤트 기반 인터랙션 구조 재설계

      **성과:**
      - 긴급 상황 정보 파악 속도 개선
      - 해경 상황실 정보 가독성 및 지도 사용성 개선 피드백 확보
      - UI 수정/기능 개선 작업 시간 4시간 → 30분 단축 (87% 개선)
      `,
  },
  images: {
    thumbnail: { url: '/projects/aisar/thumbnail.webp' },
    full: [
      { url: '/projects/aisar/1.webp' },
      { url: '/projects/aisar/2.webp' },
      { url: '/projects/aisar/3.webp' },
      { url: '/projects/aisar/4.webp' },
      { url: '/projects/aisar/5.webp' },
      { url: '/projects/aisar/6.webp' },
      { url: '/projects/aisar/7.webp' },
      { url: '/projects/aisar/8.webp' },
      { url: '/projects/aisar/9.webp' },
      { url: '/projects/aisar/10.webp' },
      { url: '/projects/aisar/11.webp' },
      { url: '/projects/aisar/12.webp' },
      { url: '/projects/aisar/13.webp' },
      { url: '/projects/aisar/14.webp' },
      { url: '/projects/aisar/15.webp' },
      { url: '/projects/aisar/16.webp' },
      { url: '/projects/aisar/17.webp' },
    ],
  },
  urls: {
    github: 'https://github.com/username/aisar',
    demo: 'https://aisar-demo.com',
  },
  points: [
    {
      situation: `
      사고 위치, 구조 장비, 이동 경로가 지도에 동시 표출되어 데이터 구분과 긴급도 파악이 어려운 UI 구조
      `,
      task: `
      긴급 상황에서 정보 우선순위를 즉시 식별할 수 있는 시각화 규칙 재정의 필요
      `,
      action: `
      데이터 우선순위 기준으로 20여 개 색상을 7개 핵심 Color Set으로 재정의하고 지도 시각화 기준 정리
      `,
      result: `
      사고·구조 정보 시각 계층 명확화로 긴급 상황 정보 파악 속도 개선
      `,
    },
    {
      situation: `
      지도 UI 복잡도와 다크 패턴 요소로 핵심 정보 인지 속도 저하
      `,
      task: `
      공공기관 상황실 업무 맥락에 맞는 안정적 정보 구조와 시각 톤 재설계 필요
      `,
      action: `
      공공기관 상황실 환경을 고려해 차분한 색상 체계와 명확한 정보 구조로 UI 재설계
      `,
      result: `
      해경 상황실 기준 정보 가독성과 지도 사용성 개선 피드백 확보
      `,
    },
    {
      situation: `
      단일 JavaScript 파일 3,000라인 이상 구조로 UI 수정 및 기능 개선 난이도 높음
      `,
      task: `
      유지보수 가능한 구조로 전환하기 위해 UI/인터랙션/데이터 로직 분리 필요
      `,
      action: `
      UI 제어, 지도 인터랙션, 데이터 처리 로직을 기능 단위 모듈로 분리
      `,
      result: `
      UI 수정 및 기능 개선 작업 시간 **4시간 → 30분 수준 단축**
      `,
    },
    {
      situation: `
      다중 UI 이벤트 간 상호 영향으로 예측하기 어려운 인터랙션 오류 발생
      `,
      task: `
      기능 간 간섭을 줄이고 동작 일관성을 확보할 이벤트 구조 재설계 필요
      `,
      action: `
      각 기능이 독립 동작하도록 이벤트 기반 인터랙션 흐름 재설계
      `,
      result: `
      UI 동작 안정성과 사용자 인터랙션 일관성 확보
      `,
    },
  ],
  startTime: '2024.03',
  endTime: '2024.05',
  period: getProjectPeriod('2024.03', '2024.05'),
  role: 'UI/UX · Frontend',
  team: 'Koast',
  techStack: ['HTML', 'JavaScript', 'CSS', 'Figma', 'Git'],
  retro: {
    stackIntro:
      'user 모듈의 Thymeleaf 템플릿이 불러오는 라이브러리와 제가 고친 파일을 기준으로 정리했습니다. 서버 쪽 라이브러리는 뺐습니다.',
    stack: [
      {
        tech: 'HTML · CSS (Thymeleaf 템플릿)',
        where: '메뉴 · 지도 버튼 · 범례 · 타임바 · 팝업',
        why: '서버가 Thymeleaf로 화면을 그리는 구조라 화면 작업이 곧 템플릿과 CSS 수정이었습니다.',
      },
      {
        tech: '정적 HTML 퍼블리싱',
        where: '화면 시안',
        why: '템플릿에 붙이기 전에 화면 단위로 마크업과 스타일을 먼저 확정하려고 했습니다.',
      },
      {
        tech: 'JavaScript (ES Modules)',
        where: '범례 · 데이텀 시각 동기화 · 사고 검색',
        why: '빌드 도구 없이 script type="module"로 바로 불러오는 구조였습니다.',
      },
      {
        tech: 'OpenLayers 7 · proj4',
        where: '지도 · 레이어 · 표류부이 아이콘',
        why: '사고 위치, 표류 예측, 해류·바람 레이어를 한 지도에 겹쳐야 했습니다.',
      },
      {
        tech: 'jQuery · jQuery UI',
        where: 'DOM · 팝업 · 슬라이더',
        why: '기존 코드 전체가 jQuery 기반이라 그대로 따랐습니다.',
      },
      {
        tech: 'Handlebars',
        where: '범례 HTML 조각',
        why: '데이터에 따라 범례 항목을 바꿔 그리려고 썼습니다.',
      },
    ],
  },
};
