import {
  Wrench,
  ClipboardCheck,
  FileText,
  NotebookPen,
  ListTodo,
  Hammer,
  ShieldCheck,
  Award,
  HardHat,
  Handshake,
  ThumbsUp,
  Users,
  PhoneCall,
  Star,
  AlertTriangle,
  Target,
  CalendarPlus,
  RotateCwFadingClock,
  BadgeCheck,
  BanknoteCheck,
  Layers,
  Gem,
  BadgeDollarSign,
  BrickWallShield,
  Tags,
  Toolbox,
  Certificate,
  CreditCardCheck,
  TruckElectric,
  Headset,
  MapPinHouse,
  HousePlus,
  UserRoundCheck,
  Hourglass,
  Smile,
  type LucideIcon,
} from "lucide-react";
import type { IconBadgeKey, IconBadgeProps, IconBadgeSize, IconBadgeTone } from "@/common/icon-badge/types";

/* semantic key → icon component */
const ICONS: Record<IconBadgeKey, LucideIcon> = {
  wrench: Wrench,
  clipboard: ClipboardCheck,
  document: FileText,
  notebookPen: NotebookPen,
  listTodo: ListTodo,
  hammer: Hammer,
  shield: ShieldCheck,
  award: Award,
  hardhat: HardHat,
  handshake: Handshake,
  thumbsUp: ThumbsUp,
  users: Users,
  phone: PhoneCall,
  star: Star,
  alert: AlertTriangle,
  target: Target,
  calendar: CalendarPlus,
  clockRotate: RotateCwFadingClock,
  badgeCheck: BadgeCheck,
  banknote: BanknoteCheck,
  layers: Layers,
  gem: Gem,
  dollar: BadgeDollarSign,
  brickWallShield: BrickWallShield,
  tags: Tags,
  toolbox: Toolbox,
  certificate: Certificate,
  creditCardCheck: CreditCardCheck,
  truckElectric: TruckElectric,
  headset: Headset,
  mapPinHouse: MapPinHouse,
  housePlus: HousePlus,
  userCheck: UserRoundCheck,
  hourglass: Hourglass,
  smile: Smile,
};

/* chip box size per tier */
const chips: Record<IconBadgeSize, string> = {
  stat: "size-12" /* 48px — why-choose stats */,
  feature: "size-14" /* 56px — process, values, why-choose, case study */,
};

/* inner icon size per tier */
const iconSizes: Record<IconBadgeSize, string> = {
  stat: "size-5",
  feature: "size-7",
};

/* chip background per tone; only the loose one carries an edge, a card lends its own */
const tones: Record<IconBadgeTone, string> = {
  card: "bg-card-chip" /* content cards: the dark chip, the About pills' slate in light */,
  muted: "bg-surface-chip" /* the included checklist panel */,
  panel: "border border-line bg-surface-panel shadow-raise" /* stat rows on a section, a lift below a card */,
};

export const IconBadge = ({ icon, size, tone }: IconBadgeProps) => {
  const Icon = ICONS[icon];
  return (
    <span className={`grid place-items-center rounded-badge ${chips[size]} ${tones[tone]}`}>
      <Icon className={`${iconSizes[size]} text-primary`} />
    </span>
  );
};
