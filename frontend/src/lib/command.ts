/** Dispatches the global event that opens the site-wide search / command palette. */
export const openCommandMenu = () => window.dispatchEvent(new Event('qev:command'));
