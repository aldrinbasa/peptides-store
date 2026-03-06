import type { CartItem } from "./CartItem";

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
};
