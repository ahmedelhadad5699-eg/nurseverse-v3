import React from 'react';
import Activity from 'lucide-react-native/icons/activity';
import BadgeCheck from 'lucide-react-native/icons/badge-check';
import BedDouble from 'lucide-react-native/icons/bed-double';
import Bell from 'lucide-react-native/icons/bell';
import BookOpen from 'lucide-react-native/icons/book-open';
import Brain from 'lucide-react-native/icons/brain';
import Briefcase from 'lucide-react-native/icons/briefcase';
import Calculator from 'lucide-react-native/icons/calculator';
import CalendarDays from 'lucide-react-native/icons/calendar-days';
import ChartColumn from 'lucide-react-native/icons/chart-column';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import Circle from 'lucide-react-native/icons/circle';
import ClipboardCheck from 'lucide-react-native/icons/clipboard-check';
import Compass from 'lucide-react-native/icons/compass';
import Droplets from 'lucide-react-native/icons/droplets';
import FilePen from 'lucide-react-native/icons/file-pen';
import Flame from 'lucide-react-native/icons/flame';
import FlaskConical from 'lucide-react-native/icons/flask-conical';
import GitBranch from 'lucide-react-native/icons/git-branch';
import GlassWater from 'lucide-react-native/icons/glass-water';
import GraduationCap from 'lucide-react-native/icons/graduation-cap';
import HeartPulse from 'lucide-react-native/icons/heart-pulse';
import IdCard from 'lucide-react-native/icons/id-card';
import Info from 'lucide-react-native/icons/info';
import Layers from 'lucide-react-native/icons/layers';
import Languages from 'lucide-react-native/icons/languages';
import Library from 'lucide-react-native/icons/library';
import Mail from 'lucide-react-native/icons/mail';
import MessagesSquare from 'lucide-react-native/icons/messages-square';
import Orbit from 'lucide-react-native/icons/orbit';
import PenLine from 'lucide-react-native/icons/pen-line';
import PersonStanding from 'lucide-react-native/icons/person-standing';
import Pill from 'lucide-react-native/icons/pill';
import RotateCcw from 'lucide-react-native/icons/rotate-ccw';
import Route from 'lucide-react-native/icons/route';
import Scale from 'lucide-react-native/icons/scale';
import School from 'lucide-react-native/icons/school';
import Settings from 'lucide-react-native/icons/settings';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import ShoppingBag from 'lucide-react-native/icons/shopping-bag';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Star from 'lucide-react-native/icons/star';
import Stethoscope from 'lucide-react-native/icons/stethoscope';
import Target from 'lucide-react-native/icons/target';
import TestTube from 'lucide-react-native/icons/test-tube';
import Timer from 'lucide-react-native/icons/timer';
import Trophy from 'lucide-react-native/icons/trophy';
import User from 'lucide-react-native/icons/user';
import UserRound from 'lucide-react-native/icons/user-round';
import Users from 'lucide-react-native/icons/users';
import Video from 'lucide-react-native/icons/video';
import Volume2 from 'lucide-react-native/icons/volume-2';
import Weight from 'lucide-react-native/icons/weight';
import type { LucideIcon as LucideIconComponent } from 'lucide-react-native';
import { COLORS } from '../theme';

/**
 * Lucide icons (ISC/MIT-licensed open source, free-only rule) behind one
 * wrapper so screens never import icon sets directly and every glyph
 * inherits the locked identity tokens (cyan #00F2FE on navy) by default.
 * Only icons actually used are registered here. Each icon is imported
 * from its own `lucide-react-native/icons/<name>` subpath: Metro does
 * not tree-shake the package barrel, so a named import from
 * 'lucide-react-native' bundled all ~2,180 icons (~1.12 MB measured in
 * the Phase 21 entry bundle) for the 50 glyphs below. Add a name here
 * first when a new screen adopts Lucide.
 */
const ICONS = {
  activity: Activity,
  'badge-check': BadgeCheck,
  'bed-double': BedDouble,
  bell: Bell,
  'book-open': BookOpen,
  brain: Brain,
  briefcase: Briefcase,
  calculator: Calculator,
  'calendar-days': CalendarDays,
  'chart-column': ChartColumn,
  'chevron-right': ChevronRight,
  circle: Circle,
  'clipboard-check': ClipboardCheck,
  compass: Compass,
  droplets: Droplets,
  'file-pen': FilePen,
  flame: Flame,
  'flask-conical': FlaskConical,
  'git-branch': GitBranch,
  'glass-water': GlassWater,
  'graduation-cap': GraduationCap,
  'heart-pulse': HeartPulse,
  'id-card': IdCard,
  info: Info,
  languages: Languages,
  layers: Layers,
  library: Library,
  mail: Mail,
  'messages-square': MessagesSquare,
  orbit: Orbit,
  'pen-line': PenLine,
  'person-standing': PersonStanding,
  pill: Pill,
  'rotate-ccw': RotateCcw,
  route: Route,
  scale: Scale,
  school: School,
  settings: Settings,
  'shield-check': ShieldCheck,
  'shopping-bag': ShoppingBag,
  sparkles: Sparkles,
  star: Star,
  stethoscope: Stethoscope,
  target: Target,
  'test-tube': TestTube,
  timer: Timer,
  trophy: Trophy,
  user: User,
  'user-round': UserRound,
  users: Users,
  video: Video,
  'volume-2': Volume2,
  weight: Weight,
} satisfies Record<string, LucideIconComponent>;

export type LucideIconName = keyof typeof ICONS;

export interface LucideIconProps {
  name: LucideIconName;
  /** Defaults to 21, matching the More-screen icon chips. */
  size?: number;
  /** Defaults to the locked identity cyan token. */
  color?: string;
  strokeWidth?: number;
  /**
   * Icons are decorative by default (the row's text label carries the
   * meaning for screen readers). Pass a label only for a standalone icon.
   */
  accessibilityLabel?: string;
}

export default function LucideIcon({
  name,
  size = 21,
  color = COLORS.cyan,
  strokeWidth = 2,
  accessibilityLabel,
}: LucideIconProps) {
  const Icon = ICONS[name];
  return (
    <Icon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={accessibilityLabel === undefined}
      importantForAccessibility={accessibilityLabel === undefined ? 'no-hide-descendants' : 'yes'}
    />
  );
}
