import { aiCodeReviewer } from './aiCodeReviewer';
import { digitalTwin } from './digitalTwin';
import { koastUi } from './koastUi';
import { mmis } from './mmis';

// 공통 (기존 호환성 유지)
export const projects2025 = [mmis, koastUi, aiCodeReviewer, digitalTwin];

// FE용 2025 프로젝트
export const feProjects2025 = [mmis, koastUi, aiCodeReviewer, digitalTwin];

// PM용 2025 프로젝트
export const pmProjects2025 = [mmis, koastUi, aiCodeReviewer, digitalTwin];

export { aiCodeReviewer, digitalTwin, koastUi, mmis };
