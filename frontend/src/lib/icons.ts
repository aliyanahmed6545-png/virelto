import {
  AppWindow, ArrowLeftRight, Ban, Banknote, BellOff, BriefcaseBusiness, Building, Building2,
  ChartColumn, ChartNoAxesColumnIncreasing, Cloud, CodeXml, CreditCard,
  Disc, Factory, FileText, Funnel, Globe, Grid2x2Plus, Headset, Heart, House,
  HouseWifi, Images, Info, Laptop, ListVideo, Mail, MapPin, Megaphone, MessagesSquare, Monitor,
  MonitorCheck, MousePointerClick, PhoneOutgoing, Plane, Plug, RotateCw, Search, SearchCheck,
  Server, Settings, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Star, Sun,
  TrendingUp, Type, Users, UsersRound, Voicemail, Wrench, Zap, type LucideIcon,
} from "lucide-react";

/**
 * One icon for every slug. The menu, the card and the detail page all read
 * from here, so an item always has the same icon.
 */
export const icons: Record<string, LucideIcon> = {
  // Products
  "auto-dialer": ListVideo,
  "predictive-dialer": TrendingUp,
  "power-dialer": Zap,
  "progressive-dialer": ChartNoAxesColumnIncreasing,
  "ai-dialer": Sparkles,
  "hosted-pbx": Building,
  "ringless-voicemail": BellOff,
  "click-to-call": MousePointerClick,
  "call-center-software": Monitor,
  "outbound-calling": PhoneOutgoing,
  "virtual-call-center": HouseWifi,

  // Features
  "campaign-management": Megaphone,
  "auto-redial": RotateCw,
  "local-caller-id": MapPin,
  "answering-machine-detection": Voicemail,
  "agent-statusboard": MonitorCheck,
  "web-phone": AppWindow,
  "internal-chat": MessagesSquare,
  "call-transfers": ArrowLeftRight,
  "call-recordings": Disc,
  "recording-portal": Search,
  "call-statistics": ChartColumn,
  "crm-integrations": CodeXml,
  "dnc-lists": Ban,
  "tps-and-dnc-filtering": Funnel,
  "pci-compliance-information": CreditCard,
  "text-to-speech": Type,

  // Industries
  bpo: Users,
  "debt-collection": Banknote,
  solar: Sun,
  "real-estate": House,
  travel: Plane,
  fundraising: Heart,
  insurance: ShieldCheck,
  "home-services": Wrench,
  facilities: Building2,

  // Solutions
  "voip-routes": Globe,
  "vc-dialer": Headset,
  "sip-trunking": Server,
  "cloud-telephony": Cloud,
  "ivr-system": Smartphone,

  // Services
  "web-development": Laptop,
  seo: SearchCheck,

  // Menu groups and company pages
  products: Grid2x2Plus,
  features: SlidersHorizontal,
  industries: Factory,
  solutions: Globe,
  services: BriefcaseBusiness,
  company: Info,
  about: Info,
  integrations: Plug,
  testimonials: Star,
  team: UsersRound,
  blog: FileText,
  contact: Mail,

  // Admin only
  media: Images,
  settings: Settings,
};

export function getIcon(name: string): LucideIcon {
  return icons[name] ?? Info;
}
