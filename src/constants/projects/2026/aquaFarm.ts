import type { Project } from '@/types/projects';

// 스마트 양식장 2025 · 2026 사업을 한 프로젝트로 합친 것
export const aquaFarm: Project = {
  id: 'aqua-farm',
  title: '스마트 양식장',
  subtitle: '연구용 양식 데이터 분석부터 센서 알림까지',
  description: {
    short:
      '연구진이 엑셀로 40분씩 하던 분석을 화면에서 2분에 끝내도록 양식 연구 플랫폼을 기획부터 개발까지 맡았고, 이듬해 같은 플랫폼에 센서 알림과 수조 모니터링을 붙였습니다.',
    full: `
      양식 연구 플랫폼을 2025년과 2026년 두 차례에 걸쳐 맡았습니다. 첫해에는 기획자와 디자이너 없이 **요구사항 정의, 화면 설계, 일정 관리, 프런트 개발**을 함께 했고, 둘째 해에는 PM으로 WBS와 일정을 관리하면서 화면 개편을 직접 했습니다.

      **2025 · 연구진용 분석 플랫폼 구축**
      - 연구진의 요구사항을 네이버 폼과 Figma 화면으로 받아 정리
      - 신규 기능 25개 개발, Vue.js 기반 메뉴 35개를 React로 마이그레이션
      - 성장 예측과 수질 시뮬레이션을 엑셀 수식 대신 화면에서 계산
      - Jira 칸반, Spreadsheet WBS, 주간 스프린트로 일정 관리
      - Swagger, Confluence로 API 명세 작성

      **2026 · 센서 알림과 수조 모니터링**
      - 과업 51개를 WBS로 정리하고 일정 관리
      - 기존 센서 시스템의 판정 결과를 받아 알림과 점검 이력으로 표시
      - 수조 모니터링을 카드와 상세 패널로 개편, 연결이 끊긴 수조와 알림 구간을 그래프에 표시
      - 계약 범위 밖의 3D 모니터링을 추가로 제작

      **성과:**
      - 연구진의 데이터 분석 시간 40분 → 2분 (연구원 3명의 작업을 옆에서 보고 잰 값)
      - 2025년, 2026년 모두 일정 안에 완료
      - 다른 양식장에 같은 솔루션을 적용하는 후속 사업을 논의 중
      `,
  },
  points: [
    {
      images: [
        {
          url: '/projects/aqua-farm/flow-requirements.svg',
          mobileUrl: '/projects/aqua-farm/flow-requirements-m.svg',
          caption: '요구사항을 받은 방식 (구조도)',
        },
      ],
      situation: `
      연구진이 본업으로 바빠 요구사항에 대한 답이 늦었고, 요구사항 정의가 밀리면서 전체 일정이 위험해졌습니다.
      `,
      task: `
      일정이 밀리지 않게, 개발에 들어갈 수 있는 수준의 합의안을 만들어야 했습니다.
      `,
      decision: `
      회의에서 "필요한 기능을 말씀해 주세요"라고 물으면 답이 늦었습니다. 연구진이 답하는 데 드는 시간을 줄이는 쪽으로 받는 방식을 바꾸기로 했습니다.
      `,
      action: `
      네이버 폼으로 질문을 항목별로 쪼갰습니다. Figma로 화면을 먼저 그려 가서 틀린 곳을 짚어 달라고 했습니다. 정리된 요구사항은 Jira의 기능 단위 Task로 옮겨 칸반으로 관리했습니다.
      `,
      result: `
      요구사항을 일정 안에 합의했고, 프로젝트를 기한 안에 끝냈습니다.
      `,
    },
    {
      images: [
        {
          url: '/projects/aqua-farm/flow-analysis.svg',
          mobileUrl: '/projects/aqua-farm/flow-analysis-m.svg',
          caption: '분석 흐름 전후 (구조도)',
        },
        {
          url: '/projects/aqua-farm/wf-growth.svg',
          mobileUrl: '/projects/aqua-farm/wf-growth-m.svg',
          caption: '성장 예측 화면 (와이어프레임)',
        },
        {
          url: '/projects/aqua-farm/wf-water.svg',
          mobileUrl: '/projects/aqua-farm/wf-water-m.svg',
          caption: '수질 시뮬레이션 화면 (와이어프레임)',
        },
      ],
      situation: `
      연구진이 원시 데이터를 엑셀 수식으로 직접 계산해, 분석 한 번에 40분 넘게 걸렸습니다.
      `,
      task: `
      핵심 지표를 빠르게 읽을 수 있게 해야 했습니다.
      `,
      decision: `
      처음에는 연구진이 데이터를 더 많이, 더 자세히 보고 싶어 한다고 생각했습니다. 작업을 옆에서 지켜보니 시간이 드는 곳은 데이터를 보기 전에 엑셀로 가공하는 단계였습니다. 화면에 항목을 늘리는 대신 엑셀 파싱을 구체적으로 만들기로 했습니다.
      `,
      action: `
      엑셀 데이터를 파싱해 화면에서 계산하고, Recharts로 성장 곡선과 수질 시뮬레이션을 차트로 그렸습니다.
      `,
      result: `
      데이터 분석 시간 40분 → 2분. 연구원 3명의 작업을 옆에서 보고 잰 값이고, 로그로 잰 값은 아닙니다.
      `,
    },
    {
      images: [
        {
          url: '/projects/aqua-farm/flow-calc.svg',
          mobileUrl: '/projects/aqua-farm/flow-calc-m.svg',
          caption: '계산 위치를 바꾼 과정 (구조도)',
        },
      ],
      situation: `
      예측 계산을 서버에서 하니 파라미터를 바꿀 때마다 응답을 기다려야 해서 그래프 조작이 끊겼습니다.
      `,
      task: `
      값을 바꿔 가며 비교하는 조작에 화면이 바로 반응해야 했습니다.
      `,
      decision: `
      먼저 디바운싱으로 요청 수를 줄여 봤지만 여전히 느렸습니다. 그래서 계산을 프런트로 옮겼습니다. 그 대가로 계산식이 프런트에만 남아, 화면 밖에서는 이 계산을 쓸 수 없게 됩니다.
      `,
      action: `
      그래프 조작은 프런트에서 바로 계산해 그리고, 저장할 때 계산한 값을 PUT으로 서버에 보내도록 나눴습니다.
      `,
      result: `
      조작에 바로 반응하게 됐습니다. 대가는 이듬해에 돌아왔습니다. 계산을 외부에 열어 달라는 요청이 오자, 프런트의 성장·수질 계산을 서버로 옮기는 일이 과업으로 다시 들어갔습니다.
      `,
    },
    {
      situation: `
      신규 기능 25개가 계약 범위로 정해져 있었고, 진행 중에 추가 요청도 들어왔습니다.
      `,
      task: `
      정해진 기간 안에 25개를 모두 끝내야 했습니다.
      `,
      decision: `
      범위는 줄일 수 없어서 순서를 정했습니다. 연구진이 매주 반복하는 작업인지, 다른 기능이 그 데이터에 기대는지를 기준으로 삼아 성장 예측과 수질 시뮬레이션을 가장 앞에 두었습니다. 넙치 시뮬레이션은 쓰는 사람이 적고 빈도가 낮아 이번 범위에서 뺐습니다. 센서 판정도 마이그레이션 범위가 커서 다음 해에 하기로 약속하고 넘겼습니다.
      `,
      action: `
      넙치 데이터는 엑셀 다운로드로 대신 제공하고, 넙치 시뮬레이션은 다음 사업으로 넘기자고 제안해 합의했습니다.
      `,
      result: `
      25개를 일정 안에 끝냈습니다. 넘긴 센서 판정은 2026년 사업에서 진행했습니다.
      `,
    },
    {
      images: [
        {
          url: '/projects/aqua-farm/roles.svg',
          mobileUrl: '/projects/aqua-farm/roles-m.svg',
          caption: '누가 무엇을 정했나 (구조도)',
        },
      ],
      situation: `
      기획과 UI/UX를 전담할 사람이 없었고, 팀은 백엔드 1명과 프런트 1명이었습니다.
      `,
      task: `
      두 사람이 서로 묻고 기다리는 시간을 줄여야 했습니다.
      `,
      decision: `
      누가 무엇을 정하는지 나눴습니다. 무엇을 먼저 만들지와 화면 구성은 제가, 데이터 모델과 계산 로직은 백엔드 담당자가, 연구 모델의 수식과 검증은 연구진이 정했습니다.
      `,
      action: `
      Figma로 화면을, Confluence와 Swagger로 API 명세를, Jira로 진행 상황을 문서로 남겼습니다.
      `,
      result: `
      전담 인력 없이 기획부터 개발까지 일정 안에 끝냈습니다.
      `,
    },
    {
      images: [
        {
          url: '/projects/aqua-farm/scope-2026.svg',
          mobileUrl: '/projects/aqua-farm/scope-2026-m.svg',
          caption: '2026년 범위 나누기 (구조도)',
        },
      ],
      situation: `
      2026년에는 현장의 센서 값을 플랫폼에 붙였습니다. 센서는 몇 년 전에 다른 업체가 설치한 것이어서 구조를 파악하는 데 시간이 걸렸고, 화면에는 정상으로 뜨는데 현장에서는 동작하지 않는 센서도 있었습니다.
      `,
      task: `
      센서 오류 탐지, 점검 이력, 알림, 대시보드를 포함한 과업 51개를 8월부터 12월 사이에 끝내야 했습니다.
      `,
      decision: `
      센서 판정과 점검 이력의 뒷단은 하드웨어와 맞물린 일이라 사내 하드웨어 팀이 전담하기로 했습니다. 하드웨어 팀이 말한 2달을 그대로 받아 전체 일정을 짰습니다.
      `,
      action: `
      과업 51개를 WBS로 정리하고 월별로 나눴습니다. 화면과 현장이 다른 센서는 현장에 가서 확인했습니다.
      `,
      result: `
      센서 판정 방식이 중간에 바뀌었지만 하드웨어 팀이 맡은 범위 안의 일이어서 개발 일정에는 영향이 없었습니다.
      `,
    },
    {
      images: [
        {
          url: '/projects/aqua-farm/terms.svg',
          mobileUrl: '/projects/aqua-farm/terms-m.svg',
          caption: '알림 이름을 화면 용어로 (구조도)',
        },
        {
          url: '/projects/aqua-farm/wf-alarm.svg',
          mobileUrl: '/projects/aqua-farm/wf-alarm-m.svg',
          caption: '알림 목록 화면 (와이어프레임)',
        },
      ],
      situation: `
      센서 시스템이 보내는 알림 이름은 "노드 오프라인", "센서 신선도 이상", "값 고착" 같은 장비 용어였습니다.
      `,
      task: `
      양식장 화면에서 알림을 읽고 어느 수조의 무엇이 문제인지 알 수 있어야 했습니다.
      `,
      action: `
      알림 이름을 "장비 연결 끊김", "데이터 수신 지연", "값 멈춤"으로 바꾸고, 중요도를 긴급·경고·주의·관심 네 단계와 색으로 통일했습니다. 수조 모니터링은 표를 카드로 바꾸고 상세를 한 화면으로 합쳤습니다. 연결이 끊긴 수조에는 마지막 수신 날짜를 보여 주고, 수조 그래프에는 알림 구간을 표시했습니다.
      `,
      result: `
      계약 범위 밖의 3D 모니터링까지 추가로 만들었습니다. 다른 양식장에 같은 솔루션을 적용하는 후속 사업을 논의하고 있습니다. 용어는 양식장 화면에서만 바뀌어서, 센서 시스템 쪽 이름도 바꿔 달라는 요청을 문서로 남겼습니다.
      `,
    },
  ],
  // 보안서약 때문에 실제 화면 대신 구조도와 와이어프레임을 쓴다. 기관명과 측정값은 넣지 않는다.
  images: {
    thumbnail: { url: '/projects/aqua-farm/thumbnail.svg' },
    full: [
      {
        url: '/projects/aqua-farm/structure.svg',
        mobileUrl: '/projects/aqua-farm/structure-m.svg',
        caption: '시스템 구조 (구조도)',
      },
      {
        url: '/projects/aqua-farm/wf-monitoring.svg',
        mobileUrl: '/projects/aqua-farm/wf-monitoring-m.svg',
        caption: '수조 모니터링 화면 (와이어프레임)',
      },
      {
        url: '/projects/aqua-farm/wf-3d.svg',
        mobileUrl: '/projects/aqua-farm/wf-3d-m.svg',
        caption: '3D 모니터링 화면 (와이어프레임)',
      },
    ],
  },
  startTime: '2025.06',
  endTime: '2026.12',
  // 두 번의 사업을 합친 것이라 개월 수 대신 차수와 연도를 보여 준다.
  period: '2차 · 2025–2026',
  role: 'PM · UI/UX · Frontend',
  team: 'Koast',
  techStack: [
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'Vite',
    'Swagger',
    'Figma',
    'Jira',
    'Git',
  ],
  retro: {
    stackIntro:
      'user-web의 package.json과 실제 import를 기준으로 정리했습니다. 설치만 돼 있고 쓰지 않는 패키지(OpenLayers, hls.js 등)는 뺐습니다.',
    stack: [
      {
        tech: 'React 18 → 19 · TypeScript',
        where: '화면 전체 (메뉴 약 30개)',
        why: '기존 Vue 앱을 React로 옮기면서 시작했고, 막바지에 React 19로 올렸습니다.',
      },
      {
        tech: 'Vite 5',
        where: '개발 서버 · 빌드 · 백엔드 없는 실행',
        why: 'dev-nobackend 스크립트로 백엔드 없이 화면을 띄울 수 있게 했습니다.',
      },
      {
        tech: 'Redux Toolkit · RTK Query',
        where: 'API 26개 · 테마 · 프로필 · 위젯 상태',
        why: '서버 호출과 캐시를 RTK Query 한 방식으로 통일했습니다. 다크모드는 slice와 localStorage로 유지합니다.',
      },
      {
        tech: 'React Router 6',
        where: '메뉴 라우팅 · 탭 URL 동기화 · 404',
        why: '탭 상태를 URL에 남기려고 useTabQuery를 만들었습니다.',
      },
      {
        tech: 'Recharts 3',
        where: '성장 예측 · 시장가 · 센서 · 수질 · 에너지 차트',
        why: '어류 성장 곡선을 프런트에서 계산해 그려야 해서 도입했습니다.',
      },
      {
        tech: 'better-react-mathjax',
        where: '수질 모델 수식',
        why: '시뮬레이션 모델의 수식을 그대로 보여 주려고 썼습니다.',
      },
      {
        tech: 'Tailwind CSS 3 · @koast/ui',
        where: '레이아웃 · 사내 Select · Button',
        why: '사내 컴포넌트와 같은 색상 토큰을 쓰도록 Tailwind 설정에 @koast/ui를 포함했습니다.',
      },
      {
        tech: 'lucide-react',
        where: '내비게이션 · 버튼 아이콘',
        why: 'fontawesome을 대신해 필요한 아이콘만 컴포넌트로 쓰려고 바꿨습니다.',
      },
      {
        tech: 'Storybook 8',
        where: '내비게이션바 · 정책 관리 화면',
        why: 'mock API를 붙여 백엔드 없이 화면을 확인하려고 썼습니다.',
      },
    ],
  },
  review: [
    {
      title: '필요한 것을 잘못 짚었습니다',
      body: '연구진이 데이터를 더 많이 보고 싶어 한다고 생각하고 시작했습니다. 작업을 지켜본 뒤에야 시간이 드는 곳이 엑셀 가공 단계라는 것을 알았습니다.',
    },
    {
      title: '성공 기준을 착수할 때 정하지 않았습니다',
      body: '40분과 2분은 연구원 3명의 작업을 옆에서 보고 잰 값입니다. 착수할 때 분석 시간을 성공 기준으로 합의하지 않았고, 재는 방법도 정해 두지 않았습니다. 다시 한다면 착수 때 기준과 재는 방법을 정하고, 출시 뒤 같은 사람에게 다시 재겠습니다.',
    },
    {
      title: '프런트 계산의 대가가 다음 해에 돌아왔습니다',
      body: '조작 속도를 얻으려고 계산을 프런트로 옮기면서 계산식이 화면에만 남았습니다. 이듬해 계산을 외부에 열어 달라는 요청이 오자 서버로 옮기는 일이 새 과업이 됐습니다.',
    },
    {
      title: '쓰이는지는 말로만 확인했습니다',
      body: '납품 뒤에 시뮬레이션 기능을 잘 쓰고 있다는 피드백을 받았습니다. 다만 메뉴 35개 가운데 무엇이 얼마나 쓰이는지 숫자로 본 적은 없습니다.',
    },
    {
      title: '현장을 먼저 봤어야 했습니다',
      body: '2026년에 붙인 센서는 몇 년 전에 다른 업체가 설치한 것이었고, 화면에는 정상으로 뜨는데 현장에서는 동작하지 않는 센서가 있었습니다. 이것을 개발을 시작한 뒤에 현장에 가서 알았습니다. 다음 양식장에서는 착수 전에 현장의 센서부터 확인하겠습니다.',
    },
    {
      title: '다른 팀의 기간을 그대로 받았습니다',
      body: '하드웨어 팀이 말한 2달을 그대로 일정에 넣었습니다. 판정 방식이 중간에 바뀌었는데도 일정이 지켜진 것은 범위를 미리 나눠 둔 덕입니다. 다만 2달 안에 무엇이 끝나야 하는지는 같이 정해 두지 않았습니다.',
    },
  ],
};
