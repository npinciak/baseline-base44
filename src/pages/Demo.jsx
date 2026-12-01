import { useEffect, useState } from 'react';
import { MemoryRouter, UNSAFE_LocationContext, UNSAFE_RouteContext } from 'react-router-dom';
import DemoShell from '@/components/demo/DemoShell';
import { enableDemoMode, disableDemoMode } from '@/lib/demo/demoMode';

const EMPTY_ROUTE = { outlet: null, matches: [], isDataRoute: false };

/**
 * Public demo: the real app runs inside its own in-memory router, so every in-app link
 * (/dashboard, /money, /lesson/...) stays inside the demo and never reaches real pages or data.
 */
export default function Demo() {
  useState(() => enableDemoMode());
  useEffect(() => {
    enableDemoMode();
    return () => disableDemoMode();
  }, []);

  return (
    <UNSAFE_LocationContext.Provider value={null}>
      <UNSAFE_RouteContext.Provider value={EMPTY_ROUTE}>
        <MemoryRouter initialEntries={['/dashboard']}>
          <DemoShell />
        </MemoryRouter>
      </UNSAFE_RouteContext.Provider>
    </UNSAFE_LocationContext.Provider>
  );
}