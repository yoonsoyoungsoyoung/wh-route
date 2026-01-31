import whPrograms from '@/data/wh-programs.json';

export type ApplyType = 'always' | 'embassy_notice' | 'immigration_notice' | 'border_notice' | 'lottery';

export type StudyLimitType = 'none' | 'max_months' | 'conditional' | 'check_official';

export type StudyLimit =
  | { type: 'none' }
  | { type: 'conditional' }
  | { type: 'check_official' }
  | { type: 'max_months'; months: number };

export type Program = {
  nationality: string;
  ageMin: number;
  ageMax: number;
  applyType: ApplyType;
  studyLimit: StudyLimit & { type: StudyLimitType };
  maxStayMonths: number;
  officialLinks: { overview: string; apply: string };
  updatedAt: string;
};

export type Country = {
  id: string;
  countryNameKo: string;
  countryNameEn: string;
  countryCode: string;
  pin: { x: number; y: number };
  programs: Program[];
};

export type DataShape = typeof whPrograms & {
  countries: Country[];
};

export type EligibilityStatus = 'eligible' | 'ineligible' | 'unknown';

export const NATIONALITIES = [
  { code: 'KR', label: '대한민국' },
  { code: 'JP', label: '일본' },
  { code: 'TW', label: '대만' },
  { code: 'HK', label: '홍콩' },
  { code: 'US', label: '미국' },
  { code: 'CA', label: '캐나다' },
  { code: 'UK', label: '영국' },
  { code: 'IE', label: '아일랜드' },
  { code: 'FR', label: '프랑스' },
  { code: 'DE', label: '독일' },
  { code: 'ES', label: '스페인' },
  { code: 'IT', label: '이탈리아' },
  { code: 'AU', label: '호주' },
  { code: 'NZ', label: '뉴질랜드' },
] as const;

