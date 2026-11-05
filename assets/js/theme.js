import { applyScheduledTheme, DEFAULT_THEME } from './theme-schedule.js';

// index.html selects the requested theme. The schedule decides whether it is active today.
// Pages in this set always use the original application design.
export const REQUESTED_THEME = document.body.dataset.themeRequested || document.body.dataset.theme || DEFAULT_THEME;
const THEME_PREVIEW_OPTIONS = new Set([DEFAULT_THEME, 'loy-krathong']);
const previewThemeParam = new URLSearchParams(window.location.search).get('theme-preview');
export const PREVIEW_THEME = THEME_PREVIEW_OPTIONS.has(previewThemeParam) ? previewThemeParam : null;

function applyPreviewTheme(theme) {
  document.body.dataset.themeRequested = REQUESTED_THEME;
  document.body.dataset.themeActive = theme;
  document.body.dataset.themePreview = theme;
  if (theme === DEFAULT_THEME) {
    delete document.body.dataset.theme;
  } else {
    document.body.dataset.theme = theme;
  }
  return theme;
}

export const ACTIVE_THEME = PREVIEW_THEME
  ? applyPreviewTheme(PREVIEW_THEME)
  : applyScheduledTheme(document.body, REQUESTED_THEME);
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
  'loy-krathong': {
    engineering: new URL('../img/loy-krathong/service-engineering-isometric-clean.png', import.meta.url).href,
    mobility: new URL('../img/loy-krathong/service-mobility-isometric-clean.png', import.meta.url).href,
    hr: new URL('../img/loy-krathong/service-hr-isometric.png', import.meta.url).href,
  },
};

const loginBackgrounds = {
  default: new URL('../img/login/mini-harbor.webp', import.meta.url).href,
  'loy-krathong': new URL('../img/loy-krathong/hero-water-v2.png', import.meta.url).href,
};

function applyThemeAssets() {
  const loginBackdrop = document.querySelector('.harbor-backdrop');
  if (loginBackdrop) {
    loginBackdrop.src = loginBackgrounds[ACTIVE_THEME] || loginBackgrounds.default;
  }
}

applyThemeAssets();

function mountThemePreviewSwitcher() {
  if (!PREVIEW_THEME || document.getElementById('theme-preview-switcher')) return;

  const switcher = document.createElement('aside');
  switcher.id = 'theme-preview-switcher';
  switcher.className = 'theme-preview-switcher';
  switcher.setAttribute('aria-label', 'สลับตัวอย่างธีม');
  switcher.innerHTML = `
    <span class="theme-preview-switcher__label">ดูธีม</span>
    <div class="theme-preview-switcher__options" role="group" aria-label="เลือกธีมตัวอย่าง">
      <button type="button" data-preview-theme="default">มาตรฐาน</button>
      <button type="button" data-preview-theme="loy-krathong">ลอยกระทง</button>
    </div>
    <a href="${window.location.pathname}${window.location.hash}" title="กลับไปใช้โหมดตามกำหนดเวลา">อัตโนมัติ</a>
  `;

  switcher.querySelectorAll('[data-preview-theme]').forEach((button) => {
    const isActive = button.dataset.previewTheme === PREVIEW_THEME;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('theme-preview', button.dataset.previewTheme);
      window.location.assign(url);
    });
  });

  document.body.appendChild(switcher);
}

mountThemePreviewSwitcher();

export function getServiceImage(section) {
  return (serviceImages[ACTIVE_THEME] || serviceImages.default)[section];
}

export function applyThemeForPage(page) {
  const theme = THEME_EXCLUDED_PAGES.has(page) ? DEFAULT_THEME : ACTIVE_THEME;
  if (theme !== DEFAULT_THEME) {
    document.body.dataset.theme = theme;
  } else {
    delete document.body.dataset.theme;
  }
}
