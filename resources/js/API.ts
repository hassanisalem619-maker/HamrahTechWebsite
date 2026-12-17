export interface AuthUser {
  id: number | string;
  name: string;
  email: string;
  role?: string;
<<<<<<< Updated upstream
=======
  roles?: string[];
>>>>>>> Stashed changes
  permissions?: string[];
}

export class ApiRequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

<<<<<<< Updated upstream
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
=======
const API_BASE_URL = new URL(import.meta.env.VITE_API_BASE_URL || '/api', window.location.origin).toString();
>>>>>>> Stashed changes
const CSRF_COOKIE_URL = import.meta.env.VITE_API_CSRF_URL
  || new URL('/sanctum/csrf-cookie', API_BASE_URL).toString();

export const AUTH_API = {
  csrfCookie: CSRF_COOKIE_URL,
  login: '/login',
  logout: '/logout',
  user: '/user',
} as const;

export const ADMIN_API = {
  dashboard: '/admin/dashboard',
  pages: '/admin/pages',
<<<<<<< Updated upstream
  page: (id: string) => `/admin/pages/${encodeURIComponent(id)}`,
  media: '/admin/media',
  mediaItem: (id: string) => `/admin/media/${encodeURIComponent(id)}`,
  services: '/admin/services',
  faqs: '/admin/faqs',
  settings: '/admin/settings',
} as const;

export const ADMIN_LOCAL_STORAGE = {
  pageDrafts: 'hamrah-admin-page-drafts',
  media: 'hamrah-admin-media',
} as const;

export const MAX_ADMIN_IMAGE_BYTES = 256 * 1024;
const MAX_ADMIN_MEDIA_BYTES = 1536 * 1024;

export type AdminPageId = 'home' | 'about' | 'services' | 'gallery' | 'faqs';

export interface AdminPageContent {
  id: AdminPageId;
  title: string;
  description: string;
  imageUrl: string;
}

export interface AdminMediaItem {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}
=======
  page: (id: number | string) => `/admin/pages/${encodeURIComponent(String(id))}`,
  media: '/admin/media',
  mediaItem: (id: number | string) => `/admin/media/${encodeURIComponent(String(id))}`,
  translations: '/admin/translations',
  translationsBulk: '/admin/translations/bulk',
  settings: '/admin/settings',
  settingsBulk: '/admin/settings/bulk',
} as const;

export const MAX_ADMIN_IMAGE_BYTES = 10 * 1024 * 1024;

export type AdminPageId = 'home' | 'about' | 'services' | 'gallery' | 'faqs' | 'contact';
>>>>>>> Stashed changes

export interface AdminDashboardSummary {
  publishedPages: number;
  mediaItems: number;
  pendingChanges: number;
  recentActivity: Array<{
    id: string;
    description: string;
    updatedAt: string;
  }>;
}

<<<<<<< Updated upstream
=======
export interface SitePageRecord {
  id: number;
  slug: string;
  title: string;
  content: string | null;
  metadata: Record<string, unknown> | null;
  is_published: boolean;
}

export interface AdminMediaItem {
  id: number;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface AdminSiteSetting {
  id: number;
  key: string;
  value: string | null;
  type: string;
  group: string;
  label: string | null;
  is_public: boolean;
}

>>>>>>> Stashed changes
function getApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return new URL(path.replace(/^\/+/, ''), `${API_BASE_URL.replace(/\/+$/, '')}/`).toString();
}

<<<<<<< Updated upstream
=======
function getResponseData<T>(response: unknown, resource: string): T {
  if (typeof response !== 'object' || response === null || !('data' in response)) {
    throw new ApiRequestError(`The API returned an invalid ${resource} response.`, 502);
  }
  return (response as { data: T }).data;
}

function getListData<T>(response: unknown, resource: string): T[] {
  const data = getResponseData<unknown>(response, resource);
  const items = Array.isArray(data)
    ? data
    : typeof data === 'object' && data !== null && 'data' in data
      ? (data as { data: unknown }).data
      : null;

  if (!Array.isArray(items)) {
    throw new ApiRequestError(`The API returned an invalid ${resource} list.`, 502);
  }
  return items as T[];
}

