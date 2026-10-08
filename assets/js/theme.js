// index.html selects the active theme with body[data-theme] and its stylesheet.
// Pages in this set always use the original application design.
export const ACTIVE_THEME = document.body.dataset.theme || 'default';
export const THEME_EXCLUDED_PAGES = new Set([
  'hr-evaluation',
  'hr-evaluation-report',
]);

const serviceImages = {
  default: {
    engineering: new URL('../img/home/service-dock-maintenance.webp', import.meta.url).href,
    mobility: new URL('../img/home/service-dock-mobility.webp', import.meta.url).href,
    hr: new URL('../img/home/service-dock-hr.webp', import.meta.url).href,
  },
  halloween: {
    engineering: new URL('../img/halloween/service-dock-maintenance-halloween.jpg', import.meta.url).href,
    mobility: new URL('../img/halloween/service-dock-mobility-halloween.jpg', import.meta.url).href,
    hr: new URL('../img/halloween/service-dock-hr-halloween.jpg', import.meta.url).href,
  },
};

export function getServiceImage(section) {
  return (serviceImages[ACTIVE_THEME] || serviceImages.default)[section];
}

export function applyThemeForPage(page) {
  const theme = THEME_EXCLUDED_PAGES.has(page) ? '' : ACTIVE_THEME;
  if (theme) {
    document.body.dataset.theme = theme;
  } else {
    delete document.body.dataset.theme;
  }
}
