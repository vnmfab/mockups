// Tiny path router (no extra package needed).
//   /          -> home page (mockup 1)
//   /mockup1   -> mockup 1 (Option A)
//   /mockup2   -> mockup 2 (Option B)
//   /mockup3   -> mockup 3 (Option C)
//   /?current=1 -> original base page without mockup section
// Vite's dev server and `vite preview` already serve index.html for these paths.
// On the live host, add a rewrite of all paths to /index.html (see README).

export const MOCKUP_IDS = [1, 2, 3];

/** 1, 2 or 3 on a mockup route; defaults to 1 for the home page unless ?current is requested. */
export function getMockupId(pathname = typeof window !== 'undefined' ? window.location.pathname : '/') {
  const m = pathname.replace(/\/+$/, '').toLowerCase().match(/^\/mockup-?([123])$/);
  if (m) return Number(m[1]);
  if (typeof window !== 'undefined' && window.location.search.includes('current')) {
    return null;
  }
  return 1;
}
