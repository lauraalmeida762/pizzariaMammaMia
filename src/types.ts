export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuItemCategory;
  image: string;
  badge?: string;
  ingredients?: string[];
  isPopular?: boolean;
}

export enum MenuItemCategory {
  TRADICIONAL = "Pizzas Tradicionais",
  ESPECIAL = "Pizzas Especiais",
  DOCE = "Pizzas Doces",
  BEBIDA = "Bebidas",
  SOBREMESA = "Sobremesas"
}

export interface CartItem {
  id: string; // unique for item + choice of customization to distinguish in cart list
  menuItem: MenuItem;
  quantity: number;
  selectedSize: PizzaSize;
  selectedEdge: PizzaEdge;
  additionalNotes?: string;
  customPrice: number; // total single item price after adjustments
}

export enum PizzaSize {
  BROTINHO = "Brotinho (4 fatias)",
  MEDIA = "Média (6 fatias)",
  GRANDE = "Grande (8 fatias)",
  FAMILIA = "Família (10 fatias)"
}

export enum PizzaEdge {
  PADRAO = "Borda Tradicional",
  CATUPIRY = "Borda Recheada Catupiry (+ R$ 8,00)",
  CHEDDAR = "Borda Recheada Cheddar (+ R$ 8,00)",
  CHOCOLATE = "Borda Recheada Chocolate Doce (+ R$ 10,00)"
}

export interface PromotionCoupon {
  code: string;
  discountPercentage: number;
  minPurchaseValue: number;
  description: string;
}

export interface PromotionCombo {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  badge: string;
  image: string;
  itemsIncluded: string[];
}
