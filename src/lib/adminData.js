import { adminApi } from './api.js';

/** Dashboard counters used by the sidebar badges on every admin page. Resolves to null if the API is unreachable. */
export const loadStats = () => adminApi('/stats').catch(() => null);

/** Badge labels in sidebar order: orders, live engraving, champagne cart, enquiries. Zero hides the badge. */
export const navBadges = (st) =>
  st ? [st.ordersToHandle, st.awaitingEngraving, st.awaitingChampagne, st.unreadEnquiries].map((n) => (n ? String(n) : '')) : ['', '', '', ''];
