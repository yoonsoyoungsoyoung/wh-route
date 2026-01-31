'use client'

import { useState } from 'react'

export default function RouteDrawer() {
  const [isOpen, setIsOpen] = useState(false)

  // 예시 여행 경로 데이터
  const routes = [
    {
      id: 1,
      country: '호주',
      code: 'AU',
      duration: '1년 체류',
      dates: '2026년 2월 ~ 2027년 2월'
    },
    {
      id: 2,
      country: '일본',
      code: 'JP',
      duration: '1년 체류',
      dates: '2027년 2월 ~ 2028년 2월'
    }
  ]

  return (
    <>
      {/* 하단 고정 버튼 */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="pill bg-white text-[var(--bg-0)] px-6 py-4 font-semibold shadow-2xl hover:scale-[1.05] transition-transform flex items-center gap-2"
        >
          <span className="text-xl">☰</span>
          <span>루트 만들기</span>
        </button>
      </div>

      {/* 드로어 오버레이 */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          {/* 드로어 패널 */}
          <div 
            className="fixed right-0 top-0 bottom-0 w-full max-w-md glass-strong shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            style={{ borderRadius: '0' }}
          >
            {/* 드로어 헤더 */}
            <div className="sticky top-0 glass-strong border-b border-[var(--border)] px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">나의 여정 경로</h2>
                <p className="label mt-1">Route Builder</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[var(--text-1)] hover:text-[var(--text-0)] text-2xl transition-colors"
              >
                ×
              </button>
            </div>

            {/* 드로어 컨텐츠 */}
            <div className="p-6">
              {/* 경로 목록 */}
              <div className="space-y-4 mb-6">
                {routes.map((route, index) => (
                  <div 
                    key={route.id}
                    className="glass rounded-2xl p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-full glass-strong flex items-center justify-center text-xs font-bold"
                        >
                          {route.code}
                        </div>
                        <div>
                          <h3 className="font-medium">{route.country}</h3>
                          <p className="text-xs" style={{ color: 'var(--accent)' }}>{route.duration}</p>
                        </div>
                      </div>
                      <button className="muted hover:text-red-400 transition-colors">
                        ×
                      </button>
                    </div>
                    <div className="mt-3 pt-3 border-t border-[var(--border)]">
                      <p className="text-xs muted">{route.dates}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 구분선 */}
              {routes.length > 0 && (
                <div className="flex items-center gap-2 my-6">
                  <div className="flex-1 h-px bg-[var(--border)]"></div>
                  <button className="text-2xl muted hover:text-[var(--text-0)] transition-colors">
                    +
                  </button>
                  <div className="flex-1 h-px bg-[var(--border)]"></div>
                </div>
              )}

              {/* 빈 상태 */}
              {routes.length === 0 && (
                <div className="text-center py-12">
                  <p className="muted mb-2">아직 추가된 경로가 없습니다</p>
                  <p className="text-sm" style={{ color: 'var(--text-2)' }}>
                    지도에서 국가를 선택하여 추가해보세요
                  </p>
                </div>
              )}

              {/* 하단 버튼 */}
              <div className="sticky bottom-0 pt-4">
                <button className="pill w-full bg-white text-[var(--bg-0)] py-4 font-semibold hover:scale-[1.02] transition-transform shadow-lg">
                  여정 리포트 만들기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}