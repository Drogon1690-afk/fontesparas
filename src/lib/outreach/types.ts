export type AccountProvider = 'gmail' | 'outlook' | 'smtp' | 'resend';
export type AccountStatus = 'active' | 'paused' | 'disconnected' | 'warming';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'opened'
  | 'clicked'
  | 'replied'
  | 'interested'
  | 'meeting'
  | 'won'
  | 'lost'
  | 'unsubscribed'
  | 'bounced';

export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed';
export type ScheduledStatus = 'pending' | 'sent' | 'failed' | 'cancelled';
export type MessageDirection = 'inbound' | 'outbound';

export interface EmailAccount {
  id: string;
  name: string;
  email: string;
  provider: AccountProvider;
  dailyLimit: number;
  sentToday: number;
  warmupEnabled: boolean;
  warmupStage: number;
  signature: string;
  status: AccountStatus;
  createdAt: string;
}

export interface Lead {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  company: string;
  title: string;
  phone: string;
  tags: string[];
  status: LeadStatus;
  score: number;
  campaignIds: string[];
  lastContactedAt?: string;
  notes: string;
  customFields: Record<string, string>;
  createdAt: string;
}

export interface EmailVariant {
  id: string;
  subject: string;
  weight: number;
}

export interface SequenceStep {
  id: string;
  order: number;
  subject: string;
  body: string;
  delayDays: number;
  variants?: EmailVariant[];
}

export interface CampaignSchedule {
  timezone: string;
  sendWindowStart: string;
  sendWindowEnd: string;
  skipWeekends: boolean;
  dailyCap: number;
}

export interface CampaignStats {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  replied: number;
  bounced: number;
  unsubscribed: number;
  interested: number;
  meetings: number;
  won: number;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  status: CampaignStatus;
  accountId: string;
  leadIds: string[];
  sequence: SequenceStep[];
  schedule: CampaignSchedule;
  stats: CampaignStats;
  abTestEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  category: string;
  createdAt: string;
}

export interface ScheduledEmail {
  id: string;
  campaignId: string;
  leadId: string;
  accountId: string;
  stepId: string;
  subject: string;
  body: string;
  scheduledAt: string;
  status: ScheduledStatus;
  error?: string;
}

export interface InboxMessage {
  id: string;
  accountId: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  direction: MessageDirection;
  read: boolean;
  starred: boolean;
  archived: boolean;
  leadId?: string;
  campaignId?: string;
  threadId: string;
  createdAt: string;
}

export interface OutreachEvent {
  id: string;
  type:
    | 'sent'
    | 'delivered'
    | 'opened'
    | 'clicked'
    | 'replied'
    | 'bounced'
    | 'unsubscribed'
    | 'interested'
    | 'meeting'
    | 'won'
    | 'lost';
  campaignId?: string;
  leadId?: string;
  accountId?: string;
  metadata?: Record<string, string>;
  createdAt: string;
}

export interface OutreachState {
  accounts: EmailAccount[];
  leads: Lead[];
  campaigns: Campaign[];
  templates: EmailTemplate[];
  scheduled: ScheduledEmail[];
  inbox: InboxMessage[];
  events: OutreachEvent[];
}

export type OutreachAction =
  | { type: 'HYDRATE'; payload: OutreachState }
  | { type: 'ADD_ACCOUNT'; payload: EmailAccount }
  | { type: 'UPDATE_ACCOUNT'; payload: EmailAccount }
  | { type: 'DELETE_ACCOUNT'; payload: { id: string } }
  | { type: 'ADD_LEAD'; payload: Lead }
  | { type: 'UPDATE_LEAD'; payload: Lead }
  | { type: 'DELETE_LEAD'; payload: { id: string } }
  | { type: 'IMPORT_LEADS'; payload: Lead[] }
  | { type: 'ADD_CAMPAIGN'; payload: Campaign }
  | { type: 'UPDATE_CAMPAIGN'; payload: Campaign }
  | { type: 'DELETE_CAMPAIGN'; payload: { id: string } }
  | { type: 'ADD_TEMPLATE'; payload: EmailTemplate }
  | { type: 'UPDATE_TEMPLATE'; payload: EmailTemplate }
  | { type: 'DELETE_TEMPLATE'; payload: { id: string } }
  | { type: 'SCHEDULE_EMAIL'; payload: ScheduledEmail }
  | { type: 'UPDATE_SCHEDULED'; payload: ScheduledEmail }
  | { type: 'ADD_INBOX'; payload: InboxMessage }
  | { type: 'UPDATE_INBOX'; payload: InboxMessage }
  | { type: 'ADD_EVENT'; payload: OutreachEvent }
  | { type: 'RESET'; payload: OutreachState };
