'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createId } from '@/lib/outreach/id';
import { sendEmail, getDueScheduled } from '@/lib/outreach/mailer';
import {
  createSeedState,
  loadState,
  outreachReducer,
  saveState,
} from '@/lib/outreach/store';
import type {
  Campaign,
  EmailAccount,
  EmailTemplate,
  InboxMessage,
  Lead,
  OutreachState,
  ScheduledEmail,
} from '@/lib/outreach/types';

interface OutreachContextValue {
  state: OutreachState;
  hydrated: boolean;
  addAccount: (data: Omit<EmailAccount, 'id' | 'createdAt' | 'sentToday'>) => void;
  updateAccount: (account: EmailAccount) => void;
  deleteAccount: (id: string) => void;
  addLead: (data: Omit<Lead, 'id' | 'createdAt'>) => void;
  updateLead: (lead: Lead) => void;
  deleteLead: (id: string) => void;
  importLeads: (leads: Omit<Lead, 'id' | 'createdAt'>[]) => void;
  addCampaign: (data: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt' | 'stats'>) => void;
  updateCampaign: (campaign: Campaign) => void;
  deleteCampaign: (id: string) => void;
  addTemplate: (data: Omit<EmailTemplate, 'id' | 'createdAt'>) => void;
  updateTemplate: (template: EmailTemplate) => void;
  deleteTemplate: (id: string) => void;
  scheduleEmail: (data: Omit<ScheduledEmail, 'id' | 'status'>) => void;
  cancelScheduled: (id: string) => void;
  sendNow: (scheduledId: string) => Promise<boolean>;
  sendBulkToCampaign: (campaignId: string, leadIds?: string[]) => Promise<{ sent: number; failed: number }>;
  markInboxRead: (id: string, read?: boolean) => void;
  toggleInboxStar: (id: string) => void;
  archiveInbox: (id: string) => void;
  resetDemo: () => void;
}

const OutreachContext = createContext<OutreachContextValue | null>(null);

export function OutreachProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(outreachReducer, createSeedState());
  const [hydrated, setHydrated] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    dispatch({ type: 'HYDRATE', payload: loadState() });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const interval = setInterval(() => {
      const due = getDueScheduled(stateRef.current.scheduled);
      for (const item of due) {
        void processScheduled(item.id);
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [hydrated]);

  const processScheduled = useCallback(async (scheduledId: string) => {
    const current = stateRef.current;
    const item = current.scheduled.find((s) => s.id === scheduledId);
    if (!item || item.status !== 'pending') return;

    const account = current.accounts.find((a) => a.id === item.accountId);
    const lead = current.leads.find((l) => l.id === item.leadId);
    if (!account || !lead) {
      dispatch({
        type: 'UPDATE_SCHEDULED',
        payload: { ...item, status: 'failed', error: 'Account or lead not found' },
      });
      return;
    }

    const result = await sendEmail({
      account,
      lead,
      subject: item.subject,
      body: item.body,
      campaignId: item.campaignId,
    });

    if (result.success) {
      dispatch({
        type: 'UPDATE_SCHEDULED',
        payload: { ...item, status: 'sent' },
      });
      dispatch({
        type: 'UPDATE_ACCOUNT',
        payload: { ...account, sentToday: account.sentToday + 1 },
      });
      const outMsg: InboxMessage = {
        id: createId('inb'),
        accountId: account.id,
        from: account.email,
        to: lead.email,
        subject: item.subject,
        body: item.body,
        direction: 'outbound',
        read: true,
        starred: false,
        archived: false,
        leadId: lead.id,
        campaignId: item.campaignId,
        threadId: createId('thread'),
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_INBOX', payload: outMsg });
      dispatch({
        type: 'UPDATE_LEAD',
        payload: {
          ...lead,
          status: lead.status === 'new' ? 'contacted' : lead.status,
          lastContactedAt: new Date().toISOString(),
        },
      });
      dispatch({
        type: 'ADD_EVENT',
        payload: {
          id: createId('evt'),
          type: 'sent',
          campaignId: item.campaignId,
          leadId: lead.id,
          accountId: account.id,
          createdAt: new Date().toISOString(),
        },
      });
    } else {
      dispatch({
        type: 'UPDATE_SCHEDULED',
        payload: { ...item, status: 'failed', error: result.error },
      });
    }
  }, []);

  const value = useMemo<OutreachContextValue>(() => ({
    state,
    hydrated,
    addAccount: (data) => {
      dispatch({
        type: 'ADD_ACCOUNT',
        payload: {
          ...data,
          id: createId('acc'),
          sentToday: 0,
          createdAt: new Date().toISOString(),
        },
      });
    },
    updateAccount: (account) => dispatch({ type: 'UPDATE_ACCOUNT', payload: account }),
    deleteAccount: (id) => dispatch({ type: 'DELETE_ACCOUNT', payload: { id } }),
    addLead: (data) => {
      dispatch({
        type: 'ADD_LEAD',
        payload: { ...data, id: createId('lead'), createdAt: new Date().toISOString() },
      });
    },
    updateLead: (lead) => dispatch({ type: 'UPDATE_LEAD', payload: lead }),
    deleteLead: (id) => dispatch({ type: 'DELETE_LEAD', payload: { id } }),
    importLeads: (leads) => {
      dispatch({
        type: 'IMPORT_LEADS',
        payload: leads.map((l) => ({
          ...l,
          id: createId('lead'),
          createdAt: new Date().toISOString(),
        })),
      });
    },
    addCampaign: (data) => {
      const now = new Date().toISOString();
      dispatch({
        type: 'ADD_CAMPAIGN',
        payload: {
          ...data,
          id: createId('camp'),
          stats: {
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
          createdAt: now,
          updatedAt: now,
        },
      });
    },
    updateCampaign: (campaign) =>
      dispatch({
        type: 'UPDATE_CAMPAIGN',
        payload: { ...campaign, updatedAt: new Date().toISOString() },
      }),
    deleteCampaign: (id) => dispatch({ type: 'DELETE_CAMPAIGN', payload: { id } }),
    addTemplate: (data) => {
      dispatch({
        type: 'ADD_TEMPLATE',
        payload: { ...data, id: createId('tpl'), createdAt: new Date().toISOString() },
      });
    },
    updateTemplate: (template) => dispatch({ type: 'UPDATE_TEMPLATE', payload: template }),
    deleteTemplate: (id) => dispatch({ type: 'DELETE_TEMPLATE', payload: { id } }),
    scheduleEmail: (data) => {
      dispatch({
        type: 'SCHEDULE_EMAIL',
        payload: { ...data, id: createId('sched'), status: 'pending' },
      });
    },
    cancelScheduled: (id) => {
      const item = state.scheduled.find((s) => s.id === id);
      if (item) {
        dispatch({ type: 'UPDATE_SCHEDULED', payload: { ...item, status: 'cancelled' } });
      }
    },
    sendNow: async (scheduledId) => {
      await processScheduled(scheduledId);
      return true;
    },
    sendBulkToCampaign: async (campaignId, leadIds) => {
      const campaign = state.campaigns.find((c) => c.id === campaignId);
      const account = state.accounts.find((a) => a.id === campaign?.accountId);
      if (!campaign || !account || campaign.sequence.length === 0) {
        return { sent: 0, failed: 0 };
      }
      const step = campaign.sequence[0];
      const targets = state.leads.filter(
        (l) =>
          (leadIds ? leadIds.includes(l.id) : campaign.leadIds.includes(l.id)) &&
          !['unsubscribed', 'bounced', 'won', 'lost'].includes(l.status),
      );
      let sent = 0;
      let failed = 0;
      for (const lead of targets) {
        if (account.sentToday + sent >= account.dailyLimit) break;
        const subject =
          step.variants && campaign.abTestEnabled
            ? step.variants[Math.floor(Math.random() * step.variants.length)].subject
            : step.subject;
        const result = await sendEmail({
          account: { ...account, sentToday: account.sentToday + sent },
          lead,
          subject,
          body: step.body,
          campaignId,
        });
        if (result.success) {
          sent++;
          dispatch({
            type: 'UPDATE_CAMPAIGN',
            payload: {
              ...campaign,
              stats: { ...campaign.stats, sent: campaign.stats.sent + 1, delivered: campaign.stats.delivered + 1 },
              updatedAt: new Date().toISOString(),
            },
          });
          dispatch({
            type: 'UPDATE_LEAD',
            payload: {
              ...lead,
              status: 'contacted',
              lastContactedAt: new Date().toISOString(),
            },
          });
        } else {
          failed++;
        }
      }
      if (sent > 0) {
        dispatch({
          type: 'UPDATE_ACCOUNT',
          payload: { ...account, sentToday: account.sentToday + sent },
        });
      }
      return { sent, failed };
    },
    markInboxRead: (id, read = true) => {
      const msg = state.inbox.find((m) => m.id === id);
      if (msg) dispatch({ type: 'UPDATE_INBOX', payload: { ...msg, read } });
    },
    toggleInboxStar: (id) => {
      const msg = state.inbox.find((m) => m.id === id);
      if (msg) dispatch({ type: 'UPDATE_INBOX', payload: { ...msg, starred: !msg.starred } });
    },
    archiveInbox: (id) => {
      const msg = state.inbox.find((m) => m.id === id);
      if (msg) dispatch({ type: 'UPDATE_INBOX', payload: { ...msg, archived: true } });
    },
    resetDemo: () => dispatch({ type: 'RESET', payload: createSeedState() }),
  }), [state, hydrated, processScheduled]);

  return <OutreachContext.Provider value={value}>{children}</OutreachContext.Provider>;
}

export function useOutreach() {
  const ctx = useContext(OutreachContext);
  if (!ctx) throw new Error('useOutreach must be used within OutreachProvider');
  return ctx;
}
