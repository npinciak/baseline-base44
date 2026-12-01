import { demo, newId, lessonsReady, DEMO_USER_ID } from '@/lib/demo/demoStore';

// In-memory stand-in for the entities SDK. Only plain equality filters matter for the demo screens.
const matches = (rec, q = {}) => Object.entries(q || {}).every(([k, v]) => (v && typeof v === 'object') || rec[k] === v);
const sortBy = (rows, sort) => {
  if (typeof sort !== 'string') return rows;
  const desc = sort.startsWith('-');
  const f = sort.replace(/^-/, '');
  return [...rows].sort((a, b) => (a[f] > b[f] ? 1 : a[f] < b[f] ? -1 : 0) * (desc ? -1 : 1));
};

function entityApi(name) {
  const rows = () => (demo().records[name] ||= []);
  const run = (fn) => lessonsReady().then(fn);
  const query = (q, opts, limit) => run(() => {
    const isPage = opts && typeof opts === 'object';
    let items = sortBy(rows().filter((r) => matches(r, q)), isPage ? opts.sort : opts);
    const lim = isPage ? opts.limit : limit;
    if (lim) items = items.slice(0, lim);
    items = items.map((r) => ({ ...r }));
    return isPage ? { items, next_cursor: null, has_more: false } : items;
  });
  const create = (data) => run(() => {
    const rec = { id: newId(), created_date: new Date().toISOString(), created_by_id: DEMO_USER_ID, ...data };
    rows().push(rec);
    return { ...rec };
  });
  return {
    filter: query,
    list: (opts, limit) => query({}, opts, limit),
    get: (id) => run(() => ({ ...rows().find((r) => r.id === id) })),
    create,
    bulkCreate: (list) => Promise.all(list.map(create)),
    update: (id, data) => run(() => {
      const rec = rows().find((r) => r.id === id);
      if (rec) Object.assign(rec, data);
      return { ...rec };
    }),
    delete: (id) => run(() => { demo().records[name] = rows().filter((r) => r.id !== id); return { success: true }; }),
    count: (q) => run(() => rows().filter((r) => matches(r, q)).length),
    subscribe: () => () => {},
  };
}

export const demoEntities = new Proxy({}, { get: (_, name) => (typeof name === 'string' ? entityApi(name) : undefined) });