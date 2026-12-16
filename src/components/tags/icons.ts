import {
  Banknote,
  Car,
  Coffee,
  CreditCard,
  Dumbbell,
  Gamepad2,
  Gift,
  Heart,
  House,
  PawPrint,
  Plane,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Tag,
  TrainFront,
  UtensilsCrossed,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** The provided icons, keyed by the name stored in `tags.icon`. */
export const TAG_ICONS: Record<string, LucideIcon> = {
  tag: Tag,
  banknote: Banknote,
  'credit-card': CreditCard,
  smartphone: Smartphone,
  store: Store,
  'shopping-bag': ShoppingBag,
  'shopping-cart': ShoppingCart,
  utensils: UtensilsCrossed,
  coffee: Coffee,
  car: Car,
  'train-front': TrainFront,
  plane: Plane,
  house: House,
  heart: Heart,
  dumbbell: Dumbbell,
  gamepad: Gamepad2,
  gift: Gift,
  'paw-print': PawPrint,
}

export function getTagIcon(name: string | null): LucideIcon {
  return (name && TAG_ICONS[name]) || Tag
}
