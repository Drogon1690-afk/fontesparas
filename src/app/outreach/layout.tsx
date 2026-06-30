import type { Metadata } from 'next';
import { OutreachProvider } from '@/components/outreach/OutreachProvider';
import { siteConfig } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: `Outreach | ${siteConfig.name}`,
  description:
    'Email outreach platform with bulk sending, multi-campaign sequences, per-account inboxes, scheduling, and pipeline analytics.',
  path: '/outreach',
});

export default function OutreachLayout({ children }: { children: React.ReactNode }) {
  return <OutreachProvider>{children}</OutreachProvider>;
}
