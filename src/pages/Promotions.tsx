import { useState } from "react";
import { useCart } from "../context/CartContext";
import { PROMOTION_COUPONS, PROMOTION_COMBOS } from "../services/data";
import { Tag, Sparkles, AlertCircle, Copy, Check, Info, Flame, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function Promotions() {
  const { applyCouponCode, setIsCartOpen } = useCart();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    applyCouponCode(code); // apply dynamically for convenience also!
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const dailySchedule = [
    { day: "Terça-Feira", highlight: "Calabresa em Dobro", desc: "Compre qualquer Pizza Tradicional Grande e ganhe uma Calabresa do Nonno Brotinho grátis!" },
    { day: "Quarta-Feira", highlight: "Borda Recheada Grátis", desc: "Adicione borda de Catupiry ou Cheddar em qualquer pizza grande e pague absolutamente nada a mais." },
    { day: "Quinta-Feira", highlight: "Dolce Vita", desc: "Qualquer Pizza Doce Grande com 20% de desconto para adocicar o início do fim de semana!" },
    { day: "Sexta e Sábado", highlight: "Combo Família Mamma", desc: "Frete grátis para compras acima de R$ 90 e ganhe um doce Gelato de Pistache de sobremesa." },
    { day: "Domingo", highlight: "Domingou di Mamma", desc: "15% OFF em todo o site usando o cupom DOMINGOU15 em compras acima de R$ 80!" }
  ];

  return (
    <div id="promotions-view" className="font-sans py-12 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-brand-red font-mono font-bold uppercase tracking-widest block">
            ★ Campanhas da Semana • Aproveite Hoje
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900">
            Ofertas e Combos de Família
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
            Economize compartilhando a felicidade com as pessoas que você mais gosta! Confira abaixo nossos cupons de descontos ativos, combos deliciosos e o programa diário.
          </p>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-2 rounded"></div>
        </div>

        {/* 1. Coupons copy section */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
             <div className="p-1.5 bg-brand-red/10 rounded-lg text-brand-red">
               <Tag className="w-5 h-5" />
             </div>
             <h2 className="font-serif text-2xl font-black text-stone-900">Cupons de Desconto Autênticos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROMOTION_COUPONS.map((coupon) => (
              <div
                key={coupon.code}
                className="bg-white border-2 border-dashed border-stone-300 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between space-y-4 hover:border-brand-gold transition-colors"
              >
                {/* Visual side holes like true physical paper coupons */}
                <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 bg-stone-50 rounded-full border border-stone-200" />
                <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 bg-stone-50 rounded-full border border-stone-200" />

                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-2xl font-black text-brand-red font-mono leading-none">
                      {coupon.discountPercentage}% OFF
                    </span>
                    <span className="text-[9px] bg-stone-100 text-stone-500 font-bold px-2 py-0.5 rounded font-mono">
                      Mín: R$ {coupon.minPurchaseValue}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-stone-900">{coupon.code}</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">{coupon.description}</p>
                </div>

                <button
                  onClick={() => handleCopyCode(coupon.code)}
                  className={`w-full py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    copiedCode === coupon.code
                      ? "bg-brand-green text-white shadow"
                      : "bg-stone-100 hover:bg-brand-gold hover:text-white text-stone-800"
                  }`}
                >
                  {copiedCode === coupon.code ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copiado e Aplicado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Cupom</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Combos listing visual showcase */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
             <div className="p-1.5 bg-brand-green/10 rounded-lg text-brand-green">
               <Sparkles className="w-5 h-5 animate-float" />
             </div>
             <h2 className="font-serif text-2xl font-black text-stone-900">Nossos Combos Promocionais</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROMOTION_COMBOS.map((combo) => (
              <div
                key={combo.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div className="space-y-4">
                  {/* Photo cover */}
                  <div className="h-48 relative overflow-hidden bg-stone-150">
                    <img
                      src={combo.image}
                      alt={combo.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-brand-green text-white text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
                      {combo.badge}
                    </span>
                    <div className="absolute bottom-3.5 right-3.5 bg-brand-red pr-3.5 pl-3.5 py-1 text-white font-mono rounded-full font-black text-xs flex items-baseline gap-1.5 border border-white/10 shadow-md">
                      <span className="text-base">R$ {combo.price.toFixed(2)}</span>
                      <span className="text-[10px] line-through text-stone-300">R$ {combo.originalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Body description */}
                  <div className="p-5 space-y-3.5">
                    <h4 className="font-serif text-lg font-bold text-stone-950 group-hover:text-brand-red transition-colors">
                      {combo.title}
                    </h4>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      {combo.description}
                    </p>

                    <div className="bg-stone-50 p-3 rounded-xl border border-stone-150 space-y-1">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 font-mono flex items-center gap-1">
                        <Info className="w-3 h-3 text-brand-gold" /> Itens inclusos nesse combo:
                      </p>
                      <ul className="text-xs text-stone-600 space-y-0.5 list-inside list-disc">
                        {combo.itemsIncluded.map((item, id) => (
                          <li key={id}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => {
                      alert(`Ciao! Para montar as pizzas desse Combo ${combo.title}, adicione os itens correspondentes no cardápio e use o cupom correspondente!`);
                    }}
                    className="w-full py-2.5 border border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center block"
                  >
                    Montar esse Combo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Daily Promotions Roadmap */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-white/5 relative overflow-hidden">
          {/* Slices of Italian colors watermark */}
          <div className="absolute top-0 left-0 w-full h-[4px] flex">
            <div className="bg-emerald-600 flex-1"></div>
            <div className="bg-white flex-1"></div>
            <div className="bg-red-600 flex-1"></div>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-1">
              <span className="text-brand-gold font-mono uppercase text-xs font-bold flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-brand-gold animate-bounce" /> Programação de Promoções Diárias
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-black">Calendário Gastronômico MammaMia</h3>
              <p className="text-stone-400 text-xs">Acompanhe nossas campanhas diárias exclusivas de entregas.</p>
            </div>

            <div className="divide-y divide-white/10 text-sm">
              {dailySchedule.map((sched, key) => (
                <div key={key} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <div className="sm:col-span-3 font-serif font-bold text-brand-gold sm:text-base">
                    {sched.day}
                  </div>
                  <div className="sm:col-span-4 font-bold text-white text-xs sm:text-sm">
                    {sched.highlight}
                  </div>
                  <div className="sm:col-span-5 text-stone-400 text-xs">
                    {sched.desc}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-2">
              <button
                onClick={() => setIsCartOpen(true)}
                className="inline-flex py-3 px-8 bg-brand-gold hover:bg-brand-gold-dark text-stone-950 font-bold uppercase text-xs tracking-wider rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Abrir meu carrinho e pedir
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
