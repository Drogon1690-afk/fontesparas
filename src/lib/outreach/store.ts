import { createId } from './id';
import type { OutreachState } from './types';

const now = new Date().toISOString();
const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

export const STORAGE_KEY = 'meridian-outreach-v1';

export function createEmptyState(): OutreachState {
  return {
    accounts: [],
    leads: [],
    campaigns: [],
    templates: [],
    scheduled: [],
    inbox: [],
    events: [],
  };
}

export function createSeedState(): OutreachState {
  const account1 = {
    id: 'acc_demo1',
    name: 'Elena — Sales',
    email: 'elena@meridian.blog',
    provider: 'gmail' as const,
    dailyLimit: 50,
    sentToday: 12,
    warmupEnabled: true,
    warmupStage: 3,
    signature: '— Elena\nStaff Engineer, Meridian',
    status: 'active' as const,
    createdAt: daysAgo(30),
  };

  const account2 = {
    id: 'acc_demo2',
    name: 'Meridian Outreach',
    email: 'outreach@meridian.blog',
    provider: 'resend' as const,
    dailyLimit: 100,
    sentToday: 28,
    warmupEnabled: false,
    warmupStage: 5,
    signature: 'The Meridian Team\nhttps://meridian.blog',
    status: 'active' as const,
    createdAt: daysAgo(14),
  };

  const leads = [
    {
      id: 'lead_1',
      email: 'sarah.chen@acmecorp.io',
      firstName: 'Sarah',
      lastName: 'Chen',
      company: 'Acme Corp',
      title: 'VP Engineering',
      phone: '+1 415-555-0101',
      tags: ['enterprise', 'hot'],
      status: 'interested' as const,
      score: 72,
      campaignIds: ['camp_1'],
      lastContactedAt: daysAgo(2),
      notes: 'Asked about API integration timeline.',
      customFields: {},
      createdAt: daysAgo(10),
    },
    {
      id: 'lead_2',
      email: 'marcus.j@startup.dev',
      firstName: 'Marcus',
      lastName: 'Johnson',
      company: 'Startup.dev',
      title: 'CTO',
      phone: '',
      tags: ['startup'],
      status: 'replied' as const,
      score: 45,
      campaignIds: ['camp_1'],
      lastContactedAt: daysAgo(1),
      notes: '',
      customFields: {},
      createdAt: daysAgo(8),
    },
    {
      id: 'lead_3',
      email: 'priya@cloudscale.com',
      firstName: 'Priya',
      lastName: 'Patel',
      company: 'CloudScale',
      title: 'Head of DevOps',
      phone: '',
      tags: ['devops'],
      status: 'meeting' as const,
      score: 85,
      campaignIds: ['camp_1', 'camp_2'],
      lastContactedAt: daysAgo(3),
      notes: 'Demo scheduled for Thursday 2pm.',
      customFields: {},
      createdAt: daysAgo(15),
    },
    {
      id: 'lead_4',
      email: 'alex.kim@bigco.com',
      firstName: 'Alex',
      lastName: 'Kim',
      company: 'BigCo',
      title: 'Director of Product',
      phone: '',
      tags: [],
      status: 'won' as const,
      score: 95,
      campaignIds: ['camp_2'],
      lastContactedAt: daysAgo(5),
      notes: 'Signed annual contract.',
      customFields: {},
      createdAt: daysAgo(45),
    },
    {
      id: 'lead_5',
      email: 'jordan@tech.io',
      firstName: 'Jordan',
      lastName: 'Lee',
      company: 'Tech.io',
      title: 'Engineering Manager',
      phone: '',
      tags: ['follow-up'],
      status: 'opened' as const,
      score: 20,
      campaignIds: ['camp_1'],
      lastContactedAt: daysAgo(0),
      notes: '',
      customFields: {},
      createdAt: daysAgo(3),
    },
    {
      id: 'lead_6',
      email: 'taylor@saas.co',
      firstName: 'Taylor',
      lastName: 'Wright',
      company: 'SaaS Co',
      title: 'CEO',
      phone: '',
      tags: ['enterprise'],
      status: 'new' as const,
      score: 10,
      campaignIds: [],
      notes: '',
      customFields: {},
      createdAt: daysAgo(1),
    },
  ];

  const camp1Stats = {
    sent: 156,
    delivered: 152,
    opened: 89,
    clicked: 34,
    replied: 18,
    bounced: 4,
    unsubscribed: 2,
    interested: 6,
    meetings: 3,
    won: 1,
  };

  const camp2Stats = {
    sent: 84,
    delivered: 82,
    opened: 41,
    clicked: 19,
    replied: 9,
    bounced: 2,
    unsubscribed: 1,
    interested: 3,
    meetings: 1,
    won: 1,
  };

  const campaigns = [
    {
      id: 'camp_1',
      name: 'Q2 Enterprise Outreach',
      description: 'Multi-touch sequence for VP+ engineering leaders.',
      status: 'active' as const,
      accountId: account1.id,
      leadIds: ['lead_1', 'lead_2', 'lead_3', 'lead_5'],
      sequence: [
        {
          id: 'step_1',
          order: 1,
          subject: 'Quick question about {{company}} engineering velocity',
          body: 'Hi {{firstName}},\n\nI noticed {{company}} is scaling fast. We help engineering teams cut deployment friction by 40%.\n\nWould a 15-minute call this week make sense?\n\nBest,\nElena',
          delayDays: 0,
          variants: [
            { id: 'v1', subject: 'Quick question about {{company}} engineering velocity', weight: 50 },
            { id: 'v2', subject: '{{firstName}}, thought of {{company}}', weight: 50 },
          ],
        },
        {
          id: 'step_2',
          order: 2,
          subject: 'Re: engineering velocity at {{company}}',
          body: 'Hi {{firstName}},\n\nJust bumping this — happy to share a 2-min loom on how teams like yours ship faster.\n\nWorth a look?',
          delayDays: 3,
        },
        {
          id: 'step_3',
          order: 3,
          subject: 'Last note — {{company}}',
          body: 'Hi {{firstName}},\n\nI will close the loop here. If timing is off, no worries at all.\n\nFeel free to reach out whenever priorities shift.',
          delayDays: 5,
        },
      ],
      schedule: {
        timezone: 'America/Los_Angeles',
        sendWindowStart: '09:00',
        sendWindowEnd: '17:00',
        skipWeekends: true,
        dailyCap: 25,
      },
      stats: camp1Stats,
      abTestEnabled: true,
      createdAt: daysAgo(20),
      updatedAt: daysAgo(1),
    },
    {
      id: 'camp_2',
      name: 'Product Launch — Warm Leads',
      description: 'Re-engage past contacts for new feature launch.',
      status: 'active' as const,
      accountId: account2.id,
      leadIds: ['lead_3', 'lead_4'],
      sequence: [
        {
          id: 'step_4',
          order: 1,
          subject: 'New: real-time collaboration for {{company}}',
          body: 'Hi {{firstName}},\n\nWe just shipped something your team might love — real-time co-editing with audit trails.\n\nWant early access?',
          delayDays: 0,
        },
      ],
      schedule: {
        timezone: 'America/Los_Angeles',
        sendWindowStart: '08:00',
        sendWindowEnd: '18:00',
        skipWeekends: false,
        dailyCap: 40,
      },
      stats: camp2Stats,
      abTestEnabled: false,
      createdAt: daysAgo(10),
      updatedAt: daysAgo(2),
    },
  ];

  const templates = [
    {
      id: 'tpl_1',
      name: 'Cold intro — value first',
      subject: 'Idea for {{company}}',
      body: 'Hi {{firstName}},\n\n[Your value prop here]\n\nOpen to a quick chat?',
      category: 'Cold outreach',
      createdAt: daysAgo(30),
    },
    {
      id: 'tpl_2',
      name: 'Follow-up bump',
      subject: 'Re: {{company}}',
      body: 'Hi {{firstName}},\n\nCircling back on my last note. Still relevant?',
      category: 'Follow-up',
      createdAt: daysAgo(20),
    },
    {
      id: 'tpl_3',
      name: 'Meeting confirmation',
      subject: 'Confirmed: our call on {{date}}',
      body: 'Hi {{firstName}},\n\nLooking forward to our conversation. Here is the calendar link: [link]',
      category: 'Meeting',
      createdAt: daysAgo(10),
    },
  ];

  const scheduled = [
    {
      id: 'sched_1',
      campaignId: 'camp_1',
      leadId: 'lead_5',
      accountId: account1.id,
      stepId: 'step_2',
      subject: 'Re: engineering velocity at Tech.io',
      body: 'Hi Jordan,\n\nJust bumping this...',
      scheduledAt: new Date(Date.now() + 3600000 * 4).toISOString(),
      status: 'pending' as const,
    },
    {
      id: 'sched_2',
      campaignId: 'camp_1',
      leadId: 'lead_6',
      accountId: account1.id,
      stepId: 'step_1',
      subject: 'Quick question about SaaS Co engineering velocity',
      body: 'Hi Taylor,\n\nI noticed SaaS Co is scaling fast...',
      scheduledAt: new Date(Date.now() + 86400000).toISOString(),
      status: 'pending' as const,
    },
  ];

  const inbox = [
    {
      id: 'inb_1',
      accountId: account1.id,
      from: 'sarah.chen@acmecorp.io',
      to: account1.email,
      subject: 'Re: Quick question about Acme Corp engineering velocity',
      body: 'Hi Elena,\n\nThis is interesting — can you share pricing and a case study?\n\nSarah',
      direction: 'inbound' as const,
      read: false,
      starred: true,
      archived: false,
      leadId: 'lead_1',
      campaignId: 'camp_1',
      threadId: 'thread_1',
      createdAt: daysAgo(0),
    },
    {
      id: 'inb_2',
      accountId: account1.id,
      from: account1.email,
      to: 'marcus.j@startup.dev',
      subject: 'Quick question about Startup.dev engineering velocity',
      body: 'Hi Marcus,\n\nI noticed Startup.dev is scaling fast...',
      direction: 'outbound' as const,
      read: true,
      starred: false,
      archived: false,
      leadId: 'lead_2',
      campaignId: 'camp_1',
      threadId: 'thread_2',
      createdAt: daysAgo(1),
    },
    {
      id: 'inb_3',
      accountId: account1.id,
      from: 'marcus.j@startup.dev',
      to: account1.email,
      subject: 'Re: Quick question about Startup.dev engineering velocity',
      body: 'Thanks Elena — send me more info and I will loop in my team.',
      direction: 'inbound' as const,
      read: true,
      starred: false,
      archived: false,
      leadId: 'lead_2',
      campaignId: 'camp_1',
      threadId: 'thread_2',
      createdAt: daysAgo(0),
    },
    {
      id: 'inb_4',
      accountId: account2.id,
      from: 'alex.kim@bigco.com',
      to: account2.email,
      subject: 'Re: New: real-time collaboration for BigCo',
      body: 'We are ready to move forward. Send the contract.',
      direction: 'inbound' as const,
      read: true,
      starred: true,
      archived: false,
      leadId: 'lead_4',
      campaignId: 'camp_2',
      threadId: 'thread_3',
      createdAt: daysAgo(5),
    },
  ];

  const events = [
    { id: createId('evt'), type: 'replied' as const, campaignId: 'camp_1', leadId: 'lead_1', accountId: account1.id, createdAt: daysAgo(0) },
    { id: createId('evt'), type: 'interested' as const, campaignId: 'camp_1', leadId: 'lead_1', accountId: account1.id, createdAt: daysAgo(0) },
    { id: createId('evt'), type: 'meeting' as const, campaignId: 'camp_1', leadId: 'lead_3', accountId: account1.id, createdAt: daysAgo(3) },
    { id: createId('evt'), type: 'won' as const, campaignId: 'camp_2', leadId: 'lead_4', accountId: account2.id, createdAt: daysAgo(5) },
    { id: createId('evt'), type: 'opened' as const, campaignId: 'camp_1', leadId: 'lead_5', accountId: account1.id, createdAt: daysAgo(0) },
  ];

  return {
    accounts: [account1, account2],
    leads,
    campaigns,
    templates,
    scheduled,
    inbox,
    events,
  };
}

