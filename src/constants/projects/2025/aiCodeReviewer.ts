import type { Project } from '@/types/projects';
import { getProjectPeriod } from '@/utils/dateUtils';

export const aiCodeReviewer: Project = {
  id: 'ai-code-reviewer',
  title: 'AI Code Reviewer',
  subtitle: '온프레미스 LLM 기반 자동 코드 리뷰 시스템',
  description: {
    short:
      '온프레미스 LLM 기반 자동 코드 리뷰 시스템을 기획하고 단독 개발하여 팀 리뷰 시간을 50% 단축했습니다.',
    full: `
      보안 정책상 외부 AI 서비스를 사용할 수 없는 환경에서 **온프레미스 LLM 기반 GitLab MR 자동 코드 리뷰 시스템 구축 프로젝트를 기획하고 단독 개발**했습니다.

      **주요 활동:**
      - 내부망 환경에서 LLM 기반 자동화 시스템 필요성 제안 및 프로젝트 기획
      - Ollama 기반 로컬 LLM 환경 구축 및 인프라 설계
      - GitLab MR 폴링 시스템 및 Systemd 백그라운드 워커 구축
      - 코드 스타일, 컨벤션, 오류 가능성 검토를 위한 LLM 프롬프트 설계
      - Git diff 기반 MR 요약 및 파일별 설명 자동 생성 로직 구현

      **성과:**
      - MR 리뷰 시간 30분 → 15분 단축 (50% 개선)
      - 외부 API 없이 내부망에서 AI 기반 자동 리뷰 체계 구축
      - 누락 없는 자동화 워크플로우로 팀 개발 생산성 향상
      `,
  },
  urls: {
    etc: [
      {
        title: '관련 블로그 글',
        url: 'https://www.hwonda.com/blog/Project/04-make-AI-code-reviewer-by-open-source-LLM',
      },
    ],
  },
  points: [
    {
      situation: `
      보안 정책상 \`Code Rabbit\`, \`Copilot\` 등 클라우드 환경 AI 코드 리뷰 서비스를 사용할 수 없는 환경
      `,
      task: `
      내부망에서만 동작하는 자동 코드 리뷰 체계 구축 필요
      `,
      action: `
      Ollama 기반 로컬 LLM 환경 구축 후 \`gpt-oss-120b\` 기반 코드 리뷰 시스템 개발
      `,
      result: `
      내부망 환경에서도 AI 기반 자동 코드 리뷰 수행 가능한 온프레미스 시스템 구축
      `,
    },
    {
      situation: `
      동료 코드 리뷰에 MR당 평균 30분 이상 소요되어 개발 사이클 지연 발생
      `,
      task: `
      리뷰 품질을 유지하면서 1차 검토 시간을 단축할 자동화 프롬프트 설계 필요
      `,
      action: `
      LLM이 코드 스타일, 변수명, 사내 컨벤션 위반, 오류 가능성을 1차 검토하도록 프롬프트 설계
      `,
      result: `
      MR 리뷰 시간 **30분 → 15분 수준 단축**, 팀 개발 생산성 향상
      `,
    },
    {
      situation: `
      MR에서 변경된 코드 의도를 빠르게 파악하기 어려워 리뷰 시간이 길어지는 문제 존재
      `,
      task: `
      리뷰어가 변경 목적을 즉시 이해할 수 있는 요약/설명 생성 체계 필요
      `,
      action: `
      \`Git diff\` 기반 MR 전체 요약과 변경 파일별 Short Description 생성 프롬프트 설계
      `,
      result: `
      리뷰어가 변경 의도를 빠르게 파악 가능한 코드 리뷰 환경 구축
      `,
    },
    {
      situation: `
      GitLab MR 리뷰 자동화를 누락 없이 운영할 백그라운드 처리 시스템 필요
      `,
      task: `
      신규 MR을 주기적으로 감지해 자동 리뷰를 안정적으로 트리거할 워커 구조 필요
      `,
      action: `
      Systemd 기반 백그라운드 워커와 GitLab MR 1분 폴링 시스템 구축으로 미리뷰 MR 자동 감지 설계
      `,
      result: `
      MR 생성 시 누락 없이 자동 코드 리뷰 수행되는 안정적 자동화 워크플로우 구축
      `,
    },
  ],
  images: {
    thumbnail: { url: '/projects/ai-code-reviewer/thumbnail.webp' },
    full: [
      { url: '/projects/ai-code-reviewer/1.webp' },
      {
        url: '/projects/ai-code-reviewer/2.webp',
        caption: 'GitLab MR 자동 코드 리뷰 화면',
      },
      {
        url: '/projects/ai-code-reviewer/3.webp',
        caption: 'GitLab MR 자동 코드 리뷰 화면 - 전체 커밋 리뷰',
      },
      {
        url: '/projects/ai-code-reviewer/4.webp',
        caption: 'GitLab MR 자동 코드 리뷰 화면 - 커밋별 리뷰',
      },
    ],
  },
  startTime: '2025.04',
  endTime: '2025.05',
  period: getProjectPeriod('2025.04', '2025.05'),
  role: 'PM · AI Ops',
  team: 'Koast',
  techStack: ['Python', 'Systemd', 'GitLab', 'Ollama', 'Pipeline'],
  retro: {
    stackIntro:
      'requirements.txt와 리뷰 스크립트의 실제 import를 기준으로 정리했습니다.',
    stack: [
      {
        tech: 'Python',
        where: '리뷰 봇 스크립트 · 1분 주기 실행',
        why: 'API 호출과 반복 실행만 있으면 되는 구조라 스크립트 하나로 충분했습니다.',
      },
      {
        tech: 'requests · GitLab REST API',
        where: 'MR 목록 · diff · 커밋 · 댓글',
        why: 'SDK 없이 토큰 헤더로 필요한 엔드포인트 몇 개만 직접 불렀습니다. 이미 리뷰한 MR은 기존 댓글을 확인해 건너뜁니다.',
      },
      {
        tech: 'OpenAI SDK (OpenAI 호환)',
        where: '로컬 LLM 호출',
        why: 'Ollama가 제공하는 OpenAI 호환 API를 그대로 쓰려고 했습니다.',
      },
      {
        tech: 'Ollama · 오픈소스 LLM',
        where: 'MR 요약 · 파일별 변경 표 · 피드백',
        why: '외부로 코드를 보내지 않고 사내에서 리뷰를 만들려고 썼습니다. 모델은 qwen3에서 gpt-oss로 바꿨습니다.',
      },
      {
        tech: 'Anthropic SDK · Claude',
        where: '대체 리뷰 버전',
        why: '오픈소스 LLM 버전을 백업해 두고 Claude API 버전을 따로 만들었습니다. 바꾼 이유는 기록에 없습니다.',
      },
    ],
  },
};
