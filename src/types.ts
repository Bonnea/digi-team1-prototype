export type Language = 'en' | 'km';

export type AppView =
  | 'lookup'
  | 'result'
  | 'lost-code'
  | 'how-to'
  | 'compare'
  | 'future';

export type ResultTab = 'overview' | 'share' | 'requests';

export interface SubjectGrade {
  code: string;
  nameEn: string;
  nameKm: string;
  score: number;
  maxScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
}

export interface StudentRecord {
  candidateNumber: string;
  resultId: string;
  fullNameEn: string;
  fullNameKm: string;
  dateOfBirth: string;
  genderEn: string;
  genderKm: string;
  examYear: number;
  trackEn: string;
  trackKm: string;
  schoolEn: string;
  schoolKm: string;
  provinceEn: string;
  provinceKm: string;
  centreEn: string;
  centreKm: string;
  room: string;
  seatNumber: string;
  overallGrade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  status: 'passed' | 'not_passed';
  totalScore: number;
  maxTotalScore: number;
  percentile: string;
  examSchedule: {
    dateEn: string;
    dateKm: string;
    morningEn: string;
    morningKm: string;
    afternoonEn: string;
    afternoonKm: string;
  }[];
  subjects: SubjectGrade[];
}

export interface AccessCodeRecord {
  candidateNumber: string;
  activeCode: string;
  invalidatedCodes: string[];
  replacedAt?: string;
}

export type ShareScope = 'full' | 'summary';

export interface ShareLink {
  id: string;
  token: string;
  candidateNumber: string;
  recipient: string;
  scope: ShareScope;
  createdAt: string;
  expiresAt: string;
  revoked: boolean;
  revokedAt?: string;
  views: number;
}

export interface UniversityRequest {
  id: string;
  institutionEn: string;
  institutionKm: string;
  purposeEn: string;
  purposeKm: string;
  requestedFieldsEn: string[];
  requestedFieldsKm: string[];
  requestedAt: string;
  status: 'pending' | 'approved' | 'declined';
  respondedAt?: string;
}

export interface ProvinceStat {
  labelEn: string;
  labelKm: string;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  gradeDE: number;
}
