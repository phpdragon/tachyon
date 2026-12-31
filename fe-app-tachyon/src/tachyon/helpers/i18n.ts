/**
 * Normalizes a language string to one of 'zh_cn', 'zh_tw', 'en', or 'ru'.
 */
export function normalizeLanguageCode(raw?: string | null): string {
  const norm = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/-/g, '_');
  if (!norm || norm === 'auto') return '';
  if (norm === 'en' || norm.startsWith('en_')) return 'en';
  if (norm === 'ru' || norm.startsWith('ru_')) return 'ru';
  if (
    norm === 'zh_tw' ||
    norm === 'zh_hk' ||
    norm === 'zh_mo' ||
    norm === 'zh_hant' ||
    norm.startsWith('zh_hant_') ||
    norm === 'tw' ||
    norm === 'hk'
  ) {
    return 'zh_tw';
  }
  if (
    norm === 'zh' ||
    norm === 'zh_cn' ||
    norm === 'zh_sg' ||
    norm === 'zh_hans' ||
    norm.startsWith('zh_hans_') ||
    norm.startsWith('zh_') ||
    norm === 'cn'
  ) {
    return 'zh_cn';
  }
  return '';
}

/**
 * Returns the active normalized UI language code ('zh_cn' | 'zh_tw' | 'en' | 'ru').
 */
export function getActiveLanguageCode(): string {
  if (typeof document !== 'undefined') {
    const docLang = normalizeLanguageCode(
      document.documentElement?.lang ||
        document.querySelector('html')?.getAttribute('lang') ||
        '',
    );
    if (docLang) return docLang;
  }

  const globalObj = (
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof window !== 'undefined'
        ? window
        : {}
  ) as { L?: { env?: { lang?: string } } };
  const envLang = normalizeLanguageCode(globalObj.L?.env?.lang);
  if (envLang) return envLang;

  try {
    if (typeof _ === 'function') {
      const s = _('Settings');
      if (s === 'Настройки') return 'ru';
      if (s === '设置') return 'zh_cn';
      if (s === '設定') return 'zh_tw';
    }
  } catch {
    // Ignore translation resolution errors
  }

  return 'en';
}

/**
 * Detects whether the current UI language is Russian.
 * Checks DOM html[lang], document.documentElement.lang, LuCI environment,
 * and standard base translations.
 */
export function isRussianLanguage(): boolean {
  if (typeof document !== 'undefined') {
    const docLang = normalizeLanguageCode(
      document.documentElement?.lang ||
        document.querySelector('html')?.getAttribute('lang') ||
        '',
    );
    if (docLang === 'ru') return true;
    if (docLang) return false;
  }

  const globalObj = (
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof window !== 'undefined'
        ? window
        : {}
  ) as { L?: { env?: { lang?: string } } };
  const envLang = normalizeLanguageCode(globalObj.L?.env?.lang);
  if (envLang === 'ru') return true;
  if (envLang) return false;

  try {
    if (typeof _ === 'function') {
      if (
        _('Status') === 'Статус' ||
        _('Settings') === 'Настройки' ||
        _('Overview') === 'Обзор' ||
        _('Save') === 'Сохранить'
      ) {
        return true;
      }
    }
  } catch {
    // Ignore translation resolution errors
  }

  return false;
}

/**
 * Returns Russian text if current UI is RU, otherwise resolves via LuCI _() (for zh_cn/zh_tw/etc.) or English.
 */
export function tr(ru: string, en: string): string {
  if (isRussianLanguage()) return ru;
  try {
    if (typeof _ === 'function') {
      const translated = _(en);
      if (translated) return translated;
    }
  } catch {
    // Ignore translation resolution errors
  }
  return en;
}
