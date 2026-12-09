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
export interface RetroPhase {
  title: string;
  start: string; // YYYY-MM-DD
  end?: string; // 하루짜리면 생략
  body: string;
}

export interface RetroStackRow {
  tech: string;
  where: string;
  note: string;
}

export interface RetroDecision {
  title: string;
  evidence: string; // 해당 커밋이나 코드
  body: string;
}

export interface ProjectRetro {
  timelineIntro?: string;
  commitDays?: [date: string, count: number][]; // 커밋이 있는 날만
  phases?: RetroPhase[];
  stackIntro?: string;
  stack?: RetroStackRow[];
  decisionsIntro?: string;
  decisions?: RetroDecision[];
  closing?: string[]; // 문단 단위
  sources?: string;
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
}
