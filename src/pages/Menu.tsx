import { useState } from "react";
import { useCart } from "../context/CartContext";
import { MENU_ITEMS } from "../services/data";
import { MenuItem, MenuItemCategory, PizzaSize, PizzaEdge } from "../types";
import { Search, SlidersHorizontal, Plus, Minus, X, Check, ShoppingBag, Eye, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Menu() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Customization modal state
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<PizzaSize>(PizzaSize.GRANDE);
  const [selectedEdge, setSelectedEdge] = useState<PizzaEdge>(PizzaEdge.PADRAO);
  const [notes, setNotes] = useState<string>("");
  const [qty, setQty] = useState<number>(1);

  // Categories list
  const categoriesList = [
    "Todos",
    MenuItemCategory.TRADICIONAL,
    MenuItemCategory.ESPECIAL,
    MenuItemCategory.DOCE,
    MenuItemCategory.BEBIDA,
    MenuItemCategory.SOBREMESA,
  ];

  // Filtering items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === "Todos" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.ingredients && item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const handleOpenCustomize = (item: MenuItem) => {
    setCustomizingItem(item);
    setSelectedSize(PizzaSize.GRANDE);
    setSelectedEdge(PizzaEdge.PADRAO);
    setNotes("");
    setQty(1);
  };

  const calculateCustomPrice = () => {
    if (!customizingItem) return 0;
    
    const isPizza = [
      MenuItemCategory.TRADICIONAL,
      MenuItemCategory.ESPECIAL,
      MenuItemCategory.DOCE,
    ].includes(customizingItem.category);

    let priceMultiplier = 1;
    if (isPizza) {
      if (selectedSize === PizzaSize.BROTINHO) priceMultiplier = 0.65;
      else if (selectedSize === PizzaSize.MEDIA) priceMultiplier = 0.85;
      else if (selectedSize === PizzaSize.GRANDE) priceMultiplier = 1.0;
      else if (selectedSize === PizzaSize.FAMILIA) priceMultiplier = 1.25;
    }

    let edgePrice = 0;
    if (isPizza) {
      if (selectedEdge === PizzaEdge.CATUPIRY || selectedEdge === PizzaEdge.CHEDDAR) {
        edgePrice = 8;
      } else if (selectedEdge === PizzaEdge.CHOCOLATE) {
        edgePrice = 10;
      }
    }

    return Math.round((customizingItem.price * priceMultiplier + edgePrice) * 100) / 100;
  };

  const handleConfirmAdd = () => {
    if (!customizingItem) return;
    addToCart(customizingItem, qty, selectedSize, selectedEdge, notes);
    setCustomizingItem(null);
  };

  return (
    <div id="menu-view" className="font-sans py-12 bg-stone-50 min-h-screen">
      
      {/* Header section with searching inputs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-brand-red font-mono font-bold uppercase tracking-widest block">
            ★ Receitas Originais Cucina Italiana
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900">
            Cardápio di MammaMia
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
            Navegue pelo nosso tradicional menu elaborado com farinha importada de moinhos napolitanos, assadas artesanalmente em nosso lendário forno de alta fusão de pedra.
          </p>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-2 rounded"></div>
        </div>

        {/* Searching and Quick Filtering bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Live Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar pizza, ingrediente, bebida..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-stone-50 rounded-xl border border-stone-200 text-sm placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-brand-gold"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Quick Categories Bar (Scroller for mobiles) */}
          <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto p-1 scrollbar-thin select-none">
            {categoriesList.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === category
                    ? "bg-brand-red text-white shadow-md shadow-brand-red/10"
                    : "bg-stone-100 hover:bg-stone-200 text-stone-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Items Grid */}
        {filteredItems.length === 0 ? (
          /* Empty Items search result state */
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/65 shadow-inner">
            <div className="w-16 h-16 bg-brand-red-light text-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-800">
              Nenhum prato encontrado
            </h3>
            <p className="text-stone-500 text-sm mt-2 max-w-sm mx-auto">
              Experimente deletar ou alterar suas palavras chaves ou trocar de categoria de busca rápida no topo.
            </p>
          </div>
        ) : (
          /* Real menu card display */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const isPizza = [
                "Pizzas Tradicionais",
                "Pizzas Especiais",
                "Pizzas Doces",
              ].includes(item.category);

              return (
                <div
                  key={item.id}
                  className="bg-white border border-stone-100 rounded-xl overflow-hidden hover:shadow-md transition-all group flex flex-col h-full justify-between"
                >
                  <div className="space-y-3">
                    {/* Visual box Image */}
                    <div className="h-44 relative overflow-hidden bg-stone-50">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-brand-red text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Details content */}
                    <div className="p-4 space-y-2">
                      <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug group-hover:text-brand-red transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-stone-500 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>

                      {/* Ingredients lists tags */}
                      {item.ingredients && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {item.ingredients.map((ing, k) => (
                            <span
                              key={k}
                              className="bg-stone-100 text-stone-600 text-[9px] px-2 py-0.5 rounded"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Ordering button panel mirroring design model */}
                  <div className="px-4 pb-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider font-mono leading-none">A partir de</span>
                      <span className="font-black text-brand-red text-base font-mono mt-1">
                        R$ {item.price.toFixed(2)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleOpenCustomize(item)}
                      className="px-4 py-2 bg-brand-green hover:bg-brand-green-dark text-white rounded text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      {isPizza ? "Montar Pizza" : "+ Adicionar"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* 4. Interactive Customization Modal Drawer Backdrop */}
      <AnimatePresence>
        {customizingItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizingItem(null)}
              className="fixed inset-0 bg-stone-950 z-50 transition-opacity"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed inset-x-4 bottom-4 top-4 md:inset-auto md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col border border-stone-150"
            >
              {/* Modal header with product picture overlay */}
              <div className="h-44 relative bg-stone-900 text-white flex items-end p-5">
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 to-black/35 z-10" />
                <img
                  src={customizingItem.image}
                  alt={customizingItem.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Close Button */}
                <button
                  onClick={() => setCustomizingItem(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-1 rounded-full z-20 cursor-pointer"
                  aria-label="Deletar Customização"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] bg-brand-red text-white uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                    {customizingItem.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold leading-tight">
                    {customizingItem.name}
                  </h3>
                </div>
              </div>

              {/* Scrollable Customization options */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5 text-sm">
                
                {/* Conditional show pizza builder details */}
                {[
                  "Pizzas Tradicionais",
                  "Pizzas Especiais",
                  "Pizzas Doces",
                ].includes(customizingItem.category) ? (
                  <>
                    {/* Pizza Size Select */}
                    <div className="space-y-2">
                       <h4 className="font-serif font-bold text-stone-900 flex items-center gap-1.5">
                         <span>🍕</span> Escolha o tamanho:
                       </h4>
                       <div className="grid grid-cols-2 gap-2">
                         {([
                           { size: PizzaSize.BROTINHO, value: "Mini (4 fatias) - 35% de desconto" },
                           { size: PizzaSize.MEDIA, value: "Média (6 fatias) - 15% de desconto" },
                           { size: PizzaSize.GRANDE, value: "Grande (8 fatias) - Valor Integral" },
                           { size: PizzaSize.FAMILIA, value: "Família (10 fatias) - Adiciona +25%" }
                         ] as const).map((opt) => (
                           <button
                             key={opt.size}
                             onClick={() => setSelectedSize(opt.size)}
                             className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                               selectedSize === opt.size
                                 ? "border-brand-red bg-brand-red-light/40 text-brand-red font-semibold"
                                 : "border-stone-200 hover:bg-stone-50 text-stone-700"
                             }`}
                           >
                             <span className="text-xs">{opt.size}</span>
                             <span className="text-[9px] text-stone-500 font-normal mt-1">{opt.value}</span>
                           </button>
                         ))}
                       </div>
                    </div>

                    {/* Fill border types selection */}
                    <div className="space-y-2">
                       <h4 className="font-serif font-bold text-stone-900 flex items-center gap-1.5">
                         <span>🥓</span> Escolha a borda:
                       </h4>
                       <div className="grid grid-cols-2 gap-2">
                         {([
                           { edge: PizzaEdge.PADRAO, value: "Sem recheio extra" },
                           { edge: PizzaEdge.CATUPIRY, value: "Borda Catupiry (+ R$ 8)" },
                           { edge: PizzaEdge.CHEDDAR, value: "Borda Cheddar (+ R$ 8)" },
                           { edge: PizzaEdge.CHOCOLATE, value: "Borda Chocolate Doce (+ R$ 10)" }
                         ] as const).map((opt) => (
                           <button
                             key={opt.edge}
                             onClick={() => setSelectedEdge(opt.edge)}
                             className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                               selectedEdge === opt.edge
                                 ? "border-brand-red bg-brand-red-light/40 text-brand-red font-semibold"
                                 : "border-stone-200 hover:bg-stone-50 text-stone-700"
                             }`}
                           >
                             <span className="text-xs">{opt.edge.split(" (+")[0]}</span>
                             <span className="text-[9px] text-stone-500 font-normal mt-1">{opt.value}</span>
                           </button>
                         ))}
                       </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-stone-50 p-3 rounded-lg border text-xs text-stone-600 italic">
                    Esse item não requer seleção de tamanho ou borda especial. Será servido conforme descrição original da casa. Bom apetite!
                  </div>
                )}

                {/* Additional Notes text fields */}
                <div className="space-y-1.5">
                   <h4 className="font-serif font-bold text-stone-900 flex items-center gap-1.5">
                     <span>✍️</span> Observações e modificações:
                   </h4>
                   <textarea
                     placeholder="Ex: sem cebola, extra manjericão, bem assada, molho reduzido..."
                     value={notes}
                     onChange={(e) => setNotes(e.target.value)}
                     maxLength={250}
                     className="w-full py-2 px-3 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 placeholder-stone-400 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold h-16 resize-none"
                   />
                </div>

                {/* Quantity and Checkout buttons */}
                <div className="flex items-center justify-between border-t border-stone-100 pt-4 mt-2">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 font-mono">Quantidade</p>
                    <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                      <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="px-2.5 py-1.5 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                        aria-label="Sub qty"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3.5 text-xs font-semibold text-stone-950 font-mono">{qty}</span>
                      <button
                        onClick={() => setQty(qty + 1)}
                        className="px-2.5 py-1.5 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                        aria-label="Add qty"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 font-mono">Subtotal</p>
                    <span className="text-xl font-bold font-mono text-brand-red">
                      R$ {(calculateCustomPrice() * qty).toFixed(2)}
                    </span>
                  </div>
                </div>

              </div>

              {/* Action confirming buttons footer */}
              <div className="p-4 bg-stone-50 border-t border-stone-100 flex gap-2">
                <button
                  onClick={() => setCustomizingItem(null)}
                  className="flex-1 py-3 bg-white border border-stone-200 text-stone-600 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmAdd}
                  className="flex-1 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-brand-red/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Adicionar ao Carrinho</span>
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
