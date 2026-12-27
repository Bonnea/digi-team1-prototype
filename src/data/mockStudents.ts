import type {
  AccessCodeRecord,
  ProvinceStat,
  ShareLink,
  StudentRecord,
  UniversityRequest,
} from '../types';

export const OFFICIAL_DOMAIN = 'https://results.moeys.gov.kh';
export const RELEASE_TIME_TEXT_EN = '10:30 AM · September 2, 2026';
export const RELEASE_TIME_TEXT_KM = '១០:៣០ ព្រឹក · ថ្ងៃទី ២ កញ្ញា ២០២៦';
export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_SECONDS = 30;
export const SESSION_DURATION_SECONDS = 300; // 5 minutes

export const MOCK_STUDENTS: StudentRecord[] = [
  {
    candidateNumber: '120458',
    resultId: 'BC26-PP-0458',
    fullNameEn: 'Sok Vannak',
    fullNameKm: 'សុខ វណ្ណៈ',
    dateOfBirth: '14 / 03 / 2008',
    genderEn: 'Male',
    genderKm: 'ប្រុស',
    examYear: 2026,
    trackEn: 'Science',
    trackKm: 'វិទ្យាសាស្ត្រ',
    schoolEn: 'Preah Sisowath High School',
    schoolKm: 'វិទ្យាល័យព្រះស៊ីសុវត្ថិ',
    provinceEn: 'Phnom Penh',
    provinceKm: 'រាជធានីភ្នំពេញ',
    centreEn: 'Chaktomuk Exam Centre',
    centreKm: 'មណ្ឌលប្រឡងចតុមុខ',
    room: '07',
    seatNumber: '18',
    overallGrade: 'A',
    status: 'passed',
    totalScore: 463,
    maxTotalScore: 500,
    percentile: '99.2',
    examSchedule: [
      {
        dateEn: 'Day 1 · Aug 18, 2026',
        dateKm: 'ថ្ងៃទី ១ · ១៨ សីហា ២០២៦',
        morningEn: 'Chemistry · Biology',
        morningKm: 'គីមីវិទ្យា · ជីវវិទ្យា',
        afternoonEn: 'Physics · History',
        afternoonKm: 'រូបវិទ្យា · ប្រវត្តិវិទ្យា',
      },
      {
        dateEn: 'Day 2 · Aug 19, 2026',
        dateKm: 'ថ្ងៃទី ២ · ១៩ សីហា ២០២៦',
        morningEn: 'Khmer Literature · Foreign Language',
        morningKm: 'អក្សរសាស្ត្រខ្មែរ · ភាសាបរទេស',
        afternoonEn: 'Mathematics',
        afternoonKm: 'គណិតវិទ្យា',
      },
    ],
    subjects: [
      { code: 'MATH', nameEn: 'Mathematics', nameKm: 'គណិតវិទ្យា', score: 121, maxScore: 125, grade: 'A' },
      { code: 'KHM', nameEn: 'Khmer Literature', nameKm: 'អក្សរសាស្ត្រខ្មែរ', score: 66, maxScore: 75, grade: 'B' },
      { code: 'BIO', nameEn: 'Biology', nameKm: 'ជីវវិទ្យា', score: 71, maxScore: 75, grade: 'A' },
      { code: 'PHY', nameEn: 'Physics', nameKm: 'រូបវិទ្យា', score: 70, maxScore: 75, grade: 'A' },
      { code: 'CHM', nameEn: 'Chemistry', nameKm: 'គីមីវិទ្យា', score: 69, maxScore: 75, grade: 'A' },
      { code: 'HIS', nameEn: 'History', nameKm: 'ប្រវត្តិវិទ្យា', score: 44, maxScore: 50, grade: 'B' },
      { code: 'ENG', nameEn: 'Foreign Language (English)', nameKm: 'ភាសាបរទេស (អង់គ្លេស)', score: 22, maxScore: 25, grade: 'A' },
    ],
  },
  {
    candidateNumber: '120892',
    resultId: 'BC26-SR-0892',
    fullNameEn: 'Chan Sreynich',
    fullNameKm: 'ចាន់ ស្រីនិច',
    dateOfBirth: '22 / 11 / 2008',
    genderEn: 'Female',
    genderKm: 'ស្រី',
    examYear: 2026,
    trackEn: 'Social Science',
    trackKm: 'វិទ្យាសាស្ត្រសង្គម',
    schoolEn: 'Angkor High School',
    schoolKm: 'វិទ្យាល័យអង្គរ',
    provinceEn: 'Siem Reap',
    provinceKm: 'ខេត្តសៀមរាប',
    centreEn: 'Siem Reap Municipal Centre',
    centreKm: 'មណ្ឌលប្រឡងក្រុងសៀមរាប',
    room: '12',
    seatNumber: '09',
    overallGrade: 'C',
    status: 'passed',
    totalScore: 368,
    maxTotalScore: 500,
    percentile: '78.4',
    examSchedule: [
      {
        dateEn: 'Day 1 · Aug 18, 2026',
        dateKm: 'ថ្ងៃទី ១ · ១៨ សីហា ២០២៦',
        morningEn: 'Geography · Morality & Civics',
        morningKm: 'ភូមិវិទ្យា · សីលធម៌-ពលរដ្ឋវិទ្យា',
        afternoonEn: 'History · Earth Science',
        afternoonKm: 'ប្រវត្តិវិទ្យា · ផែនដីវិទ្យា',
      },
      {
        dateEn: 'Day 2 · Aug 19, 2026',
        dateKm: 'ថ្ងៃទី ២ · ១៩ សីហា ២០២៦',
        morningEn: 'Khmer Literature · Foreign Language',
        morningKm: 'អក្សរសាស្ត្រខ្មែរ · ភាសាបរទេស',
        afternoonEn: 'Mathematics',
        afternoonKm: 'គណិតវិទ្យា',
      },
    ],
    subjects: [
      { code: 'KHM', nameEn: 'Khmer Literature', nameKm: 'អក្សរសាស្ត្រខ្មែរ', score: 102, maxScore: 125, grade: 'B' },
      { code: 'MATH', nameEn: 'Mathematics', nameKm: 'គណិតវិទ្យា', score: 51, maxScore: 75, grade: 'C' },
      { code: 'HIS', nameEn: 'History', nameKm: 'ប្រវត្តិវិទ្យា', score: 61, maxScore: 75, grade: 'B' },
      { code: 'GEO', nameEn: 'Geography', nameKm: 'ភូមិវិទ្យា', score: 56, maxScore: 75, grade: 'C' },
      { code: 'CIV', nameEn: 'Morality & Civics', nameKm: 'សីលធម៌-ពលរដ្ឋវិទ្យា', score: 54, maxScore: 75, grade: 'C' },
      { code: 'ERS', nameEn: 'Earth Science', nameKm: 'ផែនដីវិទ្យា', score: 31, maxScore: 50, grade: 'C' },
      { code: 'ENG', nameEn: 'Foreign Language (English)', nameKm: 'ភាសាបរទេស (អង់គ្លេស)', score: 13, maxScore: 25, grade: 'C' },
    ],
  },
];

