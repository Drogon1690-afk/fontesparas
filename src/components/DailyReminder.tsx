'use client';

import { useEffect, useState } from 'react';
import {
  canUseNotifications,
  checkAndFireDailyReminder,
  requestNotificationPermission,
} from '@/lib/jumble/daily-reminder';
import { readReminderSettings, writeReminderSettings, type ReminderSettings } from '@/lib/jumble/pro';
import { usePro } from './ProProvider';

export function DailyReminder() {
  const { isPro } = usePro();
  const [settings, setSettings] = useState<ReminderSettings>({ enabled: false, hour: 7, minute: 0 });
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [supported, setSupported] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setSupported(canUseNotifications());
    if (canUseNotifications()) {
      setPermission(Notification.permission);
    }
    setSettings(readReminderSettings());
  }, []);

  useEffect(() => {
    if (isPro) checkAndFireDailyReminder(true);
  }, [isPro]);

  if (!isPro) {
    return (
      <div className="rounded-md border border-dashed border-[var(--border)] px-4 py-4 text-sm text-[var(--fg-muted)]">
        <strong className="text-[var(--fg)]">Daily mobile reminder</strong> is a Pro feature.
        Enable Pro to get notified when it&apos;s time to enter today&apos;s letters.
      </div>
    );
  }

  const saveSettings = (next: ReminderSettings) => {
    setSettings(next);
    writeReminderSettings(next);
    setMessage('Reminder saved.');
    window.setTimeout(() => setMessage(null), 2000);
  };

  const enableReminder = async () => {
    if (!supported) {
      setMessage('Notifications are not supported in this browser.');
      return;
    }

    const result = await requestNotificationPermission();
    setPermission(result);

    if (result !== 'granted') {
      setMessage('Allow notifications in your browser settings to use daily reminders.');
      return;
    }

    saveSettings({ ...settings, enabled: true });
  };

  return (
    <div className="rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-4">
      <h3 className="text-sm font-semibold text-[var(--fg)]">Daily mobile reminder</h3>
      <p className="mt-1 text-sm text-[var(--fg-muted)]">
        Get a notification when today&apos;s puzzle is live. Tap to open the solver and enter
        your scrambled letters — we solve what you provide, no pre-published answers.
      </p>

      {!supported && (
        <p className="mt-3 text-sm text-amber-700 dark:text-amber-300">
          Use Chrome, Safari, or Firefox on mobile. Add this site to your Home Screen for the best
          experience on iOS.
        </p>
      )}

      {supported && (
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="reminder-hour" className="block text-xs font-medium text-[var(--fg-muted)]">
              Reminder time
            </label>
            <div className="mt-1 flex items-center gap-2">
              <select
                id="reminder-hour"
                value={settings.hour}
                onChange={(event) =>
                  saveSettings({ ...settings, hour: Number(event.target.value) })
                }
                className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-sm"
              >
                {Array.from({ length: 24 }, (_, hour) => (
                  <option key={hour} value={hour}>
                    {hour.toString().padStart(2, '0')}:00
                  </option>
                ))}
              </select>
              <span className="text-xs text-[var(--fg-faint)]">local time</span>
            </div>
          </div>

          {settings.enabled ? (
            <button
              type="button"
              onClick={() => saveSettings({ ...settings, enabled: false })}
              className="rounded-sm border border-[var(--border)] px-3 py-1.5 text-sm hover:border-accent hover:text-accent"
            >
              Turn off
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void enableReminder()}
              className="rounded-sm bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Enable reminder
            </button>
          )}
        </div>
      )}

      {permission === 'denied' && (
        <p className="mt-3 text-xs text-[var(--fg-faint)]">
          Notifications are blocked. Reset permission in browser settings for this site.
        </p>
      )}

      {settings.enabled && permission === 'granted' && (
        <p className="mt-3 text-xs text-[var(--fg-faint)]">
          Active — you&apos;ll be reminded daily at {settings.hour.toString().padStart(2, '0')}:00.
          Open the site once that day to receive it (or keep it on your Home Screen).
        </p>
      )}

      {message && <p className="mt-3 text-sm text-accent">{message}</p>}
    </div>
  );
}
