import {
  IdCard,
  MapPin,
  HeartHandshake,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Zap,
  Wheat,
  Landmark,
  Car,
  Trees,
  Building2,
  ShoppingBasket,
  ShieldCheck,
  Home,
  Users,
  HardHat,
  Fish,
  Leaf,
  Droplets,
  Lightbulb,
  Construction,
  Factory,
  Palette,
  Folder,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  IdCard,
  MapPin,
  HeartHandshake,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Zap,
  Wheat,
  Landmark,
  Car,
  Trees,
  Building2,
  ShoppingBasket,
  ShieldCheck,
  Home,
  Users,
  HardHat,
  Fish,
  Leaf,
  Droplets,
  Lightbulb,
  Construction,
  Factory,
  Palette,
};

interface CategoryIconProps {
  name: string;
  className?: string;
}

export function CategoryIcon({ name, className }: CategoryIconProps) {
  const Icon = ICON_MAP[name] ?? Folder;
  return <Icon className={className} />;
}
