'use client'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { UserProfile } from '../types'

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void
  initialData?: UserProfile | null
  onClose?: () => void
}

function splitBirth(iso?: string) {
  if (!iso) return { y: '', m: '', d: '' }
  const [y, m, d] = iso.split('-')
  return { y: y ?? '', m: m ?? '', d: d ?? '' }
}

 const W = 1280
  const H = 720
  const CENTER = { x: W / 2, y: H / 2 }
  const KOREA_COORDS: [number, number] = [127.0, 37.5]

  
  // WorldMap에서 쓰는 project와 동일해야 "좌표"가 동일해짐
  const project = (coords: [number, number]) => {
    const [lon, lat] = coords
    const X_OFFSET = -40
    const Y_OFFSET = 130
  
    const x = (lon + 180) * (W / 360) + X_OFFSET
    const latRad = (lat * Math.PI) / 180
    const miller = 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * latRad))
    const y = (H / 2) - (miller * (H / 4.6)) + Y_OFFSET
    return { x, y }
    }

    const koreaPos = project(KOREA_COORDS)
    const panX = CENTER.x - koreaPos.x
    const panY = 0

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, initialData, onClose }) => {
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [day, setDay] = useState('')

 
  // ✅ 사용자가 입력 중일 때 initialData로 덮어씌우지 않게(선택)
  const hydratedRef = useRef(false)

  useEffect(() => {
    if (!initialData?.birthDate) return

    // 모달을 닫았다가 다시 열 때(컴포넌트가 새로 mount되면) hydratedRef는 다시 false가 되니까
    // 그때도 정상적으로 initialData로 채워짐.
    if (hydratedRef.current) return

    const { y, m, d } = splitBirth(initialData.birthDate)
    setYear(y)
    setMonth(m)
    setDay(d)

    hydratedRef.current = true
  }, [initialData?.birthDate])

  // 만약 "초기값이 바뀌면(다른 유저/다른 프로필)" 다시 채우고 싶으면
  // 위 hydratedRef 로직 대신 아래처럼:
  // useEffect(() => {
  //   const { y, m, d } = splitBirth(initialData?.birthDate)
  //   setYear(y); setMonth(m); setDay(d)
  // }, [initialData?.birthDate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!year || !month || !day) return

    const formattedDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    onComplete({
      birthDate: formattedDate,
      nationality: initialData?.nationality ?? '대한민국',
    })
  }

  const isInvalid = !year || !month || !day
 
  
  


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] grid place-items-center bg-[#1D1D1D] overflow-hidden"
    >
      {/* ===== Outer (screen) background: visible world map + vignette ===== */}
          
          
          <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#1D1D1D]">
                      <svg
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full block"
              >
                <defs>
                  <pattern
                    id="onboardingMapPattern"
                    patternUnits="userSpaceOnUse"
                    width={W}
                    height={H}
                    patternTransform={`translate(${panX}, ${panY})`}
                  >
                    <image
                      href="/maps/world-dark-flat.svg"
                      x="0"
                      y="0"
                      width={W}
                      height={H}
                      preserveAspectRatio="none"
                    />
                  </pattern>
                </defs>

                <rect x="0" y="0" width={W} height={H} fill="url(#onboardingMapPattern)" opacity="0.95" />
                </svg>
      {/* <img
        src="/maps/world-dark-flat.svg"
        alt=""
        draggable={false}
        className="w-screen h-screen object-cover opacity-[0.95]"
      /> */}
    </div>

      {/* ===== Center card (like the mock) ===== */}
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.12 }}
        className="
           relative w-[min(1100px,calc(100vw-2rem))] h-[min(640px,calc(100vh-2rem))]
            rounded-[2.5rem] overflow-hidden
            border border-black/12
            backdrop-blur-[15px] backdrop-saturate-150 backdrop-brightness-125 backdrop-contrast-125
            shadow-[0_40px_120px_rgba(0,0,0,0.75)]
        "
      >
        {/* Card background map */}
        {/* <div className="absolute inset-0 pointer-events-none">
          <img
            src="/maps/world-dark-flat.svg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover scale-[1.15] blur-[4px]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0)_55%)]" />
        </div> */}

        {/* Card overlays (NO map, only tone) */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,rgba(255,255,255,0.07)_0%,rgba(0,0,0,0)_55%)]" />
        </div>

        {/* tiny chrome dots (optional, mock 느낌) */}
        {/* <div className="absolute left-7 bottom-7 flex gap-1.5 opacity-25 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-white/90" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
        </div> */}

        {/* Content */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center px-8 md:px-10">
          {/* top-left label like the mock */}
          <div className="absolute top-7 left-7 flex items-center gap-2 text-white/60">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.12)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.14em]">WH_Route</span>
          </div>

          <h1 className="text-4xl md:text-4xl font-black mb-4 tracking-tight text-white">
            나의 워킹홀리데이 여정
          </h1>
          <p className="text-[14px] md:text-[14px] font-bold text-white/40 mb-16 md:mb-20 leading-relaxed">
            현재 나이로 갈 수 있는 나라를 찾아보세요
          </p>

          <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-6 w-full">
              <span className="text-[12px] font-black opacity-30 uppercase tracking-widest text-white">
                생년월일
              </span>
              <div className="flex gap-3 md:gap-4 w-full justify-center">
                <InputBox value={year} onChange={setYear} placeholder="연도" />
                <InputBox value={month} onChange={setMonth} placeholder="월" />
                <InputBox value={day} onChange={setDay} placeholder="일" />
              </div>
            </div>

            <motion.button
              whileHover={!isInvalid ? { scale: 1.02 } : {}}
              whileTap={!isInvalid ? { scale: 0.98 } : {}}
              type="submit"
              disabled={isInvalid}
              className="
                w-full max-w-xs py-5 md:py-6 rounded-[2rem]
                bg-white text-black font-black text-sm md:text-base
                shadow-[0_20px_50px_rgba(255,255,255,0.10)]
                transition-all disabled:opacity-20 mt-4 cursor-pointer
              "
            >
              나라 찾기
            </motion.button>
          </form>

          {/* footer stays inside the card */}
          <p className="absolute bottom-10 text-[11px] font-black opacity-20 tracking-tighter text-white">
            여러분의 해외 생활을 응원합니다 - 소영
          </p>
        </div>
        {onClose && (
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 text-white/60 hover:text-white"
        >
          닫기
        </button>
      )}
      </motion.div>
    </motion.div>
  )
}

const InputBox = ({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
}) => (
  <input
    type="text"
    inputMode="numeric"
    pattern="[0-9]*"
    value={value}
    onChange={(e) => {
      const val = e.target.value.replace(/[^0-9]/g, '')
      if (placeholder === '연도' && val.length > 4) return
      if (placeholder !== '연도' && val.length > 2) return
      onChange(val)
    }}
    placeholder={placeholder}
    className="
      flex-1 max-w-[100px] md:max-w-[120px]
      bg-white/5 border border-white/10 rounded-2xl
      py-5 px-2 text-center text-lg md:text-2xl
      font-black text-white placeholder:text-white/10
      outline-none focus:ring-1 focus:ring-white/30 transition-all
    "
  />
)

export default Onboarding