>>>>>>> Stashed changes
function getXsrfToken(): string | null {
  const xsrfCookie = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith('XSRF-TOKEN='));
  if (!xsrfCookie) return null;

  try {
    return decodeURIComponent(xsrfCookie.slice('XSRF-TOKEN='.length));
  } catch (error) {
    console.error('Unable to decode the Laravel XSRF cookie.', error);
    return null;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
<<<<<<< Updated upstream
  if (init.body) headers.set('Content-Type', 'application/json');
=======
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
>>>>>>> Stashed changes

  const method = (init.method || 'GET').toUpperCase();
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const xsrfToken = getXsrfToken();
    if (xsrfToken) headers.set('X-XSRF-TOKEN', xsrfToken);
  }

  let response: Response;
  try {
    response = await fetch(getApiUrl(path), {
      ...init,
      method,
      headers,
      credentials: 'include',
    });
  } catch (error) {
    console.error(`API request failed before receiving a response: ${method} ${path}`, error);
    throw new ApiRequestError('Cannot connect to the API. Check the backend URL and CORS configuration.', 0);
  }

  const contentType = response.headers.get('content-type') || '';
  let data: unknown = null;
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch (error) {
      console.error(`API returned invalid JSON: ${method} ${path}`, error);
      throw new ApiRequestError('The API returned an invalid response.', response.status);
    }
  }

  if (!response.ok) {
    const responseData = typeof data === 'object' && data !== null ? data as Record<string, unknown> : {};
    const message = typeof responseData.message === 'string'
      ? responseData.message
      : response.status === 401
        ? 'Your session has expired. Please sign in again.'
        : response.status === 403
          ? 'You do not have permission to perform this action.'
          : `The API request failed (${response.status}).`;
    throw new ApiRequestError(message, response.status);
  }

  return data as T;
}

function parseAuthUser(response: unknown): AuthUser {
  if (typeof response !== 'object' || response === null) {
    throw new ApiRequestError('The authentication API returned an invalid user.', 502);
  }

  const payload = response as Record<string, unknown>;
  const candidate = typeof payload.user === 'object' && payload.user !== null
    ? payload.user as Record<string, unknown>
    : payload;

  if ((typeof candidate.id !== 'string' && typeof candidate.id !== 'number')
    || typeof candidate.name !== 'string'
    || typeof candidate.email !== 'string') {
    throw new ApiRequestError('The authentication API returned an invalid user.', 502);
  }

<<<<<<< Updated upstream
=======
  const roleSlugs = Array.isArray(candidate.roles)
    ? candidate.roles.flatMap((role) => {
      if (typeof role === 'string') return [role];
      if (typeof role !== 'object' || role === null) return [];
      const slug = (role as Record<string, unknown>).slug;
      return typeof slug === 'string' ? [slug] : [];
    })
    : [];
  const role = typeof candidate.role === 'string'
    ? candidate.role
    : roleSlugs.includes('super_admin')
      ? 'super_admin'
      : roleSlugs.includes('admin')
        ? 'admin'
        : roleSlugs[0];

>>>>>>> Stashed changes
  return {
    id: candidate.id,
    name: candidate.name,
    email: candidate.email,
<<<<<<< Updated upstream
    ...(typeof candidate.role === 'string' ? { role: candidate.role } : {}),
=======
    ...(role ? { role } : {}),
    ...(roleSlugs.length > 0 ? { roles: roleSlugs } : {}),
>>>>>>> Stashed changes
    ...(Array.isArray(candidate.permissions) && candidate.permissions.every((permission) => typeof permission === 'string')
      ? { permissions: candidate.permissions }
      : {}),
  };
}

export const authApi = {
  async login(email: string, password: string): Promise<AuthUser> {
    await request<void>(AUTH_API.csrfCookie, { method: 'GET', headers: { Accept: 'application/json' } });
    await request<unknown>(AUTH_API.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    return this.currentUser();
  },

  async currentUser(): Promise<AuthUser> {
    return parseAuthUser(await request<unknown>(AUTH_API.user));
  },

  async logout(): Promise<void> {
    await request<void>(AUTH_API.logout, { method: 'POST', body: JSON.stringify({}) });
  },
};

<<<<<<< Updated upstream
export function readAdminPageContent(id: AdminPageId): AdminPageContent | null {
  try {
    const stored = window.localStorage.getItem(ADMIN_LOCAL_STORAGE.pageDrafts);
    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);
    if (typeof parsed !== 'object' || parsed === null) {
      console.error('Stored admin page drafts have an invalid format.');
      return null;
    }

    const storedDrafts = parsed as Record<string, unknown>;
    const savedPageIds = storedDrafts.savedPageIds;
    if (Array.isArray(savedPageIds) && !savedPageIds.includes(id)) return null;

    const draft = storedDrafts[id];
    if (typeof draft !== 'object' || draft === null) {
      console.error(`Stored admin page draft "${id}" has an invalid format.`);
      return null;
    }

    const fields = draft as Record<string, unknown>;
    if (typeof fields.title !== 'string'
      || typeof fields.description !== 'string'
      || typeof fields.imageUrl !== 'string') {
      console.error(`Stored admin page draft "${id}" has invalid fields.`);
      return null;
    }

    return { id, title: fields.title, description: fields.description, imageUrl: fields.imageUrl };
  } catch (error) {
    console.error('Unable to read admin page content from browser storage.', error);
    return null;
  }
}

