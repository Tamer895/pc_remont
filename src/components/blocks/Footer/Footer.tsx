import {useState, useEffect} from "react";

export default function Footer() {

    const [config, setConfig] = useState(null);
    
      useEffect(() => {
        fetch('/data/config.json') // Путь от корня сайта
          .then(res => res.json())
          .then(setConfig)
          .catch(console.error);
      }, []);
    
      if (!config) return ;
  return (
    <footer className="bg-[#212529] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-start gap-8">
        {/* Logo & Text */}
        <div className="flex flex-col items-start">
          <div className="text-2xl font-bold mb-2">
            
            <div className="flex items-center">
            {/* <img width={50} className="rounded-sm" src={logo} alt="logo" /> */}
            <h1 className="font-normal text-lg max-xl:hidden text-white">
                <span className="font-semibold">РЕМОНТ</span>
                <br /> КОМПЬЮТЕРОВ
            </h1>
            </div>
          </div>
          <p className="text-sm text-gray-400 max-w-xs">
          Не является публичной офертой (Ст. 437 ГК РФ).
<br />
{config['phone']}

          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <a href="#about" className="hover:text-gray-300 transition">О нас</a>
          <a href="#services" className="hover:text-gray-300 transition">Услуги</a>
          <a href="#prices" className="hover:text-gray-300 transition">Цены</a>
          <a href="#reviews" className="hover:text-gray-300 transition">Отзывы</a>
          <a href="#contacts" className="hover:text-gray-300 transition">Контакты</a>
        </div>
      </div>

      <div className="mt-10 text-center text-xs text-gray-500">
        {config['ie']}, {config['inn']}
      </div>
    </footer>
  );
}
