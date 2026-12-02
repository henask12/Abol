import {
  Calculator,
  Code2,
  Contact,
  GraduationCap,
  Package,
  ShoppingCart,
  Stethoscope,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

type Meta = {
  icon: LucideIcon;
  /** Tailwind gradient stops for the icon tile. */
  gradient: string;
  /** "r g b" used for the hover spotlight glow. */
  glow: string;
};

export const productMeta: Record<string, Meta> = {
  inventory: { icon: Package, gradient: "from-indigo-500 to-violet-500", glow: "99 102 241" },
  sales: { icon: ShoppingCart, gradient: "from-emerald-500 to-teal-500", glow: "16 185 129" },
  crm: { icon: Contact, gradient: "from-sky-500 to-blue-600", glow: "14 165 233" },
  accounting: { icon: Calculator, gradient: "from-amber-400 to-orange-500", glow: "245 158 11" },
  hr: { icon: Users, gradient: "from-pink-500 to-rose-500", glow: "236 72 153" },
  school: { icon: GraduationCap, gradient: "from-violet-500 to-fuchsia-500", glow: "168 85 247" },
  clinic: { icon: Stethoscope, gradient: "from-teal-400 to-cyan-500", glow: "20 184 166" },
  restaurant: { icon: UtensilsCrossed, gradient: "from-orange-500 to-red-500", glow: "249 115 22" },
  apps: { icon: Code2, gradient: "from-fuchsia-500 to-purple-600", glow: "217 70 239" },
};

export const metaFor = (id: string): Meta => productMeta[id] ?? productMeta.apps;