export const INITIAL_ACCESS_CODES: Record<string, AccessCodeRecord> = {
  '120458': {
    candidateNumber: '120458',
    activeCode: 'O9N7-K198',
    invalidatedCodes: ['X2M8-R401'],
  },
  '120892': {
    candidateNumber: '120892',
    activeCode: 'M4P2-X731',
    invalidatedCodes: [],
  },
};

export const INITIAL_SHARE_LINKS: ShareLink[] = [
  {
    id: 'lnk-1',
    token: 'ds-8f42-v91k',
    candidateNumber: '120458',
    recipient: 'Uncle Sophal (Family)',
    scope: 'summary',
    createdAt: '2026-09-02T03:45:00.000Z',
    expiresAt: '2026-09-09T03:45:00.000Z',
    revoked: false,
    views: 2,
  },
  {
    id: 'lnk-2',
    token: 'ds-3b19-t64p',
    candidateNumber: '120458',
    recipient: 'Scholarship Screening Desk',
    scope: 'full',
    createdAt: '2026-09-02T04:10:00.000Z',
    expiresAt: '2026-09-05T04:10:00.000Z',
    revoked: true,
    revokedAt: '2026-09-02T06:20:00.000Z',
    views: 1,
  },
];

export const INITIAL_UNIVERSITY_REQUESTS: UniversityRequest[] = [
  {
    id: 'req-aupp',
    institutionEn: 'American University of Phnom Penh (AUPP)',
    institutionKm: 'សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ (AUPP)',
    purposeEn: 'Undergraduate admission verification',
    purposeKm: 'ការផ្ទៀងផ្ទាត់សម្រាប់ការចុះឈ្មោះចូលរៀនថ្នាក់បរិញ្ញាបត្រ',
    requestedFieldsEn: [
      'Full name',
      'Examination year',
      'Overall grade',
      'Mathematics grade',
      'Chemistry grade',
    ],
    requestedFieldsKm: [
      'គោត្តនាម និងនាម',
      'ឆ្នាំប្រឡង',
      'និទ្ទេសរួម',
      'និទ្ទេសមុខវិជ្ជាគណិតវិទ្យា',
      'និទ្ទេសមុខវិជ្ជាគីមីវិទ្យា',
    ],
    requestedAt: '2026-09-02T05:15:00.000Z',
    status: 'pending',
  },
  {
    id: 'req-itc',
    institutionEn: 'Institute of Technology of Cambodia (ITC)',
    institutionKm: 'វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC)',
    purposeEn: 'STEM scholarship eligibility check',
    purposeKm: 'ការពិនិត្យលក្ខខណ្ឌអាហារូបករណ៍វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យា',
    requestedFieldsEn: [
      'Overall grade',
      'Mathematics grade',
      'Physics grade',
    ],
    requestedFieldsKm: [
      'និទ្ទេសរួម',
      'និទ្ទេសមុខវិជ្ជាគណិតវិទ្យា',
      'និទ្ទេសមុខវិជ្ជារូបវិទ្យា',
    ],
    requestedAt: '2026-09-03T02:00:00.000Z',
    status: 'pending',
  },
];

