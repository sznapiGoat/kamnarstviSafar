import {
  Flame,
  Wrench,
  CookingPot,
  Factory,
  History,
  Pizza,
  Package,
  Frame,
  Wind,
  Sparkles,
  Camera,
  Search,
  Footprints,
  Scissors,
  MessagesSquare,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/content";

const map: Record<IconName, LucideIcon> = {
  flame: Flame,
  wrench: Wrench,
  cooking: CookingPot,
  factory: Factory,
  history: History,
  ruler: Pizza,
  package: Package,
  brush: Frame,
  wind: Wind,
  sparkles: Sparkles,
  camera: Camera,
  search: Search,
  footprints: Footprints,
  scissors: Scissors,
  messages: MessagesSquare,
  hammer: Hammer,
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Cmp = map[name];
  return <Cmp className={className} aria-hidden="true" strokeWidth={1.6} />;
}
