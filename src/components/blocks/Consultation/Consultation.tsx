import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState, useEffect } from "react";

interface Config {
  token: string;
  api_route: string;
}

export default function Consultation() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [config, setConfig] = useState<Config | null>(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  if (!config) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch(config.api_route, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          auth: config.token,
        },
        body: JSON.stringify({
          phone,
          message,
          source: "ReactApp-Consultation",
        }),
      });

      if (!response.ok) {
        throw new Error("Ошибка отправки");
      }

      alert("Данные успешно отправлены. Спасибо за обращение!");
      setPhone("");
      setMessage("");
    } catch (error) {
      console.error("Ошибка:", error);
      alert("Не удалось отправить заявку. Попробуйте позже.");
    }
  };

  return (
    <section className="relative w-full max-md:py-10 overflow-hidden bg-gradient-to-r from-[var(--primary-color)]/90 via-[var(--primary-color)] to-[var(--primary-color)]/80">
      {/* Фоновые элементы */}
      <div className="absolute inset-0">
        <div className="absolute w-[600px] h-[600px] bg-[var(--primary-color)]/20 rounded-full -top-40 -left-40 blur-3xl animate-pulse"></div>
        <div className="absolute w-[800px] h-[800px] bg-[var(--primary-color)]/15 rounded-full -bottom-40 -right-40 blur-3xl animate-spin-slow"></div>
      </div>

      <div className="relative z-10 w-[90%] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Левая часть — текст + форма */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="backdrop-blur-xl bg-white/10 p-10 rounded-3xl shadow-2xl border border-white/20"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Бесплатная консультация <span className="text-[var(--primary-light)]">специалиста</span>
          </h2>
          <p className="text-gray-200 mb-8">
            Оставьте свои данные, и мы свяжемся с вами в течение 15 минут, чтобы помочь решить вашу проблему.
          </p>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {/* <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-5 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:ring-2 focus:ring-[var(--primary-color)] outline-none transition"
            /> */}
            <input
              type="tel"
              placeholder="Ваш номер телефона"
              value={phone}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                setPhone(val);
              }}
              className="px-5 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:ring-2 focus:ring-[var(--primary-color)] outline-none transition"
            />
            <textarea
              placeholder="Комментарий (необязательно)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="px-5 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:ring-2 focus:ring-[var(--primary-color)] outline-none transition resize-none"
              rows={3}
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-[var(--primary-light)] cursor-pointer text-white rounded-xl py-3 text-lg font-semibold hover:bg-[var(--primary-color)]/90 transition"
            >
              <Send className="w-5 h-5" />
              Отправить заявку
            </button>
          </form>
        </motion.div>

        {/* Правая часть — изображение */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative h-[600px] max-md:hidden"
        >
          <img
            src="https://urgaps.ru/uplfile/Menedzher_urpi.jpg"
            alt="Специалист"
            className="relative shadow-2xl w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
