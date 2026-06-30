'use client';

import { formatDistanceToNow } from 'date-fns';
import {
  getAccountHealth,
  getCampaignPerformance,
  getDashboardMetrics,
  getLeadFunnel,
  getRecentEvents,
} from '@/lib/outreach/analytics';
import { useOutreach } from './OutreachProvider';
import { Badge, OutreachShell, StatCard } from './ui';

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'muted'> = {
  active: 'success',
  draft: 'muted',
  paused: 'warning',
  completed: 'default',
  interested: 'warning',
  meeting: 'success',
  won: 'success',
  replied: 'default',
};

export function OutreachDashboard() {
  const { state } = useOutreach();
  const metrics = getDashboardMetrics(state);
  const funnel = getLeadFunnel(state.leads);
  const performance = getCampaignPerformance(state.campaigns);
  const accounts = getAccountHealth(state);
  const events = getRecentEvents(state.events, 8);
  const unreadInbox = state.inbox.filter((m) => !m.read && !m.archived).length;
  const pendingScheduled = state.scheduled.filter((s) => s.status === 'pending').length;

  return (
    <OutreachShell
      title="Dashboard"
      description="Overview of campaigns, pipeline health, and deliverability across all connected accounts."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total leads" value={metrics.totalLeads} sub={`${metrics.activeCampaigns} active campaigns`} />
        <StatCard label="Emails sent" value={metrics.emailsSent} sub={`${metrics.openRate}% open rate`} trend="up" />
        <StatCard label="Interested" value={metrics.interestedCount} sub={`${metrics.replyRate}% reply rate`} />
        <StatCard label="Leads won" value={metrics.leadsWon} sub={`$${metrics.pipelineValue.toLocaleString()} pipeline`} trend="up" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Lead funnel</h2>
          <div className="mt-6 space-y-3">
            {funnel.map((stage) => {
              const max = Math.max(...funnel.map((s) => s.count), 1);
              return (
                <div key={stage.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-[var(--fg-muted)]">{stage.label}</span>
                    <span className="font-medium text-[var(--fg)]">{stage.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--border)]/50">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(stage.count / max) * 100}%`,
                        backgroundColor: stage.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Account health</h2>
          <ul className="mt-4 divide-y divide-[var(--border)]">
            {accounts.map((a) => (
              <li key={a.accountId} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-[var(--fg)]">{a.email}</p>
                  <p className="text-xs text-[var(--fg-faint)]">
                    {a.sentToday}/{a.dailyLimit} sent today
                    {a.warmupStage < 5 && ` · warmup stage ${a.warmupStage}`}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant={a.utilization > 80 ? 'warning' : 'success'}>{a.utilization}%</Badge>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-4 text-sm text-[var(--fg-muted)]">
            <span>{unreadInbox} unread inbox</span>
            <span>{pendingScheduled} scheduled</span>
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-soft">
        <div className="border-b border-[var(--border)] px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Campaign performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-left text-[var(--fg-faint)]">
                <th className="px-6 py-3 font-medium">Campaign</th>
                <th className="px-6 py-3 font-medium">Sent</th>
                <th className="px-6 py-3 font-medium">Open</th>
                <th className="px-6 py-3 font-medium">Click</th>
                <th className="px-6 py-3 font-medium">Reply</th>
                <th className="px-6 py-3 font-medium">Won</th>
              </tr>
            </thead>
            <tbody>
              {performance.map((c) => (
                <tr key={c.campaignId} className="border-b border-[var(--border)] last:border-0">
                  <td className="px-6 py-3 font-medium text-[var(--fg)]">{c.campaignName}</td>
                  <td className="px-6 py-3 text-[var(--fg-muted)]">{c.sent}</td>
                  <td className="px-6 py-3 text-[var(--fg-muted)]">{c.openRate}%</td>
                  <td className="px-6 py-3 text-[var(--fg-muted)]">{c.clickRate}%</td>
                  <td className="px-6 py-3 text-[var(--fg-muted)]">{c.replyRate}%</td>
                  <td className="px-6 py-3">
                    <Badge variant="success">{c.won}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft">
        <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Recent activity</h2>
        <ul className="mt-4 space-y-3">
          {events.map((e) => {
            const lead = state.leads.find((l) => l.id === e.leadId);
            const campaign = state.campaigns.find((c) => c.id === e.campaignId);
            return (
              <li key={e.id} className="flex items-start justify-between gap-4 text-sm">
                <div>
                  <Badge variant={statusVariant[e.type] ?? 'muted'}>{e.type}</Badge>
                  <span className="ml-2 text-[var(--fg)]">
                    {lead ? `${lead.firstName} ${lead.lastName}` : 'Unknown lead'}
                  </span>
                  {campaign && (
                    <span className="text-[var(--fg-muted)]"> · {campaign.name}</span>
                  )}
                </div>
                <time className="shrink-0 text-[var(--fg-faint)]">
                  {formatDistanceToNow(new Date(e.createdAt), { addSuffix: true })}
                </time>
              </li>
            );
          })}
        </ul>
      </section>
    </OutreachShell>
  );
}
