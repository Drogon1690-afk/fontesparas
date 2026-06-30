export const PRO_STORAGE_KEY = 'meridian-jumble-pro';
export const REMINDER_STORAGE_KEY = 'meridian-jumble-reminder';
export const REMINDER_FIRED_KEY = 'meridian-jumble-reminder-fired';

export const proPricing = {
  monthly: 4.99,
  yearly: 39,
} as const;

export interface ReminderSettings {
  enabled: boolean;
  hour: number;
  minute: number;
}

export function readProStatus(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(PRO_STORAGE_KEY) === 'true';
}

export function writeProStatus(isPro: boolean): void {
  window.localStorage.setItem(PRO_STORAGE_KEY, isPro ? 'true' : 'false');
}

export function readReminderSettings(): ReminderSettings {
  if (typeof window === 'undefined') {
    return { enabled: false, hour: 7, minute: 0 };
  }

  try {
    const raw = window.localStorage.getItem(REMINDER_STORAGE_KEY);
    if (!raw) return { enabled: false, hour: 7, minute: 0 };
    return JSON.parse(raw) as ReminderSettings;
  } catch {
    return { enabled: false, hour: 7, minute: 0 };
  }
}

export function writeReminderSettings(settings: ReminderSettings): void {
  window.localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(settings));
}

export function readReminderFiredDate(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(REMINDER_FIRED_KEY);
}

export function writeReminderFiredDate(dateKey: string): void {
  window.localStorage.setItem(REMINDER_FIRED_KEY, dateKey);
}

export function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}
