import { useState, useEffect, FormEvent } from "react";
import { MessageSquareCode, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [clientMessage, setClientMessage] = useState("");

  const handleStartChat = (e: FormEvent) => {
    e.preventDefault();
    if (!clientMessage.trim()) return;

    const encoded = encodeURIComponent(
      `Ciao! Gostaria de tirar uma dúvida sobre a Pizzaria MammaMia: \n\n"${clientMessage}"`
    );
    window.open(`https://wa.me/5511999999999?text=${encoded}`, "_blank");
    setClientMessage("");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col"
          >
            {/* Pop-up header */}
            <div className="bg-brand-green p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-white/20 overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=150&q=80"
                    alt="Atendimento MammaMia"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-brand-green" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold leading-tight">Atendimento MammaMia</h4>
                  <p className="text-[10px] text-brand-green-light">Online • Responde em instantes</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded-full transition-all"
                aria-label="Delete Pop-up"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bubble area */}
            <div className="p-4 bg-stone-50 flex-1 space-y-3 min-h-[120px]">
              <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm max-w-[85%] text-xs text-stone-700 border border-stone-100">
                🇮🇹 <strong>Ciao! Benevenuto!</strong> Como posso ajudar você hoje com seus pedidos, reservas ou cardápio?
              </div>
            </div>

            {/* Input area */}
            <form onSubmit={handleStartChat} className="p-3 bg-white border-t border-stone-100 flex gap-1.5">
              <input
                type="text"
                placeholder="Escreva sua dúvida aqui..."
                value={clientMessage}
                onChange={(e) => setClientMessage(e.target.value)}
                className="flex-1 py-2 px-3 text-xs bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green text-stone-800"
              />
              <button
                type="submit"
                className="p-2.5 bg-brand-green hover:bg-brand-green-dark text-white rounded-lg flex items-center justify-center shadow transition-all cursor-pointer"
                aria-label="Send messenger"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main trigger circular float button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-emerald-600 transition-all cursor-pointer relative"
        aria-label="Iniciar Conversa no WhatsApp"
      >
        <MessageSquareCode className="w-7 h-7" />
        <span className="absolute -top-1 -left-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
      </motion.button>
    </div>
  );
}
