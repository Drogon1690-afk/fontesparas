import { ProProvider } from '@/components/ProProvider';

export default function JumbleToolsLayout({ children }: { children: React.ReactNode }) {
  return <ProProvider>{children}</ProProvider>;
}
