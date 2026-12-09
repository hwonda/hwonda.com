export interface LabDemo {
  id: string; // public/lab/<id>/ 폴더 이름
  title: string;
  subtitle: string;
  description: string;
}

// 공방: public/lab 아래에 정적 HTML로 올린 데모 목록
export const labDemos: LabDemo[] = [
  {
    id: 'canyon',
    title: '탑건 매버릭 · Mountain Run',
    subtitle: '산악 저공 침투 비행',
    description:
      '영화 탑건 매버릭의 지형지물 미션을 본뜬 시뮬레이션입니다. 산악 계곡을 따라 낮게 나는 비행을 여러 카메라로 따라가거나 직접 조종합니다.',
  },
  {
    id: 'turbofan',
    title: 'AERO-TF9 · Turbofan',
    subtitle: '터보팬 엔진 시뮬레이터',
    description:
      '고바이패스 터보팬 엔진의 시동부터 정지까지를 단계별로 돌려 봅니다.',
  },
  {
    id: 'blackhole',
    title: 'BLACK HOLE',
    subtitle: '블랙홀과 강착원반',
    description:
      '화면의 점마다 빛이 지나온 길을 거꾸로 따라가서 블랙홀 둘레의 가스 원반을 그립니다.',
  },
  {
    id: 'chip',
    title: '칩 속으로',
    subtitle: '웨이퍼에서 실리콘 격자까지',
    description:
      '30cm 웨이퍼에서 시작해서 트랜지스터와 원자 격자 크기까지 확대해 들어갑니다.',
  },
  {
    id: 'fab',
    title: '반도체 8대 공정',
    subtitle: '모래에서 온 실리콘이 칩이 되기까지',
    description: '웨이퍼 제조부터 패키징까지 여덟 공정을 순서대로 보여 줍니다.',
  },
  {
    id: 'spaceship',
    title: 'Kestrel SR-7',
    subtitle: '가상 우주선 시뮬레이터',
    description:
      '비행 모드를 바꾸고 조립체를 열거나 분해해서 수치가 어떻게 움직이는지 봅니다.',
  },
  {
    id: 'aurora',
    title: '지구 자기권과 오로라',
    subtitle: '태양풍과 지구 자기장',
    description:
      '태양풍 속도와 행성간 자기장 방향을 바꾸면서 자기권과 오로라대가 어떻게 달라지는지 봅니다.',
  },
  {
    id: 'solar-system',
    title: 'Helios · Solar System',
    subtitle: '태양계 탐색기',
    description:
      '태양과 여덟 행성을 오늘 날짜의 위치에 놓고, 시간을 빠르게 돌려 봅니다.',
  },
  {
    id: 'aeroshell',
    title: 'AEROSHELL 70°',
    subtitle: '극초음속 진입 캡슐 충격층',
    description:
      '진입 캡슐 앞의 충격파와 비평형 완화, 공기 분자의 해리, 표면 가열을 단계별로 봅니다.',
  },
  {
    id: 'typhoon',
    title: 'TEMPEST · Typhoon Lab',
    subtitle: '태풍의 일생',
    description:
      '열대저압부에서 초강력 태풍, 상륙과 소멸까지 단계를 넘기며 단면과 수치를 봅니다.',
  },
  {
    id: 'watch',
    title: 'Chronos Calibre 7',
    subtitle: '기계식 시계 무브먼트',
    description:
      '수동 감기 무브먼트의 탈진기가 움직이는 모습을 느리게 돌려 보고 분해해 봅니다.',
  },
];
