import {
  Paintbrush,
  Zap,
  Hammer,
  GraduationCap,
  Dog,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
};

export const CATEGORIES: Category[] = [
  { id: "pintor", name: "Pintor", icon: Paintbrush },
  { id: "electricista", name: "Electricista", icon: Zap },
  { id: "carpintero", name: "Carpintero", icon: Hammer },
  { id: "profesor", name: "Profesor particular", icon: GraduationCap },
  { id: "paseador", name: "Paseador de perros", icon: Dog },
  { id: "maquillador", name: "Maquillador", icon: Sparkles },
];
