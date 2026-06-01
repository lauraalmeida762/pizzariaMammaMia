import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ScrollToTop from "../components/ScrollToTop";
import { Pizza } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // Trigger elegant loading spinner on initial app launch
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Guarantee that switching pages rolls the viewpoint up back to top smoothly
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* Premium Loading Screen Entrance */
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="fixed inset-0 bg-stone-950 z-50 flex flex-col items-center justify-center font-sans"
          >
            <div className="text-center space-y-4">
              <div className="relative inline-block">
                <div className="w-16 h-16 border-4 border-dashed border-brand-gold rounded-full animate-spin flex items-center justify-center" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Pizza className="w-7 h-7 text-brand-red animate-bounce" />
                </div>
              </div>
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-black text-white tracking-wide">
                  MammaMia
                </h2>
                <p className="text-[10px] text-brand-green uppercase tracking-widest font-semibold">
                  Il Gusto della Vera Pizza...
                </p>
              </div>
            </div>

            {/* Decorative Italian color footer lines inside preloader */}
            <div className="absolute bottom-0 left-0 w-full h-[6px] flex">
              <div className="bg-emerald-700 flex-1"></div>
              <div className="bg-white flex-1"></div>
              <div className="bg-red-700 flex-1"></div>
            </div>
          </motion.div>
        ) : (
          /* Full Client Page Container Frame */
          <motion.div
            key="app-root-frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col min-h-screen"
          >
            {/* Header / Navbar */}
            <Navbar />

            {/* Main Interactive Screen Panel */}
            <main className="flex-grow">
              <Outlet />
            </main>

            {/* Global floating utility buttons */}
            <CartDrawer />
            <FloatingWhatsApp />
            <ScrollToTop />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
