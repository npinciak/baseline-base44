import { base44 } from '@/api/base44Client';
import { demo, resetDemoStore } from '@/lib/demo/demoStore';
import { demoEntities } from '@/lib/demo/demoEntities';
import { demoInvoke, blocked } from '@/lib/demo/demoFunctions';

// While the demo is open, the app's data client is swapped for an in-memory sample version.
// Nothing falls through to real data except the read-only lesson content.
let original = null;
export const isDemoMode = () => original !== null;

const demoAuth = {
  me: async () => ({ ...demo().user }),
  updateMe: async (data) => Object.assign(demo().user, data),
  isAuthenticated: async () => true,
  logout: () => { window.location.href = '/'; },
  redirectToLogin: () => { window.location.href = '/login'; },
};

const demoIntegrations = new Proxy({}, {
  get: (_, pkg) => (pkg === 'custom'
    ? { call: async () => ({ success: true, status_code: 200, data: { results: [] } }) }
    : new Proxy({}, { get: () => async () => blocked('This feature is turned off in the demo.') })),
});

export function enableDemoMode() {
  if (original) return;
  const { auth, entities, functions, integrations, analytics } = base44;
  original = { auth, entities, functions, integrations, analytics };
  resetDemoStore(() => functions.invoke('getPayloadLessons', { demo: true }));
  Object.assign(base44, {
    auth: demoAuth,
    entities: demoEntities,
    functions: { invoke: demoInvoke },
    integrations: demoIntegrations,
    analytics: { track: () => {} },
  });
}

export function disableDemoMode() {
  if (!original) return;
  Object.assign(base44, original);
  original = null;
}