import { Gamepad2, Globe, House, LayoutDashboard, PenTool, Server, ShieldCheck, Smartphone, Sparkles, Swords, Zap, type LucideIcon, type LucideProps } from 'lucide-react';
import type { IconKey } from '@/lib/types';

const ICONS: Record<IconKey, LucideIcon> = {
  zap: Zap,
  shield: ShieldCheck,
  swords: Swords,
  house: House,
  globe: Globe,
  dashboard: LayoutDashboard,
  smartphone: Smartphone,
  sparkles: Sparkles,
  gamepad: Gamepad2,
  server: Server,
  pen: PenTool,
};

export function KeyIcon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
}
