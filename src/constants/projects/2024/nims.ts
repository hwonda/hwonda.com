import type { Project } from '@/types/projects';
import { getProjectPeriod } from '@/utils/dateUtils';

export const nims: Project = {
  id: 'nims',
  title: '기상관측 통합관리',
  subtitle: '연구용 기상관측 장비 통합관리 시스템',
  description: {
    short: '해양 연구장비 및 데이터를 관리하는 통합 시스템입니다.',
    full: `연구용 관측장비와 데이터를 테이블 형식으로 표출하고,
검색, 필터링 및 페이지네이션을 구현했습니다.
관측장비 상세 내용을 표출하는 모달창을 구현하고,
OpenLayers 지도상에 장비의 위치 및 상태를 표시했습니다.
장비의 상태를 시각적으로 구분할 수 있도록 범례 및 색상을 추가하고,
RTK Query를 사용하여 데이터의 효율적인 상태 관리 및 서버와의 통신을 구현했습니다.`,
  },
  images: {
    thumbnail: { url: '/projects/nims/thumbnail.webp' },
    full: [
      { url: '/projects/nims/1.webp' },
      { url: '/projects/nims/2.webp' },
      { url: '/projects/nims/3.webp' },
      { url: '/projects/nims/4.webp' },
    ],
  },
  startTime: '2024.06',
  endTime: '2024.08',
  period: getProjectPeriod('2024.06', '2024.08'),
  role: 'Frontend',
  team: 'Koast',
  techStack: [
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'OpenLayers',
    'RTK-Query',
    'Jira',
    'Git',
  ],
  retro: {
    stackIntro:
      'frontend의 package.json과 제가 작업한 모달 코드의 실제 import를 기준으로 정리했습니다.',
    stack: [
      {
        tech: 'React 18 · TypeScript 5',
        where: '상세 · 등록 · 수정 · 이력 · 검색 모달',
        why: '모달과 버튼을 컴포넌트로 재사용하려고 썼습니다.',
      },
      {
        tech: 'Vite 5',
        where: '개발 서버 · 빌드',
        why: '백엔드 연결 여부를 스크립트로 나눠 실행할 수 있게 했습니다.',
      },
      {
        tech: 'Redux Toolkit',
        where: '모달 열림 · 모달 간 데이터',
        why: '모달 안에서 검색 모달을 열고 고른 값을 이전 모달로 돌려주는 흐름을 전역 상태로 처리하려고 썼습니다.',
      },
      {
        tech: 'RTK Query',
        where: '상세 조회 · 검색 · 등록 · 수정 API',
        why: '요청과 로딩 상태를 훅 하나로 다룰 수 있어서 썼습니다.',
      },
      {
        tech: 'Tailwind CSS 3 · eslint-plugin-tailwindcss',
        where: '모달 · 테이블 · 페이지네이션',
        why: '클래스 순서를 린트로 맞추려고 플러그인을 직접 설치했습니다.',
      },
      {
        tech: 'Emotion',
        where: '버튼 · 셀렉트 박스 스타일',
        why: 'Tailwind 클래스로 다루기 어려운 컴포넌트 스타일에 같이 썼습니다.',
      },
      {
        tech: 'react-i18next',
        where: '언어 전환 · 번역 파일',
        why: '한국어와 영어를 같이 지원하려고 넣었습니다.',
      },
    ],
  },
};
