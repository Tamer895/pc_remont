import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); // отслеживание прокрутки
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch('/data/config.json')
      .then(res => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  // Обработчик скролла
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!config) return null;

  return (
    <header
      className={`backdrop-blur-md w-full fixed flex items-center justify-center max-lg:px-[5%] z-50 transition-colors duration-300 ${
        scrolled ? "bg-white/70" : "bg-white"
      }`}
    >
      <div className="w-full lg:w-4/5 2xl:w-3/4 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center">
          <Cpu size={48} className="text-[var(--primary-color)]" />
          <span className="text-[var(--black)] text-2xl font-bold ml-1">
            Pro<span className="text-[var(--primary-color)]">Fix</span>
          </span>
        </div>

        {/* Links */}
        <nav className="max-md:hidden text-[var(--black)]">
          <a href="#about" className="mx-3 hover:text-[var(--primary-color)] ease-linear duration-150">О нас</a>
          <a href="#services" className="mx-3 hover:text-[var(--primary-color)] ease-linear duration-150">Услуги</a>
          <a href="#prices" className="mx-3 hover:text-[var(--primary-color)] ease-linear duration-150">Цены</a>
          <a href="#reviews" className="mx-3 hover:text-[var(--primary-color)] ease-linear duration-150">Отзывы</a>
          <a href="#contacts" className="mx-3 hover:text-[var(--primary-color)] ease-linear duration-150">Контакты</a>
        </nav>

        {/* Phone Number + Burger */}
        <div className="flex items-center">
          <a href={`tel:${config['phone']}`} className="flex items-center text-[var(--primary-color)] font-bold max-sm:hidden sm:text-2xl max-md:mr-5">
            <Phone className="text-[var(--primary-color)] mr-2" strokeWidth={3}/>
            {config['phone']}
          </a>

          <button onClick={()=>setIsOpen(!isOpen)} className="cursor-pointer md:hidden">
            <Menu size={32} className="text-[var(--primary-color)]"/>
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed h-screen inset-0 bg-black z-30"
                onClick={() => setIsOpen(false)}
              />

              {/* Side Menu */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3 }}
                className="fixed top-0 right-0 h-screen w-64 bg-white shadow-lg !z-50"
              >
                <div className="w-full flex items-center justify-end p-6 pb-0">
                  <button onClick={()=>(setIsOpen(false))} className="p-2 cursor-pointer hover:bg-gray-100 rounded-full">
                    <X className="text-[var(--primary-color)]"/>
                  </button>
                </div>
                <nav className="flex flex-col">
                  <a className="hover:bg-gray-100 px-6 py-2 hover:text-[var(--primary-color)]" href="#">Главная</a>
                  <a className="hover:bg-gray-100 px-6 py-2 hover:text-[var(--primary-color)]" href="#">О нас</a>
                  <a className="hover:bg-gray-100 px-6 py-2 hover:text-[var(--primary-color)]" href="#">Услуги</a>
                  <a className="hover:bg-gray-100 px-6 py-2 hover:text-[var(--primary-color)]" href="#">Контакты</a>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
