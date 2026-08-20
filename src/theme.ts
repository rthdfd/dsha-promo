import type {CSSProperties} from 'react';

export const palette = {
  bg: '#F4F6FA',
  surface: '#F7F8FB',
  card: '#FFFFFF',
  raised: '#EEF1F6',
  inset: '#E3E8F0',
  line: '#E2E6EE',
  lineStrong: '#CDD4E0',
  text: '#1A2230',
  secondary: '#4A5568',
  muted: '#7A8494',
  accent: '#3D6FD4',
  accentDark: '#2E5BB8',
  accentDim: '#E8EEF8',
  ok: '#2F9E64',
  okDim: '#E2F4EA',
  warn: '#C48A1A',
  warnDim: '#F9F0DE',
  err: '#C45A5A',
  dark: '#111720',
  darkRaised: '#18212D',
  darkLine: '#2B3747',
  white: '#FFFFFF',
} as const;

export const fontSans =
  '"Noto Sans CJK SC", "Noto Sans SC", "WenQuanYi Zen Hei", "Microsoft YaHei", sans-serif';
export const fontMono =
  '"JetBrains Mono", "DejaVu Sans Mono", "Liberation Mono", monospace';

export const cardStyle: CSSProperties = {
  background: palette.card,
  border: `1px solid ${palette.line}`,
  borderRadius: 24,
  boxShadow: '0 18px 50px rgba(26, 34, 48, 0.07)',
};