export function readAdminMedia(): AdminMediaItem[] {
  try {
    const stored = window.localStorage.getItem(ADMIN_LOCAL_STORAGE.media);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed) || !parsed.every((item): item is AdminMediaItem => {
      if (typeof item !== 'object' || item === null) return false;
      const media = item as Record<string, unknown>;
      return typeof media.id === 'string'
        && typeof media.name === 'string'
        && typeof media.url === 'string'
        && typeof media.type === 'string'
        && typeof media.size === 'number';
    })) {
      console.error('Stored admin media has an invalid format.');
      return [];
    }

    return parsed;
  } catch (error) {
    console.error('Unable to read admin media from browser storage.', error);
    return [];
  }
}

export function writeAdminMedia(media: AdminMediaItem[]): void {
  const totalBytes = media.reduce((total, item) => total + item.size, 0);
  if (totalBytes > MAX_ADMIN_MEDIA_BYTES) {
    throw new Error('The local admin media storage limit has been reached.');
  }
  window.localStorage.setItem(ADMIN_LOCAL_STORAGE.media, JSON.stringify(media));
}
=======
function normalizeLocale(language: Language): string {
  return language === 'prs' ? 'fa' : language === 'pus' ? 'ps' : language;
}

function flattenTranslations(data: unknown): Record<string, string> {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new ApiRequestError('The translations API returned invalid data.', 502);
  }

  const entries: Record<string, string> = {};
  for (const [group, values] of Object.entries(data)) {
    if (typeof values !== 'object' || values === null || Array.isArray(values)) continue;
    for (const [key, value] of Object.entries(values)) {
      if (typeof value !== 'string') continue;
      entries[key.includes('.') ? key : `${group}.${key}`] = value;
    }
  }
  return entries;
}

export const publicContentApi = {
  async pages(): Promise<SitePageRecord[]> {
    return getListData<SitePageRecord>(await request<unknown>('/pages'), 'public pages');
  },

  async translations(language: Language): Promise<Record<string, string>> {
    const locale = normalizeLocale(language);
    const response = await request<unknown>(`/translations?locale=${encodeURIComponent(locale)}`);
    return flattenTranslations(getResponseData<unknown>(response, 'translations'));
  },

  async settings(): Promise<Record<string, unknown>> {
    const data = getResponseData<unknown>(await request<unknown>('/settings'), 'site settings');
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      throw new ApiRequestError('The settings API returned invalid data.', 502);
    }
    return data as Record<string, unknown>;
  },

  async submitContact(submission: {
    name: string;
    email: string;
    phone?: string;
    service?: string;
    message: string;
    subscribe_newsletter?: boolean;
  }): Promise<void> {
    await request<void>(AUTH_API.csrfCookie, { method: 'GET', headers: { Accept: 'application/json' } });
    await request<unknown>('/contact', {
      method: 'POST',
      body: JSON.stringify(submission),
    });
  },
};

