import type { Project } from '@/types/projects';
import { getProjectPeriod } from '@/utils/dateUtils';

export const digitalTwin: Project = {
  id: 'digital-twin',
  title: '해양예측정보 제공 서비스',
  subtitle: '어획량 예측 웹 & 갯벌 내비게이션 앱',
  description: {
    short:
      '해양 예측 정보 서비스와 갯벌 내비게이션 앱을 기획하고 3D 시각화 중심 웹 서비스를 개발했습니다.',
    full: `
      해양 환경 데이터를 활용한 **어획량 예측 웹 서비스와 갯벌 내비게이션 앱 기획 및 개발을 주도**했습니다.

      **주요 활동:**
      - Cesium 기반 3D 지도 시각화 설계 및 구현
      - 수온, 클로로필, 어획량 데이터 통합 표출 구조 기획
      - Split View(2분할 지도) 비교 기능 설계
      - 갯벌 내비게이션 앱 기획 및 Figma 기반 UI/UX 설계
      - Flutter Web View 프로토타입 제작

      **성과:**
      - 3D 기반 해양 데이터 공간 분포 직관적 시각화 구현
      - 데이터 간 상관관계 분석 가능한 동시 비교 인터페이스 구축
      - 갯벌 안전 내비게이션 서비스 컨셉 및 UX 구조 설계
      `,
  },
  points: [
    {
      situation: `
      수온, 클로로필, 어획량 등 다차원 해양 데이터를 2D 표 형태로는 직관적으로 파악하기 어려운 문제 존재
      `,
      task: `
      공간 분포와 강도 차이를 한 번에 해석 가능한 3D 시각화 방식 설계 필요
      `,
      action: `
      Cesium 기반 3D 격자 + Color Gradient 시각화 적용, 어획량 정보는 아이콘 오버레이로 지도 표출
      `,
      result: `
      해양 데이터 공간 분포를 직관적으로 파악 가능한 3D 시각화 환경 구축
      `,
    },
    {
      situation: `
      수온, 클로로필, 어획량 비교 시 화면 전환 반복으로 상관관계 분석 흐름 단절 발생
      `,
      task: `
      데이터 간 비교를 단일 화면에서 수행할 수 있는 동시 비교 인터페이스 필요
      `,
      action: `
      Cesium 기반 Split View(2분할 지도) 기능 구현으로 서로 다른 데이터 동시 비교 구조 설계
      `,
      result: `
      해양 데이터 간 상관관계를 한 화면에서 직관적으로 분석 가능한 환경 구축
      `,
    },
    {
      situation: `
      기간별 어획량 확인에 다단계 필터/조회 과정이 필요해 핵심 정보 접근 속도 저하
      `,
      task: `
      의사결정에 필요한 핵심 어획 정보를 최소 조작으로 확인 가능한 탐색 UI 필요
      `,
      action: `
      지도에서 기간별 최대 어획량 Top10을 즉시 확인 가능한 시각화 UI 구현
      `,
      result: `
      사용자가 핵심 어획 정보를 빠르게 확인 가능한 데이터 탐색 경험 제공
      `,
    },
    {
      situation: `
      갯벌 환경에서 길 잃음/고립 사고 위험이 높지만 이를 지원하는 모바일 안전 서비스 부족
      `,
      task: `
      위험 구간을 회피하며 빠른 이동 경로를 제시할 갯벌 안전 내비게이션 서비스 기획 필요
      `,
      action: `
      갯골 회피 최단 경로 안내 개념으로 갯벌 내비게이션 앱 기획, Figma 기반 UI/UX 및 인터랙티브 프로토타입 제작
      `,
      result: `
      모바일 확장 가능한 갯벌 안전 내비게이션 서비스 컨셉과 UX 구조 설계
      `,
    },
  ],
  images: {
    thumbnail: { url: '/projects/digital-twin/thumbnail.webp' },
    full: [
      { url: '/projects/digital-twin/0.webp' },
      { url: '/projects/digital-twin/1.webp' },
      { url: '/projects/digital-twin/2.webp' },
      { url: '/projects/digital-twin/3.webp' },
      { url: '/projects/digital-twin/4.webp' },
      { url: '/projects/digital-twin/5.webp' },
      { url: '/projects/digital-twin/6.webp' },
      { url: '/projects/digital-twin/7.webp' },
      { url: '/projects/digital-twin/8.webp' },
      { url: '/projects/digital-twin/9.webp' },
      { url: '/projects/digital-twin/10.webp' },
      { url: '/projects/digital-twin/11.webp' },
      { url: '/projects/digital-twin/12.webp' },
      { url: '/projects/digital-twin/13.webp' },
    ],
  },
  startTime: '2024.12',
  endTime: '2025.03',
  period: getProjectPeriod('2024.12', '2025.03'),
  role: 'Frontend',
  team: 'Koast',
  techStack: [
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'Flutter',
    'Cesium',
    'Figma',
    'Jira',
    'Git',
  ],
  retro: {
    timelineIntro:
      '저장소 기록을 보면 제가 프론트엔드(odt-front)에 커밋한 기간은 2025년 4월 17일부터 25일까지 9일입니다. 커밋은 브랜치 커밋과 PR 병합 커밋을 합쳐 45개이고, 프론트엔드 전체 커밋이 60개이기 때문에 4분의 3이 이 기간에 들어갔습니다. 아래 그래프는 제가 하루에 커밋을 몇 개 했는지 보여줍니다.',
    commitDays: [
      ['2025-04-17', 7],
      ['2025-04-18', 5],
      ['2025-04-21', 2],
      ['2025-04-22', 1],
      ['2025-04-23', 11],
      ['2025-04-25', 19],
    ],
    phases: [
      {
        title: '린트와 색상부터 정리하기',
        start: '2025-04-17',
        body: '첫 커밋은 ESLint 에러와 경고를 없애는 작업이었습니다. 파일 6개의 들여쓰기와 따옴표를 규칙에 맞췄기 때문에 1,887줄이 추가되고 1,879줄이 삭제됐습니다. 같은 날 Tailwind 설정에서 blue와 orange 색상을 제거했고, 화면에서 header와 navi를 뺐습니다.',
      },
      {
        title: '비교 기능을 별도 화면으로 떼어내기',
        start: '2025-04-18',
        end: '2025-04-21',
        body: '툴바 버튼으로 켜던 비교 기능을 메뉴에서 들어가는 /compare 화면으로 옮겼습니다. 그리고 지도 컴포넌트(CesiumMap) 안에 있던 분할 지도 코드를 CompareMap 컴포넌트로 분리했고, 어획량 예측 화면에서는 비교 관련 코드를 지웠습니다.',
      },
      {
        title: '범례와 툴바 다듬기',
        start: '2025-04-22',
        end: '2025-04-23',
        body: '레이아웃 수정 1차와 2차 PR을 합친 뒤, 범례 설정에 타입(LegendConstants)을 붙이고 범례 색을 그라데이션으로 바꿨습니다. 어획량 체크를 풀어도 범례가 남아 있던 버그와, 범례 근처에서 지도가 끌리지 않던 버그도 이때 고쳤습니다.',
      },
      {
        title: '지도 위에 정보 올리기',
        start: '2025-04-25',
        body: '마지막 날에는 커밋 19개가 몰려 있습니다. 어획량 순위를 지도 위에 표시하고, 지점을 누르면 뜨는 정보 모달을 만들었습니다. 그리고 금어기에는 어획량 레이어를 지도에서 빼도록 했고, 기준일을 하루씩 옮기는 버튼과 지도 아래 단위거리 표시도 추가했습니다.',
      },
    ],
    stackIntro:
      'odt-front의 package.json과 실제 import를 기준으로 정리했습니다. 설치만 돼 있고 코드에서 쓰지 않는 패키지는 뺐습니다.',
    stack: [
      {
        tech: 'React 18 · TypeScript',
        where:
          '화면 전체. 페이지는 어획량 예측(Main)과 비교(Compare) 두 개입니다.',
        note: '페이지 컴포넌트는 React.lazy로 불러옵니다.',
      },
      {
        tech: 'Vite',
        where: '개발 서버와 빌드',
        note: 'dev:develop, build:develop 스크립트로 로컬 환경과 개발 서버 환경을 나눕니다.',
      },
      {
        tech: 'Cesium 1.120',
        where: '3D 지구본, WMS 레이어 표출, 지점 클릭, 카메라 이동(flyTo)',
        note: 'vite-plugin-cesium으로 Vite 빌드에 붙였습니다.',
      },
      {
        tech: 'React Router',
        where: '/ 와 /compare 라우팅',
        note: '비교 화면이 /compare 경로로 분리돼 있습니다.',
      },
      {
        tech: 'Redux Toolkit',
        where: '내비게이션 메뉴 상태(navigationSlice)',
        note: '비교 화면의 지도 상태는 스토어에 넣지 않고 페이지의 useState로 관리합니다.',
      },
      {
        tech: 'Tailwind CSS',
        where: '레이아웃과 스타일',
        note: 'eslint-plugin-tailwindcss를 같이 써서 클래스 작성 규칙을 린트로 확인합니다.',
      },
      {
        tech: 'Chart.js · react-chartjs-2',
        where: '지점 정보 패널, 비교 패널, 지점 정보 모달의 그래프',
        note: '월별 어획량 변화 그래프가 여기에 해당합니다.',
      },
      {
        tech: 'dayjs',
        where: '기준일과 비교일 계산',
        note: '비교 화면의 오른쪽 지도는 기본값이 7일 전입니다.',
      },
    ],
    decisions: [
      {
        title: '비교 지도를 CesiumMap에서 분리했습니다',
        evidence:
          '4월 18일 커밋에서 CesiumMap의 isSplit, compareDate 옵션과 두 번째 뷰어 코드를 지우고, 366줄짜리 CompareMap 컴포넌트를 새로 만들었습니다.',
        body: '분리하기 전에는 CesiumMap 하나가 isSplit 옵션을 받으면 두 번째 뷰어를 만들고, 첫 번째 지도의 카메라 위치와 방향을 복사해서 맞추는 구조였습니다. 이 구조에서는 오른쪽 지도가 비교 날짜의 어획량 레이어만 보여줬기 때문에, 날짜 말고는 바꿀 수 있는 게 없었습니다. 분리한 뒤에는 비교 화면이 왼쪽과 오른쪽 지도의 날짜, 어종, 레이어, 범례, 확대 수준을 각각 따로 갖게 됐습니다. 그래서 오늘의 살오징어와 7일 전의 고등어처럼 조건이 다른 두 지도를 나란히 볼 수 있죠. 대신 Compare 페이지에는 같은 상태가 left와 right로 두 벌씩 들어가 있어서, 이 부분은 훅으로 묶어 정리할 여지가 남아 있습니다.',
      },
      {
        title: '비교 기능의 위치를 툴바에서 메뉴로 옮겼습니다',
        evidence:
          "4월 18일 '비교기능 툴바에서 메뉴로 라우팅', 4월 21일 '어획량 예측 메뉴에서 비교 부분 제거'. 두 번째 커밋에서 Main.tsx는 98줄을 지우고 38줄을 넣었습니다.",
        body: '비교 기능은 원래 어획량 예측 화면의 툴바에서 켜는 모드였기 때문에, 예측 화면(Main)이 예측용 상태와 비교용 상태를 함께 들고 있었습니다. 비교를 /compare 경로의 독립된 화면으로 옮기자 예측 화면에서는 비교 관련 코드를 지울 수 있었고, 툴바 버튼 목록에서도 비교 항목이 빠졌습니다.',
      },
      {
        title: '범례 근처에서 지도가 끌리지 않던 문제',
        evidence: '4월 23일 커밋으로, 파일 세 개에서 한 줄씩 바꿨습니다.',
        body: '범례와 재생 바는 지도 아래쪽에 겹쳐 놓은 컨테이너 하나에 들어 있습니다. 이 컨테이너가 화면 폭 대부분을 덮고 있었기 때문에, 범례와 재생 바 사이의 빈 공간을 잡고 끌어도 마우스 이벤트가 지도까지 전달되지 않았습니다. 그래서 컨테이너에는 pointer-events-none을 주고 범례와 재생 바에만 pointer-events-auto를 줘서, 빈 공간에서는 지도가 움직이게 했습니다.',
      },
      {
        title: '금어기에는 어획량을 지도에 그리지 않습니다',
        evidence:
          "Main.tsx의 isInClosedSeason 함수와 4월 25일 '금어기의 경우 지도에 정보 표출 제거' 커밋",
        body: '어종마다 금어기가 있습니다(살오징어 4/1~5/31, 갈치 7/1~7/31, 멸치 4/1~6/30, 고등어 4/1~4/30). 선택한 어종과 기준일이 금어기에 들어가면 어획량 레이어를 지도에서 빼도록 했고, 어종 선택 목록과 비교 화면에는 금어기 안내 문구를 넣었습니다.',
      },
      {
        title: '확대하거나 축소할 때 버벅이던 문제',
        evidence:
          "3차 레이아웃 PR(#11)에 들어 있는 '지도 스크롤 이벤트 시 버벅임 제거(디바운싱)'",
        body: 'Cesium은 카메라가 움직이는 동안 changed 이벤트를 계속 보냅니다. 이 이벤트가 올 때마다 확대 수준을 계산해서 React 상태를 바꾸고 있었기 때문에, 휠을 굴리는 동안 화면이 계속 다시 그려졌습니다. 그래서 타이머를 두고 마지막 이벤트만 반영하도록(디바운싱) 바꿨습니다.',
      },
      {
        title: '다른 지점을 눌러도 마커가 옮겨 가지 않던 문제',
        evidence: '4월 25일 CompareMap 수정으로, 5줄을 넣고 1줄을 지웠습니다.',
        body: '비교 지도의 지점 마커는 고정된 id로 만드는데, 같은 id의 마커가 이미 있으면 함수가 그대로 끝나도록 돼 있었습니다. 그래서 다른 지점을 눌러도 처음 찍은 마커가 그 자리에 남았습니다. 이미 있는 마커를 지운 뒤 새 위치에 다시 만들도록 고쳤습니다.',
      },
    ],
    closing: [
      '저장소 기록으로 보면 제가 9일 동안 한 일은 이미 동작하던 화면의 구조와 레이아웃을 다시 잡는 작업이었습니다. 분할 비교 화면과 최고 어획량 지점 변화 추이, 통계 기능은 팀원들이 3월에 먼저 만들어 두었고, 저는 4월에 비교 기능을 별도 화면으로 떼어낸 뒤 범례와 툴바, 지점 정보가 지도 위에 놓이는 방식을 정리했습니다.',
      "아쉬운 부분도 남아 있습니다. 비교 화면은 좌우 상태가 두 벌이라서 코드가 길고, CesiumMap에서 갈라져 나온 CompareMap에는 CesiumMap과 겹치는 코드가 많습니다. 어획량 WMS 레이어를 바꾼 커밋도 메시지가 '임시 수정'인 채로 남아 있구요. 다음에 손을 댄다면 두 지도 컴포넌트의 공통 부분부터 묶을 것 같습니다.",
    ],
    sources:
      '참고한 자료는 ocean-digital-twin 저장소의 git log, 제 커밋 45개의 diff, odt-front의 package.json과 src 코드입니다. 2026년 12월 9일에 정리했습니다.',
  },
};
