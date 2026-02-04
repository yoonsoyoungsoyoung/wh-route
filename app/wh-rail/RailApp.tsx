
import React, { useState, useMemo, useEffect } from 'react';
import { UserProfile, CountryData, RouteStep, EligibilityStatus } from './types';
import { COUNTRIES } from './constants';
import { getInternationalAge, getRemainingTime } from './utils';
import { motion, AnimatePresence } from 'framer-motion';

import Onboarding from './components/Onboarding';
import WorldMap from './components/WorldMap';
import RouteRail from './components/RouteRail';
import CountryDetailOverlay from './components/CountryDetailOverlay';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [planA, setPlanA] = useState<RouteStep[]>([]);
  const [isRoutePanelOpen, setIsRoutePanelOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const currentAge = useMemo(() => user ? getInternationalAge(user.birthDate) : 0, [user]);
  const remaining = useMemo(() => user ? getRemainingTime(user.birthDate, 30) : { years: 0, months: 0, passed: true }, [user]);

  const addToRoute = (country: CountryData) => {
    const newStep: RouteStep = {
      id: Math.random().toString(36).substr(2, 9),
      countryId: country.id,
      durationMonths: country.maxStayYears * 12,
      startDate: new Date().toISOString(),
    };
    setPlanA([...planA, newStep]);
    setSelectedCountry(null);
    setIsRoutePanelOpen(true);
  };

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.min(Math.max(prev + delta, 0.5), 5));
  };

  const birthLabel = useMemo(() => {
    if (!user?.birthDate) return '생년월일 미입력'
    const [y, m, d] = user.birthDate.split('-')
    return `${y}.${m}.${d}`
  }, [user?.birthDate])


  const formattedDate = useMemo(() => {
    return `${currentTime.getFullYear()}년 ${currentTime.getMonth() + 1}월 ${currentTime.getDate()}일`;
  }, [currentTime]);

  const eligibleCount = useMemo(() => {
    if (!user) return 0;
    return COUNTRIES.filter(c => {
      const age = getInternationalAge(user.birthDate);
      return age >= c.ageMin && age <= c.ageMax;
    }).length;
  }, [user]);

  return (
    <div className="h-screen w-screen bg-[#0a0a0a] text-white relative overflow-hidden flex flex-col antialiased">
      <AnimatePresence>
        {(!user || isEditingProfile) && (
          <Onboarding 
            onComplete={(profile) => { setUser(profile); setIsEditingProfile(false); }} 
            initialData={user} 
            onClose={isEditingProfile ? () => setIsEditingProfile(false) : undefined} 
          />
        )}
      </AnimatePresence>

      {/* Global Header */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 md:px-10 py-6 md:py-8 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-1">{eligibleCount}개국 가능</h1>
          <p className="text-[10px] md:text-xs font-bold text-white/50">
            만 {currentAge}세 <span className="text-emerald-500 ml-2 font-bold">{remaining.passed ? '나이 제한 도달' : `${remaining.years}년 ${remaining.months}개월 남음`}</span>
          </p>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 top-8 md:top-4 hidden sm:flex flex-col items-center">
          <span className="text-[10px] md:text-[11px] font-bold  opacity-80 uppercase text-white/50">WH_Route</span>
        </div>

        <div className="flex flex-col items-end pointer-events-auto">
          <div className="text-[11px] md:text-[13px]  text-white/40 mb-3">
            생년월일 {birthLabel}
          </div>
          <button 
            onClick={() => setIsEditingProfile(true)}
            className="px-5 md:px-6 py-2 md:py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-[9px] md:text-[11px] font-black backdrop-blur-md transition-all border border-white/5 text-white/70 shadow-sm"
          >
            정보 수정
          </button>
        </div>
      </header>

      {/* Map Content */}
      <main className="flex-1 w-full h-full cursor-grab active:cursor-grabbing">
        <WorldMap 
          userBirthDate={user?.birthDate || ''}
          onSelect={setSelectedCountry}
          selectedId={selectedCountry?.id}
          zoom={zoom}
        />
      </main>

      {/* Country Detail Overlay */}
      <AnimatePresence mode="wait">
        {selectedCountry && (
          <CountryDetailOverlay 
            key={selectedCountry.id}
            country={selectedCountry}
            userBirthDate={user?.birthDate || ''}
            onClose={() => setSelectedCountry(null)}
            onAdd={() => addToRoute(selectedCountry)}
          />
        )}
      </AnimatePresence>

      {/* Right Sidebar Drawer: Route Builder */}
      <AnimatePresence>
        {isRoutePanelOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRoutePanelOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md z-[120] bg-[#0d0d0d] border-l border-white/10 shadow-[-40px_0_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-[#111111]">
                <div>
                  <h2 className="text-2xl font-black tracking-tighter">나의 여정 경로</h2>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">Route Builder Rail</p>
                </div>
                <button 
                  onClick={() => setIsRoutePanelOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40"
                >✕</button>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar">
                <RouteRail 
                  steps={planA}
                  onUpdate={setPlanA}
                  userBirthDate={user?.birthDate || ''}
                />
              </div>
              <div className="p-8 bg-[#111111] border-t border-white/5">
                <button className="w-full py-5 rounded-2xl bg-white text-black font-black text-sm shadow-2xl active:scale-95 transition-all">
                  여정 리포트 생성
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer Controls & Brand Text */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 md:p-10 flex justify-between items-end pointer-events-none z-40">
        <div className="flex flex-col gap-4 md:gap-6 pointer-events-auto">
          {/* Zoom Controls */}
          <div className="flex gap-2 bg-black/40 backdrop-blur-2xl p-2 rounded-2xl border border-white/5 shadow-2xl">
            <button onClick={() => handleZoom(-0.2)} className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center hover:bg-white/10 rounded-xl transition-all font-bold text-white/60 hover:text-white">−</button>
            <div className="w-[1px] h-5 md:h-6 bg-white/10 my-auto"></div>
            <button onClick={() => handleZoom(0.2)} className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center hover:bg-white/10 rounded-xl transition-all font-bold text-white/60 hover:text-white">+</button>
          </div>
        </div>

        {/* Brand Text: Fixed Bottom Center */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-3 flex flex-col items-center pointer-events-none">
          <p className="text-[11px] md:text-[11px]  opacity-40 uppercase text-white">여러분의 해외 생활을 응원합니다 - 트리오리</p>
        </div>

        {/* Route Builder Trigger with Added Country Preview */}
        <div className="pointer-events-auto flex flex-col items-center relative">
          <AnimatePresence>
            {planA.length > 0 && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute -top-16 flex -space-x-3 mb-2"
              >
                {planA.slice(-3).reverse().map((step, i) => (
                  <motion.div
                    key={step.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 shadow-2xl flex items-center justify-center text-xl z-[i]"
                    style={{ zIndex: 10 - i }}
                  >
                    {COUNTRIES.find(c => c.id === step.countryId)?.emoji}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsRoutePanelOpen(true)}
            className="group flex flex-col items-center gap-2 md:gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-8 md:px-12 py-5 md:py-7 rounded-[2.5rem] md:rounded-[3rem] backdrop-blur-3xl transition-all shadow-[0_30px_60px_rgba(0,0,0,0.6)] active:scale-95"
          >
            {/* <div className="text-xl md:text-2xl opacity-60 group-hover:scale-125 group-hover:opacity-100 transition-all duration-500">🛤️</div> */}
            <span className="text-[13px] md:text-[12px] font-black text-white/80">루트 만들기</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