export function loadState(): OutreachState {
  if (typeof window === 'undefined') return createSeedState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    return JSON.parse(raw) as OutreachState;
  } catch {
    return createSeedState();
  }
}

export function saveState(state: OutreachState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function outreachReducer(state: OutreachState, action: import('./types').OutreachAction): OutreachState {
  switch (action.type) {
    case 'HYDRATE':
    case 'RESET':
      return action.payload;
    case 'ADD_ACCOUNT':
      return { ...state, accounts: [...state.accounts, action.payload] };
    case 'UPDATE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.map((a) => (a.id === action.payload.id ? action.payload : a)),
      };
    case 'DELETE_ACCOUNT':
      return { ...state, accounts: state.accounts.filter((a) => a.id !== action.payload.id) };
    case 'ADD_LEAD':
      return { ...state, leads: [...state.leads, action.payload] };
    case 'UPDATE_LEAD':
      return {
        ...state,
        leads: state.leads.map((l) => (l.id === action.payload.id ? action.payload : l)),
      };
    case 'DELETE_LEAD':
      return { ...state, leads: state.leads.filter((l) => l.id !== action.payload.id) };
    case 'IMPORT_LEADS':
      return { ...state, leads: [...state.leads, ...action.payload] };
    case 'ADD_CAMPAIGN':
      return { ...state, campaigns: [...state.campaigns, action.payload] };
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map((c) => (c.id === action.payload.id ? action.payload : c)),
      };
    case 'DELETE_CAMPAIGN':
      return { ...state, campaigns: state.campaigns.filter((c) => c.id !== action.payload.id) };
    case 'ADD_TEMPLATE':
      return { ...state, templates: [...state.templates, action.payload] };
    case 'UPDATE_TEMPLATE':
      return {
        ...state,
        templates: state.templates.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };
    case 'DELETE_TEMPLATE':
      return { ...state, templates: state.templates.filter((t) => t.id !== action.payload.id) };
    case 'SCHEDULE_EMAIL':
      return { ...state, scheduled: [...state.scheduled, action.payload] };
    case 'UPDATE_SCHEDULED':
      return {
        ...state,
        scheduled: state.scheduled.map((s) => (s.id === action.payload.id ? action.payload : s)),
      };
    case 'ADD_INBOX':
      return { ...state, inbox: [action.payload, ...state.inbox] };
    case 'UPDATE_INBOX':
      return {
        ...state,
        inbox: state.inbox.map((m) => (m.id === action.payload.id ? action.payload : m)),
      };
    case 'ADD_EVENT':
      return { ...state, events: [action.payload, ...state.events] };
    default:
      return state;
  }
}
