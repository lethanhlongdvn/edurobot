import { loadFont } from '@remotion/google-fonts/BeVietnamPro';

const loaded = loadFont('normal', {
  weights: ['400', '600', '700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
});

export const FONT_FAMILY = `${loaded.fontFamily}, 'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif`;

export const COLORS = {
  primary: '#4F46E5',
  blue: '#2563EB',
  sky: '#0EA5E9',
  orange: '#F97316',
  emerald: '#10B981',
  rose: '#E11D48',
  bgLight: '#EEF2FF',
  navy: '#1E1B4B',
  muted: '#475569',
  white: '#FFFFFF',
  border: '#CBD5E1',
} as const;