// Fictional public result sheet rows for Before vs. After demonstration
export const BEFORE_PUBLIC_ROWS = [
  { seat: '15', id: '120455', name: 'Keo Dara', dob: '08-05-2008', grade: 'D', status: 'Pass' },
  { seat: '16', id: '120456', name: 'Lim Bopha', dob: '19-02-2008', grade: 'B', status: 'Pass' },
  { seat: '17', id: '120457', name: 'Meas Piseth', dob: '30-07-2008', grade: 'F', status: 'Fail' },
  { seat: '18', id: '120458', name: 'Sok Vannak', dob: '14-03-2008', grade: 'A', status: 'Pass' },
  { seat: '19', id: '120459', name: 'Nhem Sopheak', dob: '04-12-2008', grade: 'C', status: 'Pass' },
];

// Fictional anonymous distribution for Future Vision preview
export const PROVINCE_STATS: ProvinceStat[] = [
  { labelEn: 'National (Demo)', labelKm: 'ទូទាំងប្រទេស (គំរូ)', gradeA: 1.8, gradeB: 10.4, gradeC: 24.5, gradeDE: 43.3 },
  { labelEn: 'Phnom Penh', labelKm: 'ភ្នំពេញ', gradeA: 3.1, gradeB: 13.8, gradeC: 27.0, gradeDE: 39.2 },
  { labelEn: 'Siem Reap', labelKm: 'សៀមរាប', gradeA: 1.9, gradeB: 10.8, gradeC: 25.1, gradeDE: 42.6 },
  { labelEn: 'Battambang', labelKm: 'បាត់ដំបង', gradeA: 1.6, gradeB: 9.7, gradeC: 23.8, gradeDE: 44.1 },
  { labelEn: 'Kampong Cham', labelKm: 'កំពង់ចាម', gradeA: 1.3, gradeB: 8.9, gradeC: 22.9, gradeDE: 45.8 },
];

export function generateRandomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = () => chars[Math.floor(Math.random() * chars.length)];
  return `${pick()}${pick()}${pick()}${pick()}-${pick()}${pick()}${pick()}${pick()}`;
}

export function generateShareToken(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const seg = (len: number) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `ds-${seg(4)}-${seg(4)}`;
}
