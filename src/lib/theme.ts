// Colour themes. The choice is kept apart from progress, so a backup never changes how the site looks.
export const THEME_KEY = 'poe2companion.theme';
export const THEMES = [['dark', 'Dark'], ['light', 'Light'], ['device', 'Match device']] as const;
export type Theme = (typeof THEMES)[number][0];
/** Colour of the browser's own bar on a phone. Same as --bg in globals.css. */
export const THEME_COLOR = { dark: '#0d1211', light: '#e6e9e3' };
/** Runs before the page is drawn, so a light page never flashes dark first. */
export const THEME_SCRIPT = `try{const t=localStorage.getItem('${THEME_KEY}');(t=='light'||t=='device'&&matchMedia('(prefers-color-scheme: light)').matches)&&document.documentElement.classList.add('light')}catch(e){}`;
