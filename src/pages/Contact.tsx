import { useState, useEffect, FormEvent } from "react";
import { useCart } from "../context/CartContext";
import { Phone, MapPin, Mail, Clock, Send, CheckCircle2, ChevronRight, Compass } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  const { setIsCartOpen } = useCart();
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "Pedidos",
    message: ""
  });
  const [formSent, setFormSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Check if pizzeria is open based on actual Brazilian Time (simplified local timezone calculation)
  useEffect(() => {
    const checkPizzeriaStatus = () => {
      const now = new Date();
      const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, 2 = Tuesday, etc.
      const currentHour = now.getHours();
      const currentMinutes = now.getMinutes();
      const currentTimeInMinutes = currentHour * 60 + currentMinutes;

      // Closed on Mondays (1)
      if (currentDay === 1) {
        setIsOpenNow(false);
        return;
      }

      // Operational Hours: 18:00 (1080 mins) to 23:30 (1410 mins)
      const openTime = 18 * 60;
      const closeTime = 23 * 60 + 30;

      if (currentTimeInMinutes >= openTime && currentTimeInMinutes <= closeTime) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(false);
      }
    };

    checkPizzeriaStatus();
    const interval = setInterval(checkPizzeriaStatus, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setErrorMessage("Por favor, preencha todos os campos obrigatórios marcados com *");
      return;
    }

    // Simulate success submission
    setFormSent(true);
    setContactForm({ name: "", email: "", subject: "Pedidos", message: "" });
    setTimeout(() => {
      setFormSent(false);
    }, 5000);
  };

  const handleGetDirections = () => {
    // Open actual maps coordinates for Paulista 1200 São Paulo SP
    window.open(
      "https://www.google.com/maps/dir/?api=1&destination=-23.5615,-46.6560",
      "_blank"
    );
  };

  return (
    <div id="contact-view" className="font-sans py-12 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-brand-red font-mono font-bold uppercase tracking-widest block">
            ★ Central MammaMia • Fale Conosco
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900">
            Dúvidas, Críticas e Mensagens
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
            Quer agendar uma reserva, planejar um evento corporativo ou de família ou relatar sua experiência? Fale diretamente com a gerência do restaurante através de nossos canais oficiais.
          </p>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-2 rounded"></div>
        </div>

        {/* Live Open / Closed indicator box */}
        <div className="max-w-4xl mx-auto">
          {isOpenNow ? (
            <div className="bg-emerald-50 border border-emerald-250 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div className="text-sm">
                  <span className="text-emerald-800 font-bold font-mono uppercase bg-emerald-100 rounded px-2 py-0.5 text-xs mr-2">Aberto Agora!</span>
                  <span className="text-stone-600 font-medium">Nossa cozinha de forno a lenha já está assando pizzas maravilhosas.</span>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(true)}
                className="py-1.5 px-4 bg-brand-green hover:bg-brand-green-dark text-white rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                Fazer Pedido Online
              </button>
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
                <div className="text-sm">
                  <span className="text-amber-800 font-bold font-mono uppercase bg-amber-100 rounded px-2 py-0.5 text-xs mr-2">Fechado no momento</span>
                  <span className="text-stone-600 font-medium font-serif-ital">
                    Terça a Domingo das 18h às 23:30. Agende seu pedido ou mande uma mensagem!
                  </span>
                </div>
              </div>
              <span className="text-xs text-amber-800 font-medium font-mono">Status: Forno Desligado</span>
            </div>
          )}
        </div>

        {/* Coordinates and Contact Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Coordinates Details Column (Solid cards) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm flex-1">
              <h3 className="font-serif text-2xl font-bold text-stone-900 border-b border-stone-100 pb-3">
                Canais de Contato
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-red-light text-brand-red rounded-xl flex-shrink-0">
                    <MapPin className="w-5 h-5 animate-float" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-stone-950 text-sm">Visite nossa Casa</h4>
                    <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                      Av. Paulista, 1200 - Bela Vista<br />
                      São Paulo - SP, CEP 01310-100
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-stone-950 text-sm">Central de Atendimento</h4>
                    <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                      Fixo: (11) 3322-1100<br />
                      WhatsApp: (11) 99999-9999 (Pedidos rápidos)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-700 rounded-xl flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-stone-950 text-sm">Contato Eletrônico</h4>
                    <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                      E-Mail: sac@pizzeriamammamia.com.br<br />
                      Mídia e parcerias: marketing@pizzeriamammamia.com.br
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-gold/10 text-brand-gold-dark rounded-xl flex-shrink-0">
                    <Clock className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-stone-950 text-sm">Cronograma de Funcionamento</h4>
                    <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                      Terça a Quinta: 18h às 23h<br />
                      Sexta/Sábado/Domingo: 18h às 23:30h<br />
                      <span className="text-brand-red font-semibold font-serif-ital">(Fechado nas segundas-feiras)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA action map */}
            <div className="bg-brand-green p-6 rounded-3xl text-white relative overflow-hidden shadow-md">
              <div className="absolute right-3 bottom-3 opacity-15">
                <Compass className="w-24 h-24 rotate-12" />
              </div>
              <h4 className="font-serif text-lg font-bold text-brand-gold mb-1">Como nos encontrar?</h4>
              <p className="text-xs text-stone-250 mb-4 max-w-sm leading-relaxed">
                Estamos localizados a apenas 3 quadras do metrô Trianon-Masp, no coração pulsante da Paulista. Vagas com convênio e valet no local.
              </p>
              <button
                onClick={handleGetDirections}
                className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-dark text-stone-950 font-bold uppercase text-[10px] tracking-wider rounded-lg flex items-center gap-1 shadow cursor-pointer transition-all"
              >
                <span>Ver rota no GPS</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive contact message form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            {formSent ? (
               <div className="h-full flex flex-col items-center justify-center text-center py-20 px-4 space-y-4">
                 <div className="w-16 h-16 bg-brand-green-light text-brand-green rounded-full flex items-center justify-center animate-bounce">
                   <CheckCircle2 className="w-10 h-10" />
                 </div>
                 <h3 className="font-serif text-2xl font-bold text-brand-green">Sua mensagem foi enviada!</h3>
                 <p className="text-stone-600 text-sm max-w-sm">
                   Nonno Saverio e nossa equipe já estão preparando a resposta adequada. Retornaremos em seu e-mail de contato em até 24 horas úteis.
                 </p>
                 <div className="text-xs font-semibold text-brand-gold bg-brand-cream/60 py-2 px-4 rounded-full border border-brand-gold/10">
                   🇮🇹 Grazie mille por prestigiar nossa pizzaria!
                 </div>
               </div>
            ) : (
               <form onSubmit={handleFormSubmit} className="space-y-5">
                 <div>
                   <h3 className="font-serif text-2xl font-bold text-stone-900 leading-tight">Enviar Mensagem</h3>
                   <p className="text-stone-400 text-xs">Preencha o formulário institucional para receber suporte.</p>
                 </div>

                 {errorMessage && (
                   <div className="p-3 bg-brand-red-light border border-brand-red/10 text-brand-red text-xs rounded-lg flex items-center gap-2">
                     <span className="font-bold">Aviso:</span> {errorMessage}
                   </div>
                 )}

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-stone-700">Seu Nome *</label>
                     <input
                       type="text"
                       required
                       placeholder="Ex: João da Silva"
                       value={contactForm.name}
                       onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                       className="w-full py-2 px-3 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 placeholder-stone-400 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold"
                     />
                   </div>

                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-stone-700 font-sans">E-mail para resposta *</label>
                     <input
                       type="email"
                       required
                       placeholder="joao@gmail.com"
                       value={contactForm.email}
                       onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                       className="w-full py-2 px-3 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 placeholder-stone-400 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold"
                     />
                   </div>
                 </div>

                 <div className="space-y-1">
                   <label className="text-xs font-semibold text-stone-700">Assunto da Mensagem *</label>
                   <select
                     value={contactForm.subject}
                     onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                     className="w-full py-2 px-3 rounded-lg border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold cursor-pointer"
                   >
                     <option value="Pedidos">Pedidos & Entregas do Site</option>
                     <option value="Reservas">Reserva de Mesas ou Salão</option>
                     <option value="Eventos">Eventos e Corporativos</option>
                     <option value="Sugestao">Crítica, Elogio ou Sugestão de Sabor</option>
                   </select>
                 </div>

                 <div className="space-y-1 font-sans">
                   <label className="text-xs font-semibold text-stone-700 block">Escreva sua Mensagem *</label>
                   <p className="text-[10px] text-stone-400">Descreva detalhadamente o seu pedido, data ou dúvida.</p>
                   <textarea
                     required
                     placeholder="Escreva aqui..."
                     value={contactForm.message}
                     onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                     maxLength={2000}
                     className="w-full py-2.5 px-3 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 placeholder-stone-400 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold h-44 resize-none"
                   />
                 </div>

                 <button
                   type="submit"
                   className="w-full py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-brand-red/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                 >
                   <Send className="w-4 h-4" />
                   <span>Enviar E-mail di Mamma</span>
                 </button>
               </form>
            )}
          </div>

        </div>

        {/* 4. Beautiful stylized Mock Map / GPS interactive wrapper */}
        <section className="space-y-4">
          <div className="border-b border-stone-200 pb-2">
             <h2 className="font-serif text-xl font-bold text-stone-900">Mapa de Cobertura</h2>
             <p className="text-stone-400 text-xs mt-0.5">Entregamos em um raio de até 7km do Bela Vista sem cobrança adicional.</p>
          </div>

          <div className="relative h-96 rounded-3xl overflow-hidden border border-stone-200 bg-stone-150 shadow-inner group">
             {/* Beautiful custom vector stylized map image/background simulation */}
             <div className="absolute inset-0 bg-stone-100 flex items-center justify-center p-4">
               {/* Embed styled high professional live StreetView preview or custom graphic */}
               <iframe
                 title="Pizzaria MammaMia Localização"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3657.1974797086885!2d-46.658514524670076!3d-23.561349578800104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2c%201200%20-%20Bela%20Vista%2c%20S%C3%A3o%20Paulo%20-%20SP%2c%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1717200000000!5m2!1spt-BR!2sbr"
                 className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-300 pointer-events-auto"
                 allowFullScreen={false}
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
               />
             </div>
          </div>
        </section>

      </div>
    </div>
  );
}
