'use client';

import {
  getCampaignPerformance,
  getDashboardMetrics,
  getLeadFunnel,
} from '@/lib/outreach/analytics';
import { useOutreach } from './OutreachProvider';
import { OutreachShell, StatCard } from './ui';

export function AnalyticsView() {
  const { state } = useOutreach();
  const metrics = getDashboardMetrics(state);
  const funnel = getLeadFunnel(state.leads);
  const campaigns = getCampaignPerformance(state.campaigns);

  const interestBreakdown = [
    { label: 'Opened', value: state.campaigns.reduce((s, c) => s + c.stats.opened, 0), pct: metrics.openRate },
    { label: 'Clicked', value: state.campaigns.reduce((s, c) => s + c.stats.clicked, 0), pct: metrics.clickRate },
    { label: 'Replied', value: state.campaigns.reduce((s, c) => s + c.stats.replied, 0), pct: metrics.replyRate },
    { label: 'Interested', value: metrics.interestedCount, pct: null },
    { label: 'Meetings', value: metrics.meetingsBooked, pct: null },
    { label: 'Won', value: metrics.leadsWon, pct: null },
  ];

  return (
    <OutreachShell
      title="Analytics"
      description="Track engagement, interest signals, pipeline conversion, and deliverability health."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open rate" value={`${metrics.openRate}%`} trend="up" />
        <StatCard label="Click rate" value={`${metrics.clickRate}%`} />
        <StatCard label="Reply rate" value={`${metrics.replyRate}%`} trend="up" />
        <StatCard label="Bounce rate" value={`${metrics.bounceRate}%`} trend={metrics.bounceRate > 3 ? 'down' : 'neutral'} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Interest & conversion</h2>
          <ul className="mt-6 space-y-4">
            {interestBreakdown.map((item) => (
              <li key={item.label} className="flex items-center justify-between">
                <span className="text-[var(--fg-muted)]">{item.label}</span>
                <div className="text-right">
                  <span className="font-display text-xl font-semibold text-[var(--fg)]">{item.value}</span>
                  {item.pct !== null && (
                    <span className="ml-2 text-sm text-[var(--fg-faint)]">{item.pct}%</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Pipeline funnel</h2>
          <div className="mt-6 flex items-end justify-between gap-2" style={{ minHeight: 200 }}>
            {funnel.map((stage) => {
              const max = Math.max(...funnel.map((s) => s.count), 1);
              const height = Math.max(24, (stage.count / max) * 160);
              return (
                <div key={stage.label} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--fg)]">{stage.count}</span>
                  <div
                    className="w-full rounded-t-md transition-all"
                    style={{ height, backgroundColor: stage.color }}
                  />
                  <span className="text-xs text-[var(--fg-faint)]">{stage.label}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-soft">
        <div className="border-b border-[var(--border)] px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Campaign breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-left text-[var(--fg-faint)]">
                <th className="px-6 py-3 font-medium">Campaign</th>
                <th className="px-6 py-3 font-medium">Delivered</th>
                <th className="px-6 py-3 font-medium">Open %</th>
                <th className="px-6 py-3 font-medium">Click %</th>
                <th className="px-6 py-3 font-medium">Reply %</th>
                <th className="px-6 py-3 font-medium">Conversion</th>
                <th className="px-6 py-3 font-medium">Unsubs</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.campaignId} className="border-b border-[var(--border)] last:border-0">
                  <td className="px-6 py-3 font-medium text-[var(--fg)]">{c.campaignName}</td>
                  <td className="px-6 py-3">{c.delivered}</td>
                  <td className="px-6 py-3">{c.openRate}%</td>
                  <td className="px-6 py-3">{c.clickRate}%</td>
                  <td className="px-6 py-3">{c.replyRate}%</td>
                  <td className="px-6 py-3">{c.conversionRate}%</td>
                  <td className="px-6 py-3">{c.unsubscribed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Pipeline value" value={`$${metrics.pipelineValue.toLocaleString()}`} sub="Estimated from stage weights" />
        <StatCard label="Meetings booked" value={metrics.meetingsBooked} sub="From interested leads" trend="up" />
        <StatCard label="Leads won" value={metrics.leadsWon} sub={`${metrics.unsubscribeRate}% unsub rate`} trend="up" />
      </section>
    </OutreachShell>
  );
}
