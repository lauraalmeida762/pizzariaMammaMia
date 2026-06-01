import { useState, FormEvent } from "react";
import { useCart } from "../context/CartContext";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Tag, Milestone, CreditCard, Check, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CartDrawer() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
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
    clearCart,
  } = useCart();

  const [couponText, setCouponText] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess(false);

    if (!couponText.trim()) return;

    const success = applyCouponCode(couponText);
    if (success) {
      setCouponSuccess(true);
      setCouponText("");
    } else {
      setCouponError("Cupom inválido ou expirado.");
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!deliveryInfo.name.trim()) errors.name = "Insira seu nome";
    if (!deliveryInfo.phone.trim()) errors.phone = "Insira seu WhatsApp";

    if (deliveryInfo.isDelivery) {
      if (!deliveryInfo.address.trim()) errors.address = "Insira o endereço completo";
      if (!deliveryInfo.neighborhood.trim()) errors.neighborhood = "Insira o bairro de entrega";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckout = () => {
    if (!validateForm()) {
      // scroll to errors panel in drawer or just alert
      return;
    }

    const waLink = sendOrderToWhatsApp();
    window.open(waLink, "_blank", "noopener,noreferrer");

    // Success simulation
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      clearCart();
      setIsCartOpen(false);
    }, 4000);
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            id="cart-overlay"
            className="fixed inset-0 bg-stone-950 z-50 transition-opacity"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            id="cart-drawer-panel"
            className="fixed inset-y-0 right-0 w-full md:max-w-md bg-stone-50 shadow-2xl z-50 flex flex-col overflow-hidden border-l border-stone-200"
          >
            {/* Header */}
            <div className="p-4 border-b border-stone-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-brand-red-light text-brand-red rounded-full">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-stone-900">Meu Pedido</h3>
                  <p className="text-xs text-stone-500 font-mono">
                    {cartItems.length} {cartItems.length === 1 ? "item" : "itens"} selecionados
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-all"
                aria-label="Fecar carrinho"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {orderPlaced ? (
              /* Success Sreen */
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
                <div className="w-16 h-16 bg-brand-green text-white rounded-full flex items-center justify-center mb-4 shadow-lg animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-brand-green mb-2">Pedido Enviado!</h4>
                <p className="text-stone-600 text-sm max-w-sm mb-4">
                  Redirecionamos você para o WhatsApp da Pizzaria MammaMia para concluir a produção!
                </p>
                <div className="text-xs bg-brand-green-light border border-brand-green/20 text-brand-green p-3 rounded-lg max-w-xs">
                  🇮🇹 <strong>Grazie Mille!</strong> Seu forno a lenha já começou a esquentar para assar a melhor pizza da cidade!
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              /* Empty State */
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80"
                  alt="Pizza vazia"
                  className="w-32 h-32 object-cover rounded-full mb-6 opacity-30 grayscale"
                />
                <h4 className="font-serif text-xl font-bold text-stone-800 mb-2">Seu carrinho está vazio</h4>
                <p className="text-stone-500 text-sm max-w-xs mb-6">
                  Que tal dar uma olhada no nosso cardápio e escolher sua pizza italiana favorita?
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-semibold rounded-lg shadow-md transition-all text-sm cursor-pointer"
                >
                  Ver Cardápio
                </button>
              </div>
            ) : (
              /* Cart Contents */
              <div className="flex-1 overflow-y-auto flex flex-col divide-y divide-stone-200">
                {/* Cart Items List */}
                <div className="p-4 space-y-4 bg-white">
                  {cartItems.map((item) => {
                    const isPizza = [
                      "Pizzas Tradicionais",
                      "Pizzas Especiais",
                      "Pizzas Doces",
                    ].includes(item.menuItem.category);

                    return (
                      <div key={item.id} className="flex gap-3 py-1">
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-lg bg-stone-100 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-1">
                            <h5 className="font-sans font-semibold text-stone-900 truncate text-sm">
                              {item.menuItem.name}
                            </h5>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-stone-400 hover:text-brand-red transition-colors p-1"
                              aria-label="Deletar item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {isPizza && (
                            <div className="text-xs text-brand-gold font-medium mt-0.5">
                              {item.selectedSize} | {item.selectedEdge.split(" (+")[0]}
                            </div>
                          )}

                          {item.additionalNotes && (
                            <p className="text-xs text-stone-500 italic mt-1 line-clamp-1">
                              Obs: "{item.additionalNotes}"
                            </p>
                          )}

                          <div className="flex items-center justify-between mt-2">
                            <div className="text-sm font-bold text-stone-900">
                              {formatPrice(item.customPrice * item.quantity)}
                            </div>
                            <div className="flex items-center border border-stone-200 rounded bg-stone-50">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
                                aria-label="Remover quantidade"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-stone-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
                                aria-label="Adicionar quantidade"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Delivery Option */}
                <div className="p-4 bg-stone-50 space-y-3">
                  <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <Milestone className="w-4 h-4 text-brand-gold" /> Forma de Entrega
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => updateDeliveryInfo({ isDelivery: true })}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all text-center ${
                        deliveryInfo.isDelivery
                          ? "bg-brand-red border-brand-red text-white shadow-sm"
                          : "bg-white border-stone-200 text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      🚀 Entregar em Casa
                    </button>
                    <button
                      onClick={() => updateDeliveryInfo({ isDelivery: false })}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all text-center ${
                        !deliveryInfo.isDelivery
                          ? "bg-brand-red border-brand-red text-white shadow-sm"
                          : "bg-white border-stone-200 text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      🛍️ Retirar no Balcão
                    </button>
                  </div>
                </div>

                {/* Checkout Delivery / Contact Form */}
                <div className="p-4 bg-white space-y-3">
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Dados de Entrega</h4>
                  <div className="space-y-2 text-sm">
                    {/* Name */}
                    <div>
                      <input
                        type="text"
                        placeholder="Nome Completo *"
                        value={deliveryInfo.name}
                        onChange={(e) => updateDeliveryInfo({ name: e.target.value })}
                        className={`w-full py-2 px-3 rounded border bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 ${
                          formErrors.name ? "border-brand-red focus:ring-brand-red" : "border-stone-200 focus:ring-brand-gold"
                        }`}
                      />
                      {formErrors.name && (
                        <p className="text-brand-red text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <input
                        type="text"
                        placeholder="WhatsApp (com DDD) *"
                        value={deliveryInfo.phone}
                        onChange={(e) => updateDeliveryInfo({ phone: e.target.value })}
                        className={`w-full py-2 px-3 rounded border bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 ${
                          formErrors.phone ? "border-brand-red focus:ring-brand-red" : "border-stone-200 focus:ring-brand-gold"
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-brand-red text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.phone}
                        </p>
                      )}
                    </div>

                    {/* Conditional Delivery Address */}
                    {deliveryInfo.isDelivery && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <div>
                          <input
                            type="text"
                            placeholder="Endereço e Número *"
                            value={deliveryInfo.address}
                            onChange={(e) => updateDeliveryInfo({ address: e.target.value })}
                            className={`w-full py-2 px-3 rounded border bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 ${
                              formErrors.address ? "border-brand-red focus:ring-brand-red" : "border-stone-200 focus:ring-brand-gold"
                            }`}
                          />
                          {formErrors.address && (
                            <p className="text-brand-red text-xs mt-1 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {formErrors.address}
                            </p>
                          )}
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="Bairro *"
                            value={deliveryInfo.neighborhood}
                            onChange={(e) => updateDeliveryInfo({ neighborhood: e.target.value })}
                            className={`w-full py-2 px-3 rounded border bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 ${
                              formErrors.neighborhood ? "border-brand-red focus:ring-brand-red" : "border-stone-200 focus:ring-brand-gold"
                            }`}
                          />
                          {formErrors.neighborhood && (
                            <p className="text-brand-red text-xs mt-1 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {formErrors.neighborhood}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Coupons Box */}
                <div className="p-4 bg-stone-50 space-y-2">
                  <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-brand-gold" /> Cupom de Desconto
                  </h4>

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-brand-green-light border border-brand-green/20 rounded p-2 text-xs text-brand-green">
                      <div>
                        🏆 Aplicado: <strong>{appliedCoupon.code}</strong> (-{appliedCoupon.discountPercentage}%)
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-stone-400 hover:text-brand-red font-bold underline transition-colors cursor-pointer"
                      >
                        Remover
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder="Ex: MAMMAMIA10"
                        value={couponText}
                        onChange={(e) => setCouponText(e.target.value.toUpperCase())}
                        className="flex-1 py-1.5 px-3 rounded border border-stone-200 bg-white text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      />
                      <button
                        type="submit"
                        className="py-1.5 px-4 bg-brand-gold hover:bg-brand-gold-dark text-white text-xs font-semibold rounded shadow transition-all cursor-pointer"
                      >
                        Aplicar
                      </button>
                    </form>
                  )}

                  {couponError && <p className="text-brand-red text-xs">{couponError}</p>}
                  {couponSuccess && <p className="text-brand-green text-xs">Cupom aplicado com sucesso!</p>}
                </div>

                {/* Payment Methods */}
                <div className="p-4 bg-white space-y-3">
                  <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-brand-gold" /> Forma de Pagamento
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {(["Pix", "Dinheiro", "Cartão de Crédito", "Cartão de Débito"] as const).map((method) => (
                      <button
                        key={method}
                        onClick={() => updateDeliveryInfo({ paymentMethod: method })}
                        className={`py-2 px-3 rounded border text-left flex items-center justify-between transition-all ${
                          deliveryInfo.paymentMethod === method
                            ? "bg-brand-green-light border-brand-green text-brand-green font-semibold"
                            : "bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100"
                        }`}
                      >
                        <span>{method}</span>
                        {deliveryInfo.paymentMethod === method && <Check className="w-3.5 h-3.5 text-brand-green" />}
                      </button>
                    ))}
                  </div>

                  {deliveryInfo.paymentMethod === "Dinheiro" && (
                    <div className="mt-2 text-sm">
                      <input
                        type="text"
                        placeholder="Troco para quanto? (Deixe em branco se não precisar)"
                        value={deliveryInfo.changeFor || ""}
                        onChange={(e) => updateDeliveryInfo({ changeFor: e.target.value })}
                        className="w-full py-1.5 px-3 rounded border border-stone-200 bg-stone-50 text-xs text-stone-800"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Calculations Summary and WhatsApp Action */}
            {!orderPlaced && cartItems.length > 0 && (
              <div className="p-4 border-t border-stone-200 bg-white space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal:</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-brand-green font-medium">
                      <span>Desconto:</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  {deliveryInfo.isDelivery && (
                    <div className="flex justify-between text-stone-600">
                      <span>Taxa de Entrega:</span>
                      <span>{formatPrice(deliveryFee)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-900 font-bold text-base pt-1.5 border-t border-stone-100">
                    <span>Total Estimado:</span>
                    <span className="text-brand-red">{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-brand-green hover:bg-brand-green-dark text-white rounded-lg font-bold shadow-lg transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <span>Enviar Pedido para o WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center text-stone-400">
                  Ao clicar, você abrirá o WhatsApp com a mensagem do seu pedido já formatada!
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
