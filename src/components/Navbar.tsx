import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X, Phone, Clock, Pizza } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { cartItems, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: "Início", path: "/" },
    { label: "Cardápio", path: "/cardapio" },
    { label: "Promoções", path: "/promocoes" },
    { label: "Sobre Nós", path: "/sobre" },
    { label: "Contato", path: "/contato" },
  ];

  const handleMobileLinkClick = (path: string) => {
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* Upper Info Strip */}
      <div id="info-strip" className="bg-brand-green text-white text-xs py-2 px-4 flex flex-wrap justify-between items-center gap-2 border-b border-white/10 relative z-30 font-sans">
        {/* Italian Color Accent lines on top of the strip */}
        <div className="absolute top-0 left-0 w-full h-[3px] flex">
          <div className="bg-emerald-600 flex-1"></div>
          <div className="bg-white flex-1"></div>
          <div className="bg-red-600 flex-1"></div>
        </div>

        <div className="flex items-center gap-4 mx-auto md:mx-0">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-gold" />
            Terça a Domingo: 18:00 às 23:30
          </span>
          <span className="hidden md:flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-brand-gold" />
            (11) 99999-9999
          </span>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="bg-brand-red text-white font-semibold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Entrega Grátis acima de R$ 90!
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header id="main-header" className="sticky top-0 bg-white/95 backdrop-blur-md shadow-md z-40 border-b border-stone-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-red flex items-center justify-center rounded-lg transition-all group-hover:bg-brand-red-dark shadow">
              <span className="text-white font-serif text-2xl font-bold italic">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-brand-red font-serif font-black text-xl leading-none uppercase tracking-tight group-hover:text-brand-red-dark transition-colors">MammaMia</span>
              <span className="text-brand-green text-[10px] font-bold uppercase tracking-widest leading-none mt-0.5">Pizzaria Artesanal</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-semibold rounded-lg transition-all relative ${
                    isActive
                      ? "text-brand-red bg-brand-red-light/50"
                      : "text-stone-700 hover:text-brand-red hover:bg-stone-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions panel */}
          <div className="flex items-center gap-3">
            {/* Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 bg-stone-100 hover:bg-brand-gold/10 text-stone-800 hover:text-brand-gold-dark rounded-xl transition-all relative cursor-pointer shadow-sm"
              aria-label="Toggle Shopping Bag"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              <AnimatePresence>
                {totalItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-white font-mono"
                  >
                    {totalItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* CTA Buy online pizza */}
            <Link
              to="/cardapio"
              className="hidden sm:inline-flex px-6 py-2.5 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs leading-none uppercase tracking-wider rounded-full shadow-lg hover:shadow-brand-green/20 transition-all transform hover:-translate-y-0.5"
            >
              Fazer Pedido
            </Link>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-stone-600 hover:text-stone-950 transition-colors"
              aria-label="Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t border-stone-200 bg-white overflow-hidden shadow-inner absolute left-0 w-full z-30"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleMobileLinkClick(link.path)}
                    className="w-full text-left py-2 px-3 text-sm font-semibold rounded-lg hover:bg-stone-50 text-stone-800 hover:text-brand-red transition-all flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="text-stone-300">→</span>
                  </button>
                ))}
                
                <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="w-full py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 text-center font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-brand-gold" />
                    <span>Meu Carrinho ({totalItemsCount})</span>
                  </button>
                  <button
                    onClick={() => handleMobileLinkClick("/cardapio")}
                    className="w-full py-3 bg-brand-red hover:bg-brand-red-dark text-white text-center font-bold text-xs uppercase tracking-wider rounded-lg"
                  >
                    Fazer Pedido
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
