'use client';

import {
  Radio,
  Smartphone,
  PenTool,
  Stamp,
  Coins,
  Ticket,
  Star,
  Tag,
  Scissors,
  ShieldCheck,
  Calendar,
  BookOpen,
  Store,
  Megaphone,
  Building2,
  Package,
  Users,
  QrCode,
  Sparkles,
  TrendingUp,
  ChefHat,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  radio: Radio,
  smartphone: Smartphone,
  'pen-tool': PenTool,
  stamp: Stamp,
  coins: Coins,
  ticket: Ticket,
  star: Star,
  tag: Tag,
  scissors: Scissors,
  shield: ShieldCheck,
  calendar: Calendar,
  'book-open': BookOpen,
  store: Store,
  megaphone: Megaphone,
  building: Building2,
  package: Package,
  users: Users,
  'qr-code': QrCode,
  sparkles: Sparkles,
  'trending-up': TrendingUp,
  'chef-hat': ChefHat,
};

export function TutorialIcon({
  name,
  size = 20,
  color = '#050505',
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  const Icon = ICONS[name] ?? Tag;
  return <Icon size={size} color={color} strokeWidth={2} />;
}
