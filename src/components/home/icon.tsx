import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  Camera,
  Check,
  Clock,
  CodeXml,
  Copy,
  Globe,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Monitor,
  Paintbrush,
  Pause,
  Play,
  Plus,
  QrCode,
  Sparkles,
  Terminal,
  Trophy,
  User,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const ICONS = {
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  award: Award,
  bookOpen: BookOpen,
  brush: Paintbrush,
  calendar: CalendarDays,
  camera: Camera,
  check: Check,
  clock: Clock,
  close: X,
  code: CodeXml,
  copy: Copy,
  globe: Globe,
  lightbulb: Lightbulb,
  mail: Mail,
  mapPin: MapPin,
  megaphone: Megaphone,
  menu: Menu,
  monitor: Monitor,
  pause: Pause,
  play: Play,
  plus: Plus,
  qrCode: QrCode,
  sparkles: Sparkles,
  terminal: Terminal,
  trophy: Trophy,
  user: User,
  users: Users,
  zap: Globe,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  className?: string;
  label?: string;
  strokeWidth?: number;
};

/** Thin line icons (lucide). */
export function Icon({ name, className, label, strokeWidth = 1.75 }: IconProps) {
  const Glyph = ICONS[name];
  return (
    <Glyph
      className={cn("size-5 shrink-0", className)}
      strokeWidth={strokeWidth}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