export const adminApi = {
  async dashboard(): Promise<AdminDashboardSummary> {
    return getResponseData<AdminDashboardSummary>(
      await request<unknown>(ADMIN_API.dashboard),
      'dashboard',
    );
  },

  async pages(): Promise<SitePageRecord[]> {
    return getListData<SitePageRecord>(
      await request<unknown>(`${ADMIN_API.pages}?per_page=100`),
      'admin pages',
    );
  },

  async savePage(
    page: Pick<SitePageRecord, 'slug' | 'title' | 'content' | 'metadata' | 'is_published'>,
    id?: number,
  ): Promise<SitePageRecord> {
    const path = id === undefined ? ADMIN_API.pages : ADMIN_API.page(id);
    const method = id === undefined ? 'POST' : 'PUT';
    return getResponseData<SitePageRecord>(
      await request<unknown>(path, { method, body: JSON.stringify(page) }),
      'page',
    );
  },

  async media(): Promise<AdminMediaItem[]> {
    const response = await request<unknown>(`${ADMIN_API.media}?per_page=100`);
    const records = getListData<Record<string, unknown>>(response, 'media');
    return records.map((item) => {
      if (typeof item.id !== 'number'
        || typeof item.name !== 'string'
        || typeof item.url !== 'string'
        || typeof item.mime_type !== 'string'
        || typeof item.size !== 'number') {
        throw new ApiRequestError('The media API returned an invalid media item.', 502);
      }
      return { id: item.id, name: item.name, url: item.url, type: item.mime_type, size: item.size };
    });
  },

  async uploadMedia(file: File): Promise<AdminMediaItem> {
    const formData = new FormData();
    formData.append('file', file);
    const item = getResponseData<Record<string, unknown>>(
      await request<unknown>('/admin/media/upload', { method: 'POST', body: formData }),
      'media upload',
    );
    if (typeof item.id !== 'number'
      || typeof item.name !== 'string'
      || typeof item.url !== 'string'
      || typeof item.mime_type !== 'string'
      || typeof item.size !== 'number') {
      throw new ApiRequestError('The media API returned an invalid upload response.', 502);
    }
    return { id: item.id, name: item.name, url: item.url, type: item.mime_type, size: item.size };
  },

  async deleteMedia(id: number): Promise<void> {
    await request<unknown>(ADMIN_API.mediaItem(id), { method: 'DELETE' });
  },

  async saveSiteImage(assetId: string, file: File): Promise<string> {
    const uploaded = await this.uploadMedia(file);
    const settings = await this.settings();
    const imageSetting = settings.find((setting) => setting.key === 'site_image_overrides');
    let imageOverrides: Record<string, string> = {};

    if (imageSetting?.value) {
      try {
        const parsed: unknown = JSON.parse(imageSetting.value);
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)
          || !Object.values(parsed).every((value) => typeof value === 'string')) {
          throw new Error('Stored site image overrides have an invalid format.');
        }
        imageOverrides = parsed as Record<string, string>;
      } catch (error) {
        console.error('Unable to parse site image overrides from the API.', error);
        throw new ApiRequestError('Stored site image overrides have an invalid format.', 502);
      }
    }

    imageOverrides[assetId] = uploaded.url;
    await this.saveSettings([{
      key: 'site_image_overrides',
      value: JSON.stringify(imageOverrides),
      type: 'json',
      group: 'site',
      label: 'Site image overrides',
      is_public: true,
    }]);
    return uploaded.url;
  },

  async removeSiteImage(assetId: string): Promise<void> {
    const settings = await this.settings();
    const imageSetting = settings.find((setting) => setting.key === 'site_image_overrides');
    if (!imageSetting?.value) return;

    let imageOverrides: Record<string, string>;
    try {
      const parsed: unknown = JSON.parse(imageSetting.value);
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)
        || !Object.values(parsed).every((value) => typeof value === 'string')) {
        throw new Error('Stored site image overrides have an invalid format.');
      }
      imageOverrides = parsed as Record<string, string>;
    } catch (error) {
      console.error('Unable to parse site image overrides from the API.', error);
      throw new ApiRequestError('Stored site image overrides have an invalid format.', 502);
    }

    delete imageOverrides[assetId];
    await this.saveSettings([{
      key: 'site_image_overrides',
      value: JSON.stringify(imageOverrides),
      type: 'json',
      group: 'site',
      label: 'Site image overrides',
      is_public: true,
    }]);
  },

  async saveTranslations(language: Language, entries: Record<string, string>): Promise<void> {
    const translations = Object.entries(entries).map(([key, value]) => ({
      locale: normalizeLocale(language),
      group: 'site',
      key,
      value,
    }));
    await request<unknown>(ADMIN_API.translationsBulk, {
      method: 'PUT',
      body: JSON.stringify({ translations }),
    });
  },

  async settings(): Promise<AdminSiteSetting[]> {
    const response = await request<unknown>(ADMIN_API.settings);
    const items = getListData<Record<string, unknown>>(response, 'admin settings');
    return items.map((item) => {
      if (typeof item.id !== 'number' || typeof item.key !== 'string') {
        throw new ApiRequestError('The settings API returned an invalid setting.', 502);
      }
      return {
        id: item.id,
        key: item.key,
        value: typeof item.value === 'string' ? item.value : null,
        type: typeof item.type === 'string' ? item.type : 'text',
        group: typeof item.group === 'string' ? item.group : 'general',
        label: typeof item.label === 'string' ? item.label : null,
        is_public: item.is_public === true,
      };
    });
  },

  async saveSettings(settings: Array<{
    key: string;
    value: string;
    type: string;
    group: string;
    label: string;
    is_public: boolean;
  }>): Promise<void> {
    await request<unknown>(ADMIN_API.settingsBulk, {
      method: 'PUT',
      body: JSON.stringify({ settings }),
    });
  },
};
>>>>>>> Stashed changes
