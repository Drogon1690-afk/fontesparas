import {
  readReminderFiredDate,
  readReminderSettings,
  todayDateKey,
  writeReminderFiredDate,
} from './pro';

const REMINDER_TITLE = "Today's Jumble is live";
const REMINDER_BODY =
  'Open the solver, enter your scrambled letters, and get instant answers.';

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'denied';
  }

  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return Notification.requestPermission();
}

export function canUseNotifications(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function checkAndFireDailyReminder(isPro: boolean): void {
  if (!isPro || !canUseNotifications()) return;
  if (Notification.permission !== 'granted') return;

  const settings = readReminderSettings();
  if (!settings.enabled) return;

  const now = new Date();
  const todayKey = todayDateKey();
  if (readReminderFiredDate() === todayKey) return;

  const target = new Date();
  target.setHours(settings.hour, settings.minute, 0, 0);
  if (now < target) return;

  const notification = new Notification(REMINDER_TITLE, {
    body: REMINDER_BODY,
    tag: 'daily-jumble-reminder',
    icon: '/favicon.svg',
  });

  notification.onclick = () => {
    window.focus();
    window.location.href = '/tools/jumble-solver/today';
    notification.close();
  };

  writeReminderFiredDate(todayKey);
}
