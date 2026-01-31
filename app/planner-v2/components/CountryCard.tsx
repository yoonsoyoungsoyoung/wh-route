'use client'

interface CountryInfo {
  체류기간: string
  신청방식: string
  모집인원: string
  학업여부: string
  체류지역: string
  비행시간: string
}

interface Country {
  id: string
  name: string
  code: string
  status: string
  maxAge: number
  description: string
  image: string
  info: CountryInfo
}

interface CountryCardProps {
  country: Country
}

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <div className="glass-strong overflow-hidden max-w-md mx-auto">
      {/* 국가 헤더 */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h2 className="text-2xl font-bold mb-1">{country.name}</h2>
            <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              {country.status} 만 {country.maxAge}세
            </span>
          </div>
        </div>
        
        <p className="text-sm muted leading-relaxed">
          {country.description}
        </p>
      </div>

      {/* 국가 이미지 */}
      <div className="px-6">
        <div className="relative w-full h-48 rounded-2xl overflow-hidden glass">
          {/* 이미지 플레이스홀더 */}
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl opacity-50">{country.code}</span>
          </div>
        </div>
      </div>

      {/* 상세 정보 그리드 */}
      <div className="p-6 mt-4">
        <div className="grid grid-cols-3 gap-4 glass rounded-2xl p-4">
          {Object.entries(country.info).map(([key, value]) => (
            <div key={key} className="text-center">
              <div className="label text-[10px] mb-1">{key}</div>
              <div className="text-sm font-medium">{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 소셜 공유 버튼 */}
      <div className="px-6 pb-6 flex gap-3">
        <button className="flex-1 glass rounded-xl py-3 hover:glass-strong transition-all">
          <span className="text-sm">𝕏</span>
        </button>
        <button className="flex-1 glass rounded-xl py-3 hover:glass-strong transition-all">
          <span className="text-sm">b</span>
        </button>
        <button className="flex-1 glass rounded-xl py-3 hover:glass-strong transition-all">
          <span className="text-sm">⊚</span>
        </button>
        <button className="flex-1 glass rounded-xl py-3 hover:glass-strong transition-all">
          <span className="text-sm">신청</span>
        </button>
      </div>

      {/* 루트에 추가하기 버튼 */}
      <div className="px-6 pb-6">
        <button className="pill w-full bg-white text-[var(--bg-0)] py-4 font-semibold hover:scale-[1.02] transition-transform shadow-lg">
          루트에 추가하기
        </button>
      </div>
    </div>
  )
}