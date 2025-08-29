import { Users, Wrench, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative w-[90%] mx-auto flex flex-col items-center my-10 md:my-20 overflow-hidden">
      {/* --- Фоновые фигуры и паттерны --- */}
      <div className="absolute inset-0 -z-10">
        {/* Полупрозрачный квадрат */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-blue-500/10 rotate-12" />

        {/* Круг */}
        <div className="absolute bottom-16 right-16 w-32 h-32 bg-[var(--primary-color)]/15 rounded-full" />

        {/* Треугольник через clip-path */}
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-purple-500/15"
             style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} />

        {/* SVG pattern сетка */}
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold mb-2 md:text-4xl relative z-10 text-[var(--black)]">О нас</h2>
      <h3 className="text-center text-sm px-5 md:text-lg text-gray-600 relative z-10">
        В нашем сервисе бесплатная диагностика и выезд на дом. <br className="max-md:hidden"/> 
        Мы гарантируем качественную работу.
      </h3>
      
      <div className="relative w-full flex flex-col items-center justify-center pt-10 md:flex-row md:items-start md:justify-between md:w-3/5 z-10">
        {/* Карточка */}
        <div className="flex flex-col items-center mb-10 hover:scale-105 transition-transform">
          <div className="w-28 h-28 rounded-full flex flex-col items-center justify-center text-4xl font-bold 
                         bg-gradient-to-br from-[var(--primary-color)] to-blue-500 text-white shadow-xl">
            <Award className="w-8 h-8 mb-1" />
            12
          </div>
          <span className="text-md mt-3 text-gray-700">лет на рынке</span>
        </div>

        <div className="flex flex-col items-center mb-10 hover:scale-105 transition-transform">
          <div className="w-28 h-28 rounded-full flex flex-col items-center justify-center text-4xl font-bold 
                         bg-gradient-to-br from-green-400 to-emerald-600 text-white shadow-xl">
            <Wrench className="w-8 h-8 mb-1" />
            2122
          </div>
          <span className="text-md mt-3 text-gray-700 text-center w-32">
            устройства получили новую жизнь
          </span>
        </div>

        <div className="flex flex-col items-center mb-10 hover:scale-105 transition-transform">
          <div className="w-28 h-28 rounded-full flex flex-col items-center justify-center text-4xl font-bold 
                         bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-xl">
            <Users className="w-8 h-8 mb-1" />
            34
          </div>
          <span className="text-md mt-3 text-gray-700 text-center w-32">
            человека в штате
          </span>
        </div>
      </div>
    </section>
  )
}
