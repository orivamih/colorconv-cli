import assert from 'node:assert/strict';
import test from 'node:test';

import {
  convert,
  formatHsl,
  formatRgb,
  hexToRgb,
  normalizeHex,
  rgbToHsl,
} from '../src/color.ts';
import { parseArgs, run } from '../src/cli.ts';

test('normalizes short hex values', () => {
  assert.equal(normalizeHex('36f'), '#3366ff');
  assert.equal(normalizeHex('#36F'), '#3366ff');
});

test('rejects malformed hex values', () => {
  assert.throws(() => normalizeHex('12'), /Invalid hex color/);
  assert.throws(() => normalizeHex('ggg'), /Invalid hex color/);
  assert.throws(() => normalizeHex('#12345'), /Invalid hex color/);
});

test('converts hex to rgb channels', () => {
  assert.deepEqual(hexToRgb('3366ff'), { r: 51, g: 102, b: 255 });
  assert.deepEqual(hexToRgb('#000'), { r: 0, g: 0, b: 0 });
});

test('converts rgb to hsl', () => {
  assert.deepEqual(rgbToHsl({ r: 255, g: 0, b: 0 }), { h: 0, s: 100, l: 50 });
  assert.deepEqual(rgbToHsl({ r: 51, g: 102, b: 255 }), { h: 225, s: 100, l: 60 });
  assert.deepEqual(rgbToHsl({ r: 128, g: 128, b: 128 }), { h: 0, s: 0, l: 50 });
});

test('rejects out of range rgb channels', () => {
  assert.throws(() => rgbToHsl({ r: 256, g: 0, b: 0 }), /Invalid red channel/);
});

test('formats rgb and hsl values', () => {
  assert.equal(formatRgb({ r: 51, g: 102, b: 255 }), 'rgb(51, 102, 255)');
  assert.equal(formatHsl({ h: 225, s: 100, l: 60 }), 'hsl(225, 100%, 60%)');
});

test('converts to the requested target', () => {
  assert.equal(convert('3366ff', 'rgb'), 'rgb(51, 102, 255)');
  assert.equal(convert('3366ff', 'hsl'), 'hsl(225, 100%, 60%)');
  assert.equal(convert('3366ff', 'both'), 'rgb(51, 102, 255)\nhsl(225, 100%, 60%)');
});

test('parses cli flags', () => {
  assert.deepEqual(parseArgs(['3366ff', '--to', 'hsl']), {
    color: '3366ff',
    to: 'hsl',
  });
  assert.deepEqual(parseArgs(['--to=rgb', '#abc']), {
    color: '#abc',
    to: 'rgb',
  });
});

test('rejects incomplete cli input', () => {
  assert.throws(() => parseArgs(['--to', 'hsl']), /Missing color value/);
  assert.throws(() => parseArgs(['3366ff', '--to', 'hex']), /Unknown target/);
});

test('run returns the requested representation', () => {
  assert.equal(run(['3366ff', '--to', 'hsl']), 'hsl(225, 100%, 60%)');
});
