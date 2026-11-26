import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { photos } from '../content/photos.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const manifestPath = path.join(root, 'media', 'manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};

// Serviço das fotos provisórias de gatinho (só enquanto a foto real não existe).
export const PLACEHOLDER_HOST = 'https://cataas.com';

export const html = String.raw;

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const join = (list, fn) => list.map(fn).join('');

/** Foto real (gerada por scripts/images.py) ou foto provisória registrada em photos.mjs. */
export function media(key) {
  const m = manifest[key];
  if (m) return m;
  const p = photos[key];
  if (p) return { placeholder: true, w: p.w, h: p.h, label: p.label, widths: [] };
  throw new Error(`Imagem não encontrada (nem real, nem provisória): ${key}`);
}

export const isPlaceholder = (key) => Boolean(media(key).placeholder);

export const usesPlaceholders = () => Object.keys(photos).some((k) => !manifest[k]);

// Texto da foto provisória, sem acentos (o serviço de imagens não desenha acentos).
function plain(text) {
  return String(text).normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function placeholderUrl(key, width) {
  const m = media(key);
  // O serviço aceita no máximo 1000 px de largura e de altura: a imagem é pedida dentro desse
  // limite, na proporção certa, e o navegador amplia se o espaço for maior.
  let w = Math.min(width || 1000, 1000);
  let h = Math.round((m.h * w) / m.w);
  if (h > 1000) {
    w = Math.round((w * 1000) / h);
    h = 1000;
  }
  const font = Math.max(26, Math.round(w / 16));
  // O "key" no fim só diferencia os endereços (cada foto provisória é um gatinho diferente).
  return `${PLACEHOLDER_HOST}/cat/says/${encodeURIComponent(plain(m.label))}?fontSize=${font}&fontColor=white&width=${w}&height=${h}&k=${encodeURIComponent(key)}`;
}

export function srcFor(key, width) {
  const m = media(key);
  if (m.placeholder) return placeholderUrl(key, width || 1600);
  if (m.single) return `/img/${m.dir}/${m.single}`;
  const w = width ? m.widths.filter((x) => x <= width).pop() || m.widths[0] : m.widths[m.widths.length - 1];
  return `/img/${m.dir}/${key}-${w}.webp`;
}

/**
 * <picture> com AVIF + WebP, srcset por largura, width/height para evitar
 * deslocamento de layout e carregamento preguiçoso por padrão.
 * Foto ainda não enviada: <img> provisória (gatinho) com a mesma proporção.
 */
export function picture(key, { alt = '', sizes = '100vw', cls = '', imgCls = '', eager = false, priority = false, style = '', width = 1200 } = {}) {
  const m = media(key);
  const loading = eager || priority ? 'eager' : 'lazy';
  if (m.placeholder) {
    const w = Math.min(width, 1600);
    const h = Math.round((m.h * w) / m.w);
    const img = `<img class="ph-img${imgCls ? ' ' + imgCls : ''}" src="${esc(placeholderUrl(key, w))}" alt="${esc(alt)}" width="${w}" height="${h}"${style ? ` style="${style}"` : ''} loading="${loading}" decoding="async" referrerpolicy="no-referrer" data-ph="${esc(key)}">`;
    return cls ? `<picture class="${cls}">${img}</picture>` : `<picture>${img}</picture>`;
  }
  if (m.single) {
    return `<img src="/img/${m.dir}/${m.single}" alt="${esc(alt)}" width="${m.w}" height="${m.h}"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''} loading="${loading}" decoding="async">`;
  }
  const set = (ext) => m.widths.map((w) => `/img/${m.dir}/${key}-${w}.${ext} ${w}w`).join(', ');
  const largest = m.widths[m.widths.length - 1];
  const h = Math.round((m.h * largest) / m.w);
  return (
    `<picture${cls ? ` class="${cls}"` : ''}>` +
    `<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">` +
    `<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
    `<img src="/img/${m.dir}/${key}-${largest}.webp" alt="${esc(alt)}" width="${largest}" height="${h}"` +
    `${imgCls ? ` class="${imgCls}"` : ''}${style ? ` style="${style}"` : ''} loading="${loading}" decoding="${priority ? 'sync' : 'async'}"` +
    `${priority ? ' fetchpriority="high"' : ''}></picture>`
  );
}

/** Link de pré-carregamento da imagem principal (só para fotos reais). */
export function preloadImage(key, sizes = '100vw') {
  const m = media(key);
  if (m.placeholder || m.single) return '';
  const set = m.widths.map((w) => `/img/${m.dir}/${key}-${w}.avif ${w}w`).join(', ');
  return `<link rel="preload" as="image" type="image/avif" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high">`;
}

/** Logo e camaleão (PNG com fundo transparente em media/marca). */
export function brandImg(name, { alt = '', cls = '', width, eager = false } = {}) {
  const dims = { 'logo-provarejo': [468, 237], camaleao: [193, 174] }[name];
  const [w, h] = dims;
  const ww = width || w;
  const hh = Math.round((h * ww) / w);
  return `<img src="/img/marca/${name}.png" alt="${esc(alt)}" width="${ww}" height="${hh}"${cls ? ` class="${cls}"` : ''} loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

const ICONS = {
  whatsapp:
    '<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"/>',
  youtube:
    '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z" fill="currentColor"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  // Obras
  storefront:
    '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z"/><path d="M5 13.5V20h14v-6.5"/><path d="M10 20v-4h4v4"/>',
  helmet: '<path d="M2 18h20"/><path d="M4 18v-2a8 8 0 0 1 16 0v2"/><path d="M10 8V5h4v3"/><path d="M12 8v4"/>',
  crane: '<path d="M6 22V3"/><path d="M3 22h7"/><path d="M6 3h15"/><path d="M6 7 10 3"/><path d="M18 3v6"/><path d="M16 9h4v3h-4z"/><path d="M6 10h4"/><path d="M6 15h4"/>',
  beam: '<path d="M3 5h18"/><path d="M3 19h18"/><path d="M12 5v14"/><path d="M7 5v2M17 5v2M7 17v2M17 17v2"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  ruler: '<path d="M21.3 15.3 8.7 2.7a1 1 0 0 0-1.4 0L2.7 7.3a1 1 0 0 0 0 1.4l12.6 12.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4Z"/><path d="m7.5 10.5 2-2M10.5 13.5l2-2M13.5 16.5l2-2"/>',
  blueprint: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h6v12"/><path d="M9 3v4"/><path d="M14 13h7"/><path d="M14 13v8"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  gantt: '<path d="M3 4v16h18"/><path d="M7 8h6"/><path d="M10 12h7"/><path d="M14 16h5"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  fire: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  warehouse: '<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect x="6" y="10" width="12" height="12"/>',
  snow: '<path d="M2 12h20"/><path d="M12 2v20"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  hammer: '<path d="m15 12-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  sliders: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>',
};

export function icon(name, { size = 20, cls = '', label = '' } = {}) {
  const body = ICONS[name];
  if (!body) throw new Error(`Ícone inexistente: ${name}`);
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"';
  return `<svg class="icon${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" ${a11y}>${body}</svg>`;
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  return `${d} de ${months[m - 1]} de ${y}`;
}

export function readingTime(htmlBody) {
  const words = htmlBody.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
