import type {
  Campaign,
  CampaignStats,
  Lead,
  LeadStatus,
  OutreachEvent,
  OutreachState,
} from './types';

export interface DashboardMetrics {
  totalLeads: number;
  activeCampaigns: number;
  emailsSent: number;
  openRate: number;
  clickRate: number;
  replyRate: number;
  interestedCount: number;
  meetingsBooked: number;
  leadsWon: number;
  pipelineValue: number;
  bounceRate: number;
  unsubscribeRate: number;
}

export interface FunnelStage {
  label: string;
  count: number;
  color: string;
}

export interface CampaignPerformance extends CampaignStats {
  campaignId: string;
  campaignName: string;
  openRate: number;
  clickRate: number;
  replyRate: number;
  conversionRate: number;
}

export interface AccountHealth {
  accountId: string;
  email: string;
  sentToday: number;
  dailyLimit: number;
  utilization: number;
  warmupStage: number;
  status: string;
}

const INTEREST_STATUSES: LeadStatus[] = ['interested', 'meeting', 'won'];
const WON_STATUSES: LeadStatus[] = ['won'];

function rate(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;
  return Math.round((numerator / denominator) * 1000) / 10;
}

export function aggregateCampaignStats(campaigns: Campaign[]): CampaignStats {
  return campaigns.reduce<CampaignStats>(
    (acc, c) => ({
      sent: acc.sent + c.stats.sent,
      delivered: acc.delivered + c.stats.delivered,
      opened: acc.opened + c.stats.opened,
      clicked: acc.clicked + c.stats.clicked,
      replied: acc.replied + c.stats.replied,
      bounced: acc.bounced + c.stats.bounced,
      unsubscribed: acc.unsubscribed + c.stats.unsubscribed,
      interested: acc.interested + c.stats.interested,
      meetings: acc.meetings + c.stats.meetings,
      won: acc.won + c.stats.won,
    }),
    {
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      replied: 0,
      bounced: 0,
      unsubscribed: 0,
      interested: 0,
      meetings: 0,
      won: 0,
    },
  );
}

export function getDashboardMetrics(state: OutreachState): DashboardMetrics {
  const stats = aggregateCampaignStats(state.campaigns);
  const activeCampaigns = state.campaigns.filter((c) => c.status === 'active').length;
  const interestedCount = state.leads.filter((l) => INTEREST_STATUSES.includes(l.status)).length;
  const leadsWon = state.leads.filter((l) => WON_STATUSES.includes(l.status)).length;
  const meetingsBooked = state.leads.filter((l) => l.status === 'meeting').length;

  return {
    totalLeads: state.leads.length,
    activeCampaigns,
    emailsSent: stats.sent,
    openRate: rate(stats.opened, stats.delivered),
    clickRate: rate(stats.clicked, stats.delivered),
    replyRate: rate(stats.replied, stats.delivered),
    interestedCount,
    meetingsBooked,
    leadsWon,
    pipelineValue: interestedCount * 2500 + meetingsBooked * 5000 + leadsWon * 12000,
    bounceRate: rate(stats.bounced, stats.sent),
    unsubscribeRate: rate(stats.unsubscribed, stats.delivered),
  };
}

export function getLeadFunnel(leads: Lead[]): FunnelStage[] {
  const counts = {
    new: leads.filter((l) => l.status === 'new').length,
    contacted: leads.filter((l) => ['contacted', 'opened', 'clicked'].includes(l.status)).length,
    replied: leads.filter((l) => l.status === 'replied').length,
    interested: leads.filter((l) => l.status === 'interested').length,
    meeting: leads.filter((l) => l.status === 'meeting').length,
    won: leads.filter((l) => l.status === 'won').length,
  };

  return [
    { label: 'New', count: counts.new, color: '#6b6b80' },
    { label: 'Contacted', count: counts.contacted, color: '#3d3d56' },
    { label: 'Replied', count: counts.replied, color: '#e94560' },
    { label: 'Interested', count: counts.interested, color: '#f59e0b' },
    { label: 'Meeting', count: counts.meeting, color: '#10b981' },
    { label: 'Won', count: counts.won, color: '#059669' },
  ];
}

export function getCampaignPerformance(campaigns: Campaign[]): CampaignPerformance[] {
  return campaigns.map((c) => ({
    ...c.stats,
    campaignId: c.id,
    campaignName: c.name,
    openRate: rate(c.stats.opened, c.stats.delivered),
    clickRate: rate(c.stats.clicked, c.stats.delivered),
    replyRate: rate(c.stats.replied, c.stats.delivered),
    conversionRate: rate(c.stats.won, c.stats.sent),
  }));
}

export function getAccountHealth(state: OutreachState): AccountHealth[] {
  return state.accounts.map((a) => ({
    accountId: a.id,
    email: a.email,
    sentToday: a.sentToday,
    dailyLimit: a.dailyLimit,
    utilization: rate(a.sentToday, a.dailyLimit),
    warmupStage: a.warmupStage,
    status: a.status,
  }));
}

export function getRecentEvents(events: OutreachEvent[], limit = 10): OutreachEvent[] {
  return [...events].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

export function scoreLead(lead: Lead, events: OutreachEvent[]): number {
  let score = lead.score;
  const leadEvents = events.filter((e) => e.leadId === lead.id);
  for (const event of leadEvents) {
    switch (event.type) {
      case 'opened':
        score += 5;
        break;
      case 'clicked':
        score += 15;
        break;
      case 'replied':
        score += 30;
        break;
      case 'interested':
        score += 50;
        break;
      case 'meeting':
        score += 75;
        break;
      case 'won':
        score += 100;
        break;
      case 'bounced':
      case 'unsubscribed':
        score -= 50;
        break;
      default:
        break;
    }
  }
  return Math.max(0, Math.min(100, score));
}
