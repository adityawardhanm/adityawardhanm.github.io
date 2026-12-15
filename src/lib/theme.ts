export interface PageTheme {
  background: string;
  surface: string;
  accent: string;
  accentDark: string;
  text: string;
  muted: string;
  font: string;
  shape?: 'rounded' | 'chamfer';
  style?: 'flat' | 'aero';
  wallpaper?: string;
}

function toRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h.split('').map((c) => c + c).join('');
  }
  if (!/^[0-9A-Fa-f]{6}$/.test(h)) {
    throw new Error(`theme color must be a 6-digit (or 3-digit shorthand) hex value, got "${hex}"`);
  }
  const value = parseInt(h, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = toRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function lighten(hex: string, amount: number): string {
  const [r, g, b] = toRgb(hex);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

export function chamfer(size: number): string {
  return `polygon(${size}px 0, 100% 0, 100% calc(100% - ${size}px), calc(100% - ${size}px) 100%, 0 100%, 0 ${size}px)`;
}
