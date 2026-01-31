'use client'

import { useState } from 'react'

interface Country {
  id: string
  name: string
  code: string
  status: string
}

interface WorldMapProps {
  countries: Country[]
}

export default function WorldMap({ countries }: WorldMapProps) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)

  // 국가별 위치 (대략적인 위치)
  const countryPositions: Record<string, { x: number; y: number }> = {
    'AU': { x: 75, y: 70 }, // 호주
    'NZ': { x: 85, y: 80 }, // 뉴질랜드
    'JP': { x: 82, y: 35 }, // 일본
    'FR': { x: 45, y: 30 }, // 프랑스
    'ES': { x: 42, y: 35 }, // 스페인
    'PT': { x: 38, y: 35 }, // 포르투갈
    'DK': { x: 46, y: 22 }, // 덴마크
    'IL': { x: 52, y: 38 }, // 이스라엘
  }

  return (
    <div className="relative w-full h-[600px]">
      {/* 지도 배경 */}
      <div className="absolute inset-0 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* 간단한 세계 지도 윤곽 */}
          <path
            d="M 10,50 Q 30,30 50,50 T 90,50"
            fill="none"
            stroke="var(--border)"
            strokeWidth="0.2"
          />
          {/* 대륙 표시 */}
          <ellipse cx="45" cy="30" rx="15" ry="12" fill="var(--surface)" stroke="var(--border)" />
          <ellipse cx="78" cy="50" rx="12" ry="15" fill="var(--surface)" stroke="var(--border)" />
          <ellipse cx="20" cy="50" rx="10" ry="15" fill="var(--surface)" stroke="var(--border)" />
        </svg>
      </div>

      {/* 국가 마커 */}
      {countries.map((country) => {
        const pos = countryPositions[country.code] || { x: 50, y: 50 }
        const isSelected = selectedCountry === country.id

        return (
          <div
            key={country.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onClick={() => setSelectedCountry(country.id)}
          >
            {/* 국기 원형 */}
            <div className={`relative ${isSelected ? 'scale-125' : 'scale-100'} transition-transform duration-300`}>
              <div className="w-12 h-12 rounded-full glass-strong flex items-center justify-center hover:scale-110 transition-transform">
                <span className="text-xs font-bold">{country.code}</span>
              </div>
              
              {/* 연결선 */}
              {isSelected && (
                <div className="absolute top-1/2 left-1/2 w-px h-24 bg-gradient-to-b from-[var(--accent)] to-transparent -translate-x-1/2 -z-10"></div>
              )}
              
              {/* 펄스 효과 */}
              {country.status === '가능' && (
                <div 
                  className="absolute inset-0 rounded-full animate-ping opacity-20"
                  style={{ background: 'var(--accent)' }}
                ></div>
              )}
            </div>

            {/* 국가 이름 툴팁 */}
            {isSelected && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 glass pill px-3 py-1 text-xs whitespace-nowrap">
                {country.name}
              </div>
            )}
          </div>
        )
      })}

      {/* 범례 */}
      <div className="absolute bottom-8 left-8 glass pill flex gap-4 text-xs px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="muted">불가</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500"></div>
          <span className="muted">확인</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ background: 'var(--accent)' }}></div>
          <span className="muted">가능</span>
        </div>
      </div>

      {/* 줌 컨트롤 */}
      <div className="absolute bottom-8 right-8 flex flex-col gap-2">
        <button className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:glass-strong transition">
          <span className="text-xl">+</span>
        </button>
        <button className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:glass-strong transition">
          <span className="text-xl">−</span>
        </button>
      </div>
    </div>
  )
}