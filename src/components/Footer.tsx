import { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Pizza, Phone, MapPin, Mail, Instagram, Facebook, Clock, Sparkles } from "lucide-react";

export default function Footer() {
  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Grazie! Você se inscreveu com sucesso no clube do desconto MammaMia! 🍕");
  };

  return (
    <footer id="main-footer" className="bg-stone-950 text-stone-200 border-t border-stone-900 pt-16 pb-8 relative overflow-hidden font-sans">
      {/* Decorative background visual stripes */}
      <div className="absolute bottom-0 left-0 w-full h-[6px] flex">
        <div className="bg-emerald-700 flex-1"></div>
        <div className="bg-white flex-1"></div>
        <div className="bg-red-700 flex-1"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* About Company Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-brand-red/10 rounded-lg">
              <Pizza className="w-6 h-6 text-brand-red" />
            </div>
            <span className="font-serif text-2xl font-black text-white">
              MammaMia <span className="text-brand-gold text-lg">Pizzaria</span>
            </span>
          </div>
          <p className="text-stone-400 text-xs leading-relaxed">
            Desde 1998, trazendo a essência autêntica da gastronomia napolitana para a sua mesa. Nossos ingredientes são importados, nossa massa fermenta por 48h e nosso molho é de tomates San Marzano.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-stone-800 hover:border-brand-gold hover:text-brand-gold rounded-full text-stone-400 transition-colors"
              aria-label="Facebook Link"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-stone-800 hover:border-brand-gold hover:text-brand-gold rounded-full text-stone-400 transition-colors"
              aria-label="Instagram Link"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-white border-b border-stone-800 pb-2">Links Rápidos</h4>
          <ul className="space-y-2 text-xs text-stone-400">
            <li>
              <Link to="/" className="hover:text-brand-gold transition-colors">
                Início / Infromações
              </Link>
            </li>
            <li>
              <Link to="/cardapio" className="hover:text-brand-gold transition-colors">
                Cardápio Completo
              </Link>
            </li>
            <li>
              <Link to="/promocoes" className="hover:text-brand-gold transition-colors">
                Ofertas & Cupons
              </Link>
            </li>
            <li>
              <Link to="/sobre" className="hover:text-brand-gold transition-colors">
                Nossa História
              </Link>
            </li>
            <li>
              <Link to="/contato" className="hover:text-brand-gold transition-colors">
                Contato & Localização
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-white border-b border-stone-800 pb-2">Central do Cliente</h4>
          <ul className="space-y-3.5 text-xs text-stone-400">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
              <span>Av. Paulista, 1200 - Bela Vista - São Paulo / SP</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>(11) 99999-9999 / (11) 3322-1100</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>contato@pizzeriamammamia.com.br</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
              <div>
                <p>Terça a Quinta: 18h às 23h</p>
                <p>Sexta a Domingo: 18h às 23:30h</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Newsletter Club discount column */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-white border-b border-stone-800 pb-2 flex items-center gap-1.5">
            <Sparkles className="w-4.5 h-4.5 text-brand-gold" /> Clube di Sconto
          </h4>
          <p className="text-stone-400 text-xs leading-relaxed">
            Cadastre seu e-mail para receber ofertas exclusivas, cupons de desconto secretos e convites para degustações.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-1">
            <input
              type="email"
              required
              placeholder="Seu melhor e-mail"
              className="flex-1 text-xs py-2 px-3 rounded bg-stone-900 border border-stone-850 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold"
            />
            <button
              type="submit"
              className="py-2 px-3.5 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold rounded shadow transition-all cursor-pointer"
            >
              Fazer Parte
            </button>
          </form>
        </div>

      </div>

      {/* Footer copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-stone-500 text-center md:text-left">
          &copy; {new Date().getFullYear()} Pizzaria MammaMia. Todos os direitos reservados. CNPJ: 12.345.678/0001-90.
        </p>
        <p className="text-[10px] text-stone-600 flex items-center gap-1 font-mono">
          <span>Elaborado com Paixão Italiana</span>
          <span>🍎</span>
        </p>
      </div>
    </footer>
  );
}
