export interface YearProjects {
  year: string;
  projects: Project[];
}

interface Description {
  short: string;
  full: string;
}

export interface ImageItem {
  url: string;
  // 휴대폰 폭에서 대신 보여 줄 세로로 긴 그림. 글자가 작은 구조도에 쓴다.
  mobileUrl?: string;
  caption?: string;
}

interface Images {
  thumbnail: ImageItem;
  full?: ImageItem[];
  video?: string;
}

interface EtcUrls {
  title: string;
  url: string;
}
interface Urls {
  github?: string;
  demo?: string;
  etc?: EtcUrls[];
}

export interface ProjectPoints {
  situation?: string;
  task?: string;
  decision?: string; // 판단: 어떤 대안이 있었고 왜 이쪽을 골랐는지
  action?: string;
  result?: string;
  images?: ImageItem[];
}

// 역할별 프로젝트 오버라이드 타입
export interface ProjectOverride {
  id: string; // 어떤 프로젝트를 오버라이드할지 식별
  description?: {
    short?: string;
    full?: string;
  };
  points?: ProjectPoints[];
  role?: string;
}
// 저장소 기록을 바탕으로 쓴 회고. 값이 있는 항목만 상세 페이지에 섹션으로 나온다.
export interface RetroStackRow {
  tech: string;
  where: string; // 어디에 썼나
  why: string; // 왜 썼나
}

export interface RetroDecision {
  title: string;
  evidence: string; // 해당 커밋이나 코드
  body: string;
}

export interface ProjectRetro {
  stackIntro?: string;
  stack?: RetroStackRow[];
  decisionsIntro?: string;
  decisions?: RetroDecision[];
}

// 프로젝트를 끝내고 돌아본 것. 상세 페이지의 회고 섹션에 나온다.
export interface ProjectReview {
  title: string;
  body: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: Description;
  images: Images;
  urls?: Urls;
  points?: ProjectPoints[];
  startTime?: string;
  endTime?: string;
  period?: string;
  role?: string;
  team?: string;
  techStack?: string[];
  inProgress?: boolean;
  retro?: ProjectRetro;
  review?: ProjectReview[];
}
