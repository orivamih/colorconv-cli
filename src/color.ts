export type Rgb = { r: number; g: number; b: number };
export type Hsl = { h: number; s: number; l: number };

const HEX_PATTERN = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function normalizeHex(input: string): string {
  const match = HEX_PATTERN.exec(input.trim());
  if (!match) {
    throw new Error(`Invalid hex color: ${input}`);
  }

  let hex = match[1].toLowerCase();
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((part) => part + part)
      .join('');
  }

  return `#${hex}`;
}

export function hexToRgb(input: string): Rgb {
  const hex = normalizeHex(input).slice(1);
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
}

function assertByte(value: number, channel: string): void {
  if (!Number.isInteger(value) || value < 0 || value > 255) {
    throw new Error(`Invalid ${channel} channel: ${value}`);
  }
}

export function rgbToHsl(rgb: Rgb): Hsl {
  assertByte(rgb.r, 'red');
  assertByte(rgb.g, 'green');
  assertByte(rgb.b, 'blue');

  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 2;

  let hue = 0;
  let saturation = 0;

  if (delta !== 0) {
    saturation =
      lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    if (max === r) {
      hue = (g - b) / delta + (g < b ? 6 : 0);
    } else if (max === g) {
      hue = (b - r) / delta + 2;
    } else {
      hue = (r - g) / delta + 4;
    }

    hue /= 6;
  }

  return {
    h: Math.round(hue * 360) % 360,
    s: Math.round(saturation * 100),
    l: Math.round(lightness * 100),
  };
}

export function formatRgb(rgb: Rgb): string {
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function formatHsl(hsl: Hsl): string {
  return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

export function convert(input: string, to: 'rgb' | 'hsl' | 'both'): string {
  const rgb = hexToRgb(input);
  if (to === 'rgb') {
    return formatRgb(rgb);
  }

  const hsl = rgbToHsl(rgb);
  if (to === 'hsl') {
    return formatHsl(hsl);
  }

  return `${formatRgb(rgb)}\n${formatHsl(hsl)}`;
}
