import type { Language, TranslationSchema } from './i18n/translations';
import { translations } from './i18n/translations';

export const SITE_TRANSLATIONS_STORAGE_KEY = 'hamrah-site-translations';

const imageModules = import.meta.glob<string>('./assets/images/*.{jpg,jpeg,png,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const SITE_IMAGE_ASSETS = Object.entries(imageModules)
  .map(([id, url]) => ({
    id,
    name: id.split('/').pop() ?? id,
    url,
  }))
  .sort((first, second) => first.name.localeCompare(second.name));

const imageIdByUrl = new Map(SITE_IMAGE_ASSETS.map((asset) => [asset.url, asset.id]));

export interface TranslationEntry {
  path: string;
  value: string;
}

export type TranslationOverrides = Record<Language, Record<string, string>>;
export type SiteImageOverrides = Record<string, string>;

export function getTranslationEntries(value: unknown, prefix = ''): TranslationEntry[] {
  if (typeof value === 'string') {
    return prefix ? [{ path: prefix, value }] : [];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item, index) => getTranslationEntries(item, `${prefix}.${index}`));
  }

  if (typeof value !== 'object' || value === null) return [];

  return Object.entries(value).flatMap(([key, child]) =>
    getTranslationEntries(child, prefix ? `${prefix}.${key}` : key));
}

function setTranslationPath(
  target: Record<string, unknown> | unknown[],
  path: string[],
  value: string,
): void {
  const [segment, ...remaining] = path;
  if (!segment) throw new Error('A translation path cannot be empty.');

  const index = Array.isArray(target) ? Number(segment) : segment;
  if (Array.isArray(target) && (typeof index !== 'number' || !Number.isInteger(index) || index < 0 || index >= target.length)) {
    throw new Error(`Translation array index "${segment}" is invalid.`);
  }

  if (remaining.length === 0) {
    Reflect.set(target, index, value);
    return;
  }

  const child: unknown = Reflect.get(target, index);
  if (typeof child !== 'object' || child === null) {
    throw new Error(`Translation path "${path.join('.')}" does not exist.`);
  }
  setTranslationPath(child as Record<string, unknown> | unknown[], remaining, value);
}

export function applyTranslationOverrides(
  base: TranslationSchema,
  overrides: Record<string, string>,
): TranslationSchema {
  const translated = JSON.parse(JSON.stringify(base)) as TranslationSchema;
  const entries = getTranslationEntries(base);

  for (const [path, value] of Object.entries(overrides)) {
    if (typeof value !== 'string' || !entries.some((entry) => entry.path === path)) {
      console.error(`Ignoring an invalid site translation override: ${path}`);
      continue;
    }
    setTranslationPath(translated as unknown as Record<string, unknown>, path.split('.'), value);
  }

  return translated;
}

export function getSiteImageId(source: string): string | null {
  return imageIdByUrl.get(source) ?? null;
}

export function getSiteImageSource(filename: string): string {
  return SITE_IMAGE_ASSETS.find((asset) => asset.name === filename)?.url ?? filename;
}

export function getDefaultTranslation(language: Language, path: string): string | null {
  const entry = getTranslationEntries(translations[language]).find((item) => item.path === path);
  return entry?.value ?? null;
}
