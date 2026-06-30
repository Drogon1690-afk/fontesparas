import { describe, expect, it } from 'vitest';
import { getDashboardMetrics, getLeadFunnel } from './analytics';
import { personalize } from './personalization';
import { createSeedState } from './store';
import type { Lead } from './types';

describe('outreach personalization', () => {
  const lead: Lead = {
    id: '1',
    email: 'test@example.com',
    firstName: 'Jane',
    lastName: 'Doe',
    company: 'Acme',
    title: 'CEO',
    phone: '',
    tags: [],
    status: 'new',
    score: 10,
    campaignIds: [],
    notes: '',
    customFields: {},
    createdAt: new Date().toISOString(),
  };

  it('replaces merge tags', () => {
    const result = personalize('Hi {{firstName}} at {{company}}', lead);
    expect(result).toBe('Hi Jane at Acme');
  });
});

describe('outreach analytics', () => {
  it('computes dashboard metrics from seed data', () => {
    const state = createSeedState();
    const metrics = getDashboardMetrics(state);
    expect(metrics.totalLeads).toBeGreaterThan(0);
    expect(metrics.emailsSent).toBeGreaterThan(0);
  });

  it('builds lead funnel', () => {
    const state = createSeedState();
    const funnel = getLeadFunnel(state.leads);
    expect(funnel.length).toBe(6);
    expect(funnel.some((s) => s.count > 0)).toBe(true);
  });
});
