import { EligibilityStatus } from './types';
/**
* 특정 날짜 기준 만 나이 계산
*/
export const getInternationalAge = (birthDate: string, targetDate: string = new Date().toISOString()): number => {
if (!birthDate) return 0;
const birth = new Date(birthDate);
const target = new Date(targetDate);
let age = target.getFullYear() - birth.getFullYear();
const m = target.getMonth() - birth.getMonth();
if (m < 0 || (m === 0 && target.getDate() < birth.getDate())) {
age--;
}
return age;
};
/**
* 마지막 신청 가능일 추정
*/
export const getLastEligibleDate = (birthDate: string, ageMax: number): string => {
const birth = new Date(birthDate);
const lastDate = new Date(birth.getFullYear() + ageMax + 1, birth.getMonth(), birth.getDate());
lastDate.setDate(lastDate.getDate() - 1);
return lastDate.toISOString().split('T')[0];
};
/**
* 남은 기간 계산 (만 30세 기준 기본)
*/
export const getRemainingTime = (birthDate: string, ageLimit: number = 30) => {
const lastDate = new Date(getLastEligibleDate(birthDate, ageLimit));
const now = new Date();
const diffTime = lastDate.getTime() - now.getTime();
if (diffTime < 0) return { years: 0, months: 0, passed: true };
const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
const years = Math.floor(diffDays / 365);
const months = Math.floor((diffDays % 365) / 30);
return { years, months, passed: false };
};
const exchangeRates: Record<string, number> = {
'AUD': 900,
'CAD': 1000,
'GBP': 1750,
'JPY': 9.2,
'EUR': 1500,
'NZD': 820,
'TWD': 42,
'DKK': 195,
'SEK': 125,
'PLN': 340,
'HKD': 175,
'CZK': 58,
'HUF': 3.8,
'ILS': 360,
'BRL': 260,
'ARS': 1.5,
'CLP': 1.4,
'KRW': 1
};
export const convertToKRW = (wageStr: string): string => {
const match = wageStr.match(/([\d.]+)\s*([A-Z]{3})/);
if (!match) return '정보 없음';
const amount = parseFloat(match[1]);
const currency = match[2];
const rate = exchangeRates[currency] || 1;
const krw = Math.round(amount * rate);
// If the wage is given per month (e.g. 1412 BRL/mo)
const isMonthly = wageStr.toLowerCase().includes('/mo');
return `약 ${krw.toLocaleString()}원${isMonthly ? '/월' : '/시'}`;
};
export const checkEligibility = (birthDate: string, ageMin: number, ageMax: number, targetDate?: string, countryId?: string): EligibilityStatus => {
const age = getInternationalAge(birthDate, targetDate);
if (countryId === 'jp' && age >= 25 && age <= 30) return EligibilityStatus.CHECK;
if (age >= ageMin && age <= ageMax) return EligibilityStatus.PASS;
if (age > ageMax) return EligibilityStatus.FAIL;
return EligibilityStatus.CHECK;
};
export const formatYYYYMM = (dateStr: string) => {
const d = new Date(dateStr);
return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
};
export const formatMoney = (wageStr: string): string => {
    // "23.23 AUD/hr" / "700 EUR/mo" 같은 케이스 대응
    const match = wageStr.match(/([\d.]+)\s*([A-Z]{3})(?:\/(hr|mo))?/i);
    if (!match) return wageStr;
  
    const amount = Number(match[1]);
    const currency = match[2].toUpperCase();
    const unit = match[3]?.toLowerCase(); // 'hr' | 'mo' | undefined
  
    const symbolMap: Record<string, string> = {
      AUD: 'A$',
      CAD: 'C$',
      USD: '$',
      GBP: '£',
      EUR: '€',
      JPY: '¥',
      NZD: 'NZ$',
      TWD: 'NT$',
      DKK: 'kr',
      SEK: 'kr',
      PLN: 'zł',
      HKD: 'HK$',
      CZK: 'Kč',
      HUF: 'Ft',
      ILS: '₪',
      BRL: 'R$',
      ARS: '$',
      CLP: '$',
      KRW: '₩',
    };
  
    const symbol = symbolMap[currency] ?? currency;
    const suffix = unit === 'mo' ? '/월' : unit === 'hr' ? '/시' : '';
  
    return `${symbol}${amount.toLocaleString()}${suffix}`;
  };
  