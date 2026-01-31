'use client';

import React, { useMemo, useState } from 'react';
import whPrograms from '@/data/wh-programs.json';
import { DataShape } from './components/types';
import { usePlannerModel } from './components/use-planner-model';
import { MapZoom } from './components/map-zoom';
import { RouteRail } from './components/route-rail';
import { BoardingCard } from './components/boarding-card';
import { CountryDrawer } from './components/country-drawer';
import { BirthInput } from './components/birth-input';

export default function PlannerPage() {
  const data = whPrograms as DataShape;

  const [nationality] = useState<string | null>('KR');
  const [birthISO, setBirthISO] = useState<string | null>(null);
  const [targetAge, setTargetAge] = useState<30 | 35>(35);
  const [onlyEligible] = useState(true);
  const [applyTypeFilter] = useState<'all' | 'always' | 'embassy_notice' | 'immigration_notice' | 'border_notice' | 'lottery'>('all');

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [routeIds, setRouteIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const model = usePlannerModel({
    data,
    nationality,
    birthISO,
    onlyEligible,
    applyTypeFilter,
  });

  const hoverSelect = {
    selectedId,
    hoveredId,
    onHover: (id: string | null) => setHoveredId(id),
    onSelect: (id: string) => {
      setSelectedId(id);
    },
  };

  const routeSteps = useMemo(
    () =>
      routeIds
        .map((id) => model.items.find((x) => x.country.id === id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x))
        .map((x) => ({ country: x.country, program: x.program })),
    [routeIds, model.items]
  );

  const showIneligibleUnder = model.isUnder18;
  const showIneligibleOver = model.isOver35;

  const hasCoreInput = nationality && birthISO && model.age != null;

  const eligibleCountries = useMemo(
    () => model.items.filter((x) => x.status === 'eligible').map((x) => x.country),
    [model.items]
  );

  const lastDeadline =
    targetAge === 30 ? model.lastAge30Deadline30ISO : model.lastAge30Deadline35ISO;

  function handleAddToRoute(id: string) {
    setRouteIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function handleRemoveFromRoute(id: string) {
    setRouteIds((prev) => prev.filter((x) => x !== id));
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <main className="flex-1 pb-20 pt-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4">
          <BirthInput
            value={birthISO}
            onChange={setBirthISO}
            targetAge={targetAge}
            onChangeTargetAge={setTargetAge}
          />

          <div className="mt-4 flex w-full flex-col items-center gap-6">
            <BoardingCard
              age={model.age}
              eligibleCountries={eligibleCountries}
              targetAge={targetAge}
              lastDeadlineISO={lastDeadline}
              onClickPrimary={() => {
                if (eligibleCountries[0]) {
                  handleAddToRoute(eligibleCountries[0].id);
                }
              }}
              onToggleList={() => setDrawerOpen(true)}
            />

            <div className="w-full max-w-5xl">
              <MapZoom
                markers={model.items.map((x) => ({
                  country: x.country,
                  status: x.status,
                }))}
                onAddToRoute={handleAddToRoute}
              />
            </div>
          </div>
        </div>
      </main>

      <RouteRail
        steps={routeSteps}
        birthISO={birthISO}
        atISO={model.atISO}
        onAddStepById={handleAddToRoute}
        onRemoveStepById={handleRemoveFromRoute}
      />

      <CountryDrawer
        open={drawerOpen}
        items={model.items}
        onClose={() => setDrawerOpen(false)}
      />

      <footer className="border-t border-slate-800/80 bg-slate-950/95 px-4 py-3 text-center text-[11px] text-slate-500">
        여러분의 해외생활을 응원합니다 — 소영
      </footer>
    </div>
  );
}


