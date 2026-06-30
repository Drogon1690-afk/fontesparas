'use client';

import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import { useOutreach } from './OutreachProvider';
import { Badge, Button, EmptyState, OutreachShell } from './ui';

export function InboxView() {
  const { state, markInboxRead, toggleInboxStar, archiveInbox } = useOutreach();
  const [accountFilter, setAccountFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const messages = useMemo(() => {
    return state.inbox
      .filter((m) => !m.archived)
      .filter((m) => accountFilter === 'all' || m.accountId === accountFilter)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [state.inbox, accountFilter]);

  const selected = messages.find((m) => m.id === selectedId) ?? messages[0];
  const unreadByAccount = state.accounts.map((a) => ({
    ...a,
    unread: state.inbox.filter((m) => m.accountId === a.id && !m.read && !m.archived).length,
  }));

  return (
    <OutreachShell
      title="Inbox"
      description="Unified inbox with separate views per connected email account. Reply tracking and thread view."
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <Button
          variant={accountFilter === 'all' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setAccountFilter('all')}
        >
          All accounts
        </Button>
        {unreadByAccount.map((a) => (
          <Button
            key={a.id}
            variant={accountFilter === a.id ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setAccountFilter(a.id)}
          >
            {a.email.split('@')[0]}
            {a.unread > 0 && ` (${a.unread})`}
          </Button>
        ))}
      </div>

      {messages.length === 0 ? (
        <EmptyState title="Inbox empty" description="Outbound sends and inbound replies appear here per account." />
      ) : (
        <div className="grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-soft lg:grid-cols-5">
          <ul className="max-h-[32rem] overflow-y-auto border-b border-[var(--border)] lg:col-span-2 lg:border-b-0 lg:border-r">
            {messages.map((msg) => {
              const account = state.accounts.find((a) => a.id === msg.accountId);
              const isSelected = selected?.id === msg.id;
              return (
                <li key={msg.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(msg.id);
                      if (!msg.read) markInboxRead(msg.id);
                    }}
                    className={`w-full border-b border-[var(--border)] px-4 py-3 text-left transition-colors last:border-0 ${
                      isSelected ? 'bg-accent/5' : 'hover:bg-[var(--bg)]'
                    } ${!msg.read ? 'font-semibold' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm text-[var(--fg)]">
                        {msg.direction === 'inbound' ? msg.from : `To: ${msg.to}`}
                      </span>
                      {msg.starred && <span className="text-amber-500">★</span>}
                    </div>
                    <p className="truncate text-sm text-[var(--fg-muted)]">{msg.subject}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant={msg.direction === 'inbound' ? 'success' : 'muted'}>
                        {msg.direction}
                      </Badge>
                      <span className="text-xs text-[var(--fg-faint)]">{account?.email.split('@')[0]}</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {selected && (
            <div className="flex flex-col lg:col-span-3">
              <div className="border-b border-[var(--border)] px-6 py-4">
                <h2 className="font-display text-lg font-semibold text-[var(--fg)]">{selected.subject}</h2>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">
                  {selected.direction === 'inbound' ? `From ${selected.from}` : `To ${selected.to}`}
                  {' · '}
                  {format(new Date(selected.createdAt), 'PPp')}
                </p>
                <div className="mt-3 flex gap-2">
                  <Button variant="secondary" size="sm" onClick={() => toggleInboxStar(selected.id)}>
                    {selected.starred ? 'Unstar' : 'Star'}
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => archiveInbox(selected.id)}>
                    Archive
                  </Button>
                  {selected.leadId && (
                    <Badge variant="default">
                      Lead: {state.leads.find((l) => l.id === selected.leadId)?.firstName ?? 'Unknown'}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex-1 whitespace-pre-wrap px-6 py-4 text-sm text-[var(--fg-muted)]">
                {selected.body}
              </div>
            </div>
          )}
        </div>
      )}
    </OutreachShell>
  );
}
