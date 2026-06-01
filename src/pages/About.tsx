import { Clock, ShieldCheck, Heart, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div id="about-us-view" className="font-sans py-12 bg-stone-50">
      
      {/* Hero Header */}
      <section className="relative h-64 bg-stone-900 flex items-center justify-center text-white text-center px-4 overflow-hidden mb-12">
        <div className="absolute inset-0 bg-stone-950/70 z-10" />
        <img
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
          alt="Tradição Italiana na Cozinha"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 space-y-2">
          <h2 className="text-xs text-brand-gold font-mono uppercase tracking-widest font-bold">Conheça nossa Jornada</h2>
          <h1 className="font-serif text-4xl sm:text-5xl font-black text-white">Nossa História</h1>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-2 rounded"></div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core narrative */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold text-brand-red uppercase tracking-widest block font-mono">
              ★ Desde 1998 • Tradição de Família
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-stone-900 leading-tight">
              Como tudo começou: De Nápoles para o coração de São Paulo
            </h2>
            <div className="w-16 h-0.5 bg-brand-gold"></div>
            
            <p className="text-stone-600 text-sm leading-relaxed">
              Tudo começou nos anos 90, quando o jovem <strong>Nonno Saverio</strong> decidiu emigrar de sua amada cidade natal, Nápoles, na Itália. Ele trazia em sua bagagem apenas uma mala de roupas e o caderninho de receitas secretas que herdara de sua mãe, a autêntica Mamma Mia do sul da Itália.
            </p>
            <p className="text-stone-600 text-sm leading-relaxed">
              Instalado no bairro tradicional da Bela Vista, em São Paulo, Nonno decidiu abrir uma pequena portinha em 1998 com apenas um forno a lenha rústico e três mesas. Ele amassava as pizzas à mão todas as manhãs e as servia com um sorriso acolhedor no rosto. O aroma incomparável de manjericão e massa assando logo chamou a atenção de toda a vizinhança.
            </p>
            <p className="text-stone-600 text-sm leading-relaxed font-semibold text-brand-green">
              "Fazer pizza não é apenas misturar ingredientes; é um ato de adoração, de paciência e de compartilhamento de amor." - Nonno Saverio
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=500&q=80"
              alt="Massa de pizza polvilhada"
              className="rounded-2xl h-64 w-full object-cover shadow-sm hover:scale-102 transition-transform"
            />
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
              alt="Mesa de pizzas italianas"
              className="rounded-2xl h-64 w-full object-cover shadow-sm translate-y-6 hover:scale-102 transition-transform"
            />
          </div>
        </section>

        {/* Dynamic Metric achievements panel */}
        <section className="bg-brand-green text-white p-8 sm:p-12 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative overflow-hidden">
          {/* Italian flag background watermark */}
          <div className="absolute top-0 left-0 w-full h-1.5 flex">
            <div className="bg-emerald-600 flex-1"></div>
            <div className="bg-white flex-1"></div>
            <div className="bg-red-600 flex-1"></div>
          </div>

          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-gold">25+</div>
            <div className="text-stone-200 text-xs uppercase tracking-wider font-mono">Anos de Tradição</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-gold">300k+</div>
            <div className="text-stone-200 text-xs uppercase tracking-wider font-mono">Clientes Felizes</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-gold">48h</div>
            <div className="text-stone-200 text-xs uppercase tracking-wider font-mono">Fermentação Lenta</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-gold">100%</div>
            <div className="text-stone-200 text-xs uppercase tracking-wider font-mono">Ingredientes Nobres</div>
          </div>
        </section>

        {/* Mission Vision Values Grid */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6"
        >
          <motion.div
            variants={itemVariants}
            className="p-8 bg-white border border-stone-200/60 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 bg-brand-red-light text-brand-red rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 animate-float" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900">Nossa Missão</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Preservar orgulhosamente os métodos tradicionais de panificação e molhos napolitanos, proporcionando sabor autêntico, leveza impecável e o calor do amor italiano a cada cliente.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="p-8 bg-white border border-stone-200/60 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 bg-brand-green-light text-brand-green rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-brand-green" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900">Nossa Visão</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Consolidar-se como a pizzaria artesanal de referência gastronômica e excelência em São Paulo, famosa pela qualidade intransigente dos insumos e sensibilidade italiana autêntica.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="p-8 bg-white border border-stone-200/60 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 bg-yellow-105 text-brand-gold-dark rounded-lg flex items-center justify-center bg-yellow-50">
              <Heart className="w-5 h-5 text-brand-gold" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900">Nossos Valores</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Fidelidade às raízes, rigor higiênico, amabilidade rústica familiar, respeito às técnicas ancestrais e cuidado ambiental ao selecionar parceiros locais sustentáveis.
            </p>
          </motion.div>
        </motion.section>

        {/* Gallery of Environment/Ingredients */}
        <section className="space-y-6 pt-6">
          <div className="text-center space-y-2">
            <h3 className="text-xs text-brand-red font-bold uppercase tracking-widest">Nossa Casa</h3>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
              A cozinha é o coração da nossa pizzaria
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-2xl h-64 bg-stone-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80"
                alt="Chefe de cozinha picando manjericão"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white">
                <p className="text-xs font-semibold">Tudo preparado fresco diariamente com carinho</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl h-64 bg-stone-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80"
                alt="Forno rústico com pizza"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white">
                <p className="text-xs font-semibold">Fogo a lenha tradicional de eucalipto certificado</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl h-64 bg-stone-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eea50f6?auto=format&fit=crop&w=600&q=80"
                alt="Insumos nobres, queijo e tomate"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white">
                <p className="text-xs font-semibold">Queijo legítimo fatiado e azeites finos</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
