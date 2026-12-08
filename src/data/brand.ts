export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  band: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  latinSubline: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lia',
  persianName: 'لیا',
  latinName: 'LIA',
  latinSubline: "WOMEN'S FASHION",
  domainTitle: 'فروشگاه پوشاک زنانه و دخترانه',
  slogan: 'استایل خاص تو، با حس خوب لیا',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لیا (LIA Online Shop) — فروش آنلاین انواع پوشاک زنانه و دخترانه با تمرکز بر لباس‌های خاص، ترند، استایل‌های دخترانه، فانتزی و روزمره برای ایجاد حس خوب و جذابیت در استایل شخصی.',
  previewNotice: 'پیش‌نمایش طراحی فروشگاه لیا؛ مدل‌ها، قیمت‌ها و شرایط سفارش نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/768615042_18078954095409403_7538009802020546165_n_759cd85c.jpg`,
  palette: {
    primary: '#a85363',
    primaryHover: '#924150',
    primarySoft: 'rgba(168, 83, 99, 0.11)',
    secondary: '#8f654d',
    background: '#fdfaf8',
    surface: '#ffffff',
    surfaceAlt: '#f8ede9',
    band: '#f6e8e3',
    text: '#352325',
    muted: '#755d60',
    border: '#ead7d0',
    dark: '#3d282b',
    darkElevated: '#4f3538',
  },
  searchKeywords: [
    'پیراهن میدی',
    'کاردیگان بافت',
    'شومیز پاپیونی',
    'ست کژوال لینن',
    'کت جین دخترانه',
    'کیف پاپیون‌دار',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-band', palette.band);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
