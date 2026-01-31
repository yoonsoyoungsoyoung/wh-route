'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import WorldMap from '@/components/WorldMap'
import CountryCard from '@/components/CountryCard'
import RouteDrawer from '@/components/RouteDrawer'

function MapContent() {
  const searchParams = useSearchParams()
  const year = searchParams.get('year')
  const month = searchParams.get('month')
  const day = searchParams.get('day')

  // 나이 계산
  const calculateAge = () => {
    if (!year || !month || !day) return 0
    const birthDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  const age = calculateAge()

  // 예시 국가 데이터
  const eligibleCountries = [
    {
      id: 'AU',
      name: '호주',
      code: 'AU',
      status: '가능',
      maxAge: 30,
      description: '가장 많은 한국인이 찾는 국가. 높은 시급과 체계적인 비자 제도로 장기 체류 가능.',
      image: '/mock/wh-draft1.png',
      info: {
        체류기간: '3년',
        신청방식: '상시',
        모집인원: '제한 없음',
        학업여부: '모집 인원',
        체류지역: '제한 없음',
        비행시간: '10h'
      }
    }
  ]

  return (
    <main className="min-h-screen">
      {/* 헤더 */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">28개국 가능</h1>
            <p className="text-sm muted">
              만 {age}세, <span style={{ color: 'var(--accent)' }}>10년 2개월 남음</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm muted">{year}년 {month}월 {day}일</p>
            <button className="text-sm muted hover:text-[var(--text-0)] mt-1 transition-colors">
              정보 수정
            </button>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <div className="pt-24 pb-20">
        {/* 지도 */}
        <div className="relative">
          <WorldMap countries={eligibleCountries} />
        </div>

        {/* 국가 카드 */}
        <div className="px-6 mt-8">
          <CountryCard country={eligibleCountries[0]} />
        </div>
      </div>

      {/* 하단 경로 빌더 버튼 */}
      <RouteDrawer />
    </main>
  )
}

export default function MapPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass pill px-8 py-4">로딩 중...</div>
      </div>
    }>
      <MapContent />
    </Suspense>
  )
}