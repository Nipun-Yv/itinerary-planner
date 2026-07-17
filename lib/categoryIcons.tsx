import {
  BookOpen,
  Camera,
  Dumbbell,
  FerrisWheel,
  Heart,
  Landmark,
  Leaf,
  MapPin,
  ShoppingBag,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";

const categoryIconMap: Record<string, LucideIcon> = {
  adventure: Sparkles,
  cultural: Landmark,
  food: Utensils,
  shopping: ShoppingBag,
  entertainment: FerrisWheel,
  spiritual: Heart,
  photography: Camera,
  educational: BookOpen,
  relaxation: Leaf,
  sports: Dumbbell,
  temple: Landmark,
  museum: Landmark,
  nature: Leaf,
  historical: Landmark,
};

export function getCategoryIcon(category: string): LucideIcon {
  return categoryIconMap[category.toLowerCase()] || MapPin;
}
