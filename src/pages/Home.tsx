import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { MENU_ITEMS, REVIEWS } from "../services/data";
import { ArrowRight, Flame, Heart, Sparkles, Star, ShieldCheck, Milestone, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";

export default function Home() {
  const { addToCart } = useCart();

  // Find popular options
  const popularPizzas = MENU_ITEMS.filter((item) => item.isPopular).slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div id="home-view" className="font-sans overflow-hidden">
      
      {/* 1. Hero Section */}
      <section id="hero-banner" className="relative min-h-[70vh] bg-gradient-to-br from-stone-100 to-white flex items-center py-16 px-4 sm:px-6 lg:px-8 border-b border-stone-200 text-stone-900 overflow-hidden">
        {/* Subtle decorative background accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full filter blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-12 w-64 h-64 bg-brand-green/5 rounded-full filter blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Elegant Badge Tag */}
            <div className="inline-block px-3 py-1 bg-brand-red-light text-brand-red text-[10px] font-bold rounded-full uppercase tracking-widest border border-brand-red/15">
              Desde 1998 • Tradição Italiana
            </div>

            <h1 className="text-5xl sm:text-6xl font-serif font-black text-stone-900 leading-[0.95] tracking-tight">
              A Verdadeira<br /><span className="text-brand-red">Mamma Mia!</span>
            </h1>

            <p className="text-stone-600 text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
              Pizzas feitas em forno a lenha com ingredientes frescos importados da Itália, fermentação lenta de 48h e a paixão artesanal de quem ama cozinhar.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/cardapio"
                className="px-8 py-3.5 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold uppercase tracking-wider rounded transition-all shadow-lg hover:shadow-brand-red/20 text-center"
              >
                Ver Cardápio Completo
              </Link>
              <Link
                to="/sobre"
                className="border-2 border-stone-300 hover:border-stone-400 text-stone-700 px-8 py-3 rounded text-xs font-bold uppercase tracking-wider hover:bg-stone-100 transition-all text-center"
              >
                Nossa História
              </Link>
            </div>
          </motion.div>

          {/* Splendid circular Pizza frame in Professional Polish theme */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full border-[12px] border-white shadow-2xl overflow-hidden bg-stone-200 relative select-none pointer-events-none group">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
                alt="Margherita Supreme"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-4 text-white text-[11px] font-semibold uppercase tracking-widest">
                Margherita Supreme
              </div>
            </div>

            {/* Floating Highlight Card */}
            <div className="absolute -right-4 top-10 bg-white p-4 rounded-xl shadow-xl border border-stone-100/80 max-w-[190px]">
              <div className="text-brand-green text-[10px] font-black uppercase mb-1 tracking-wider">Destaque da Semana</div>
              <h4 className="font-serif text-base font-bold text-stone-900 leading-tight">Calabresa Gourmet</h4>
              <div className="text-brand-red font-black text-lg mt-1 font-mono">R$ 64,90</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Key Pillars Highlights Section (Red/Yellow/Green details) */}
      <section id="pillars-highlights" className="bg-brand-cream py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <h3 className="text-xs text-brand-green font-bold uppercase tracking-widest">
              Nossos Segredos de Qualidade
            </h3>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
              O que torna a nossa pizza irresistível?
            </h2>
            <div className="w-20 h-1 bg-brand-gold mx-auto mt-3 roundedFull"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border border-stone-150 rounded-2xl shadow-sm text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto shadow-inner text-xl">
                🥖
              </div>
              <h4 className="font-serif text-lg font-bold text-stone-950">Fermentação 48h</h4>
              <p className="text-stone-600 text-xs leading-relaxed">
                Nossa massa de farinha italiana tipo 00 descansa em temperatura e umidade controladas. O resultado é incrivelmente leve, fácil de digerir e com as famosas bolhas de fumaça na borda.
              </p>
            </div>

            <div className="p-6 bg-white border border-stone-150 rounded-2xl shadow-sm text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-red-100 text-red-800 rounded-2xl flex items-center justify-center mx-auto shadow-inner text-xl">
                🍅
              </div>
              <h4 className="font-serif text-lg font-bold text-stone-950">Tomates San Marzano</h4>
              <p className="text-stone-600 text-xs leading-relaxed">
                Utilizamos tomates rústicos colhidos na região do Monte Vesúvio. Menos acidez, doçura natural perfeita e polpa encorpada para um molho incrivelmente fresco e autêntico.
              </p>
            </div>

            <div className="p-6 bg-white border border-stone-150 rounded-2xl shadow-sm text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-800 rounded-2xl flex items-center justify-center mx-auto shadow-inner text-xl">
                🔥
              </div>
              <h4 className="font-serif text-lg font-bold text-stone-950">Forno de Pedra Italiana</h4>
              <p className="text-stone-600 text-xs leading-relaxed">
                As pizzas são assadas em nosso forno de pedra refratária de altíssima temperatura. Em apenas 90 segundos a pizza sai impecável, preservando o frescor e a elasticidade natural dos queijos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Items Carousels & Order Fast (Interactive Card Action) */}
      <section id="popular-showcase" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-10 pb-4 border-b border-stone-100">
            <div>
              <h3 className="text-xs text-brand-red font-bold uppercase tracking-widest pl-1">
                Preferidas do Forno
              </h3>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 mt-1">
                Pizzas que Conquistaram São Paulo
              </h2>
            </div>
            <Link
              to="/cardapio"
              className="text-sm font-semibold text-brand-gold hover:text-brand-gold-dark flex items-center gap-1 group transition-colors cursor-pointer"
            >
              <span>Ver cardápio completo</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {popularPizzas.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="bg-white border border-stone-100 rounded-xl overflow-hidden hover:shadow-md transition-all group flex flex-col"
              >
                {/* Visual Image container with badges */}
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

                {/* Body Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-brand-red transition-all">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-stone-500 line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                    
                    {/* Ingredients labels */}
                    {item.ingredients && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.ingredients.slice(0, 3).map((ing, i) => (
                          <span
                            key={i}
                            className="bg-stone-100 text-stone-600 text-[9px] px-2 py-0.5 rounded"
                          >
                            {ing}
                          </span>
                        ))}
                        {item.ingredients.length > 3 && (
                          <span className="text-[9px] pl-1 font-semibold text-brand-gold">
                            +{item.ingredients.length - 3} mais
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions row resembling the design template exactly */}
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-stone-100">
                    <span className="font-black text-brand-red text-base font-mono">
                      R$ {item.price.toFixed(2)}
                    </span>
                    <Link
                      to="/cardapio"
                      className="text-[10px] font-bold uppercase text-brand-green hover:text-brand-green-dark transition-colors"
                    >
                      + Escolher & Pedir
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Promotion Highlight banner */}
      <section id="promo-banner" className="bg-brand-green-dark text-white py-16 px-4 relative overflow-hidden">
        {/* Italian color lines decoration */}
        <div className="absolute top-0 right-0 h-full w-2 flex">
          <div className="bg-emerald-600 flex-1"></div>
          <div className="bg-white flex-1"></div>
          <div className="bg-red-600 flex-1"></div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-brand-gold font-bold uppercase text-xs tracking-wider font-mono">
              ★ Oferta Imperdível ★
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
              Sua primeira pizza com 10% de desconto!
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm">
              Use o cupom de fidelidade <strong>MAMMAMIA10</strong> ao finalizar o pedido no carrinho e aproveite o verdadeiro sabor italiano por um preço especial em qualquer pizza da casa.
            </p>
          </div>
          <div className="lg:col-span-4 text-center lg:text-right">
            <Link
              to="/promocoes"
              className="inline-block px-8 py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-stone-950 font-bold uppercase text-xs tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Ver Cupons e Combos
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Custome Reviews Testimonial Section */}
      <section id="testimonials" className="bg-stone-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h3 className="text-xs text-brand-green font-bold uppercase tracking-widest">
              Opinião de quem Saboreia
            </h3>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">
              O que dizem os nossos apaixonados por pizza
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mt-4 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-white p-6 border border-stone-200/60 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                {/* Stars and comment */}
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </div>

                {/* Cliente details */}
                <div className="flex items-center gap-3 pt-6 border-t border-stone-100 mt-6">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover shadow-sm bg-stone-100"
                  />
                  <div>
                    <h4 className="font-sans font-bold text-xs text-stone-900">{review.name}</h4>
                    <p className="text-[10px] text-stone-500 font-medium">{review.role}</p>
                  </div>
                </div>

                {/* Giant Quote quote decor */}
                <div className="absolute right-6 top-4 text-stone-100 font-serif text-7xl select-none pointer-events-none font-black translate-y-2">
                  ”
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Traditional Italian Invitation Footer bar */}
      <section id="italian-invite" className="border-t border-stone-200 bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="flex justify-center items-center gap-1.5 text-brand-red animate-pulse">
            <Heart className="w-5 h-5 fill-current" />
            <span className="text-xs uppercase font-bold tracking-widest font-mono text-brand-green">MammaMia Tradizione</span>
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-950">
            Sinta o cheirinho de manjericão fresco saindo direto do forno!
          </h3>
          <p className="text-stone-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Nós não entregamos apenas refeições. Entregamos a paixão, a cultura e a tradição italiana em cada detalhe. Traga sua família ou faça seu pedido sem sair de casa!
          </p>
          <div className="pt-2">
            <Link
              to="/cardapio"
              className="inline-block px-8 py-3.5 bg-brand-green hover:bg-brand-green-dark text-white font-bold uppercase text-xs tracking-wider rounded-xl shadow-lg shadow-brand-green/10 transition-all cursor-pointer"
            >
              Fazer Pedido Agora mesmo
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
