import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CartItem, MenuItem, PizzaSize, PizzaEdge, PromotionCoupon, MenuItemCategory } from "../types";
import { PROMOTION_COUPONS } from "../services/data";

interface OrderDeliveryInfo {
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  paymentMethod: "Cartão de Crédito" | "Cartão de Débito" | "Pix" | "Dinheiro";
  changeFor?: string;
  isDelivery: boolean;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (
    menuItem: MenuItem,
    quantity: number,
    size: PizzaSize,
    edge: PizzaEdge,
    notes?: string
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  appliedCoupon: PromotionCoupon | null;
  applyCouponCode: (code: string) => boolean;
  removeCoupon: () => void;
  deliveryInfo: OrderDeliveryInfo;
  updateDeliveryInfo: (info: Partial<OrderDeliveryInfo>) => void;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  sendOrderToWhatsApp: () => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const INITIAL_DELIVERY_INFO: OrderDeliveryInfo = {
  name: "",
  phone: "",
  address: "",
  neighborhood: "",
  paymentMethod: "Pix",
  changeFor: "",
  isDelivery: true,
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("mammmia_cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<PromotionCoupon | null>(() => {
    try {
      const stored = localStorage.getItem("mammmia_coupon");
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed;
      }
    } catch {}
    return null;
  });

  const [deliveryInfo, setDeliveryInfo] = useState<OrderDeliveryInfo>(() => {
    try {
      const stored = localStorage.getItem("mammmia_delivery_info");
      return stored ? JSON.parse(stored) : INITIAL_DELIVERY_INFO;
    } catch {
      return INITIAL_DELIVERY_INFO;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("mammmia_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("mammmia_coupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("mammmia_coupon");
    }
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem("mammmia_delivery_info", JSON.stringify(deliveryInfo));
  }, [deliveryInfo]);

  const addToCart = (
    menuItem: MenuItem,
    quantity: number,
    size: PizzaSize,
    edge: PizzaEdge,
    notes?: string
  ) => {
    // Calculate custom item price based on selections
    let priceMultiplier = 1;
    if (menuItem.category === MenuItemCategory.TRADICIONAL || menuItem.category === MenuItemCategory.ESPECIAL || menuItem.category === MenuItemCategory.DOCE) {
      if (size === PizzaSize.BROTINHO) priceMultiplier = 0.65;
      else if (size === PizzaSize.MEDIA) priceMultiplier = 0.85;
      else if (size === PizzaSize.GRANDE) priceMultiplier = 1.0;
      else if (size === PizzaSize.FAMILIA) priceMultiplier = 1.25;
    }

    let edgePrice = 0;
    if (edge === PizzaEdge.CATUPIRY || edge === PizzaEdge.CHEDDAR) {
      edgePrice = 8;
    } else if (edge === PizzaEdge.CHOCOLATE) {
      edgePrice = 10;
    }

    const singleItemPrice = Math.round((menuItem.price * priceMultiplier + edgePrice) * 100) / 100;

    // generate item unique id based on selections so duplicate custom picks cluster up or remain separate
    const selectionId = `${menuItem.id}-${size.split(" ")[0]}-${edge.split(" ")[0]}-${notes ? encodeURIComponent(notes) : "none"}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === selectionId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: selectionId,
            menuItem,
            quantity,
            selectedSize: size,
            selectedEdge: edge,
            additionalNotes: notes,
            customPrice: singleItemPrice,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.id === cartItemId) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCouponCode = (code: string): boolean => {
    const coupon = PROMOTION_COUPONS.find(
      (c) => c.code.toUpperCase() === code.trim().toUpperCase()
    );
    if (coupon) {
      setAppliedCoupon(coupon);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const updateDeliveryInfo = (info: Partial<OrderDeliveryInfo>) => {
    setDeliveryInfo((prev) => ({ ...prev, ...info }));
  };

  // Calculations
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.customPrice * item.quantity,
    0
  );

  const discount =
    appliedCoupon && subtotal >= appliedCoupon.minPurchaseValue
      ? Math.round((subtotal * appliedCoupon.discountPercentage) / 100 * 100) / 100
      : 0;

  const deliveryFee = deliveryInfo.isDelivery && subtotal > 0 ? 7.0 : 0.0;

  const total = Math.max(0, subtotal - discount + deliveryFee);

  // Disable coupon if subtotal falls below minimum threshold
  useEffect(() => {
    if (appliedCoupon && subtotal < appliedCoupon.minPurchaseValue) {
      setAppliedCoupon(null);
    }
  }, [subtotal, appliedCoupon]);

  const sendOrderToWhatsApp = (): string => {
    if (cartItems.length === 0) return "";

    const formatter = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    let message = `🍕 *Novo Pedido - Pizzaria MammaMia* 🍕\n\n`;
    message += `👤 *Cliente:* ${deliveryInfo.name || "Não informado"}\n`;
    message += `📞 *WhatsApp:* ${deliveryInfo.phone || "Não informado"}\n`;
    message += `📦 *Tipo de Entrega:* ${
      deliveryInfo.isDelivery ? "🚀 Entrega em Domicílio" : "🛍️ Retirada no Balcão"
    }\n`;

    if (deliveryInfo.isDelivery) {
      message += `📍 *Endereço:* ${deliveryInfo.address || "Não informado"}\n`;
      message += `🏘️ *Bairro:* ${deliveryInfo.neighborhood || "Não informado"}\n`;
    }

    message += `\n🛒 *Itens do Pedido:*\n`;
    message += `⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯\n`;

    cartItems.forEach((item, index) => {
      const isPizza = [MenuItemCategory.TRADICIONAL, MenuItemCategory.ESPECIAL, MenuItemCategory.DOCE].includes(item.menuItem.category);
      message += `${index + 1}. *${item.menuItem.name}* (${item.quantity}x)\n`;
      
      if (isPizza) {
        message += `   • Tamanho: _${item.selectedSize}_\n`;
        message += `   • Borda: _${item.selectedEdge}_\n`;
      }
      
      if (item.additionalNotes) {
        message += `   • Obs: _"${item.additionalNotes}"_\n`;
      }
      
      message += `   • Valor unit: _${formatter.format(item.customPrice)}_\n`;
      message += `   • Subtotal: _${formatter.format(item.customPrice * item.quantity)}_\n\n`;
    });

    message += `⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯\n`;
    message += `💵 *Resumo dos Valores:*\n`;
    message += `• Subtotal: ${formatter.format(subtotal)}\n`;
    if (discount > 0 && appliedCoupon) {
      message += `• Cupom (${appliedCoupon.code}): -${formatter.format(discount)}\n`;
    }
    if (deliveryInfo.isDelivery) {
      message += `• Taxa de entrega: ${formatter.format(deliveryFee)}\n`;
    }
    message += `⭐ *TOTAL DO PEDIDO: ${formatter.format(total)}*\n\n`;

    message += `💳 *Forma de Pagamento:* ${deliveryInfo.paymentMethod}\n`;
    if (deliveryInfo.paymentMethod === "Dinheiro" && deliveryInfo.changeFor) {
      message += `⚠️ *Troco para:* ${deliveryInfo.changeFor}\n`;
    }

    message += `\n🇮🇹 _Grazie mille pela preferência! Nosso tempo estimado é de 40 a 50 minutos._`;

    // Encode URL for whatsapp
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5511999999999?text=${encoded}`; // standard phone placeholder
    return whatsappUrl;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        deliveryInfo,
        updateDeliveryInfo,
        subtotal,
        discount,
        deliveryFee,
        total,
        isCartOpen,
        setIsCartOpen,
        sendOrderToWhatsApp,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
