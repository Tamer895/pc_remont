import { useEffect, useState } from "react";

import clock from "../../../assets/contacts/clock.svg";
import marker from "../../../assets/contacts/marker.svg";
import phone from "../../../assets/contacts/phone.svg";

interface Config {
  phone: string;
  email: string;
  city: string;
  address: string;
  yandex_map_link: string;
}

export default function Contacts() {
  const [config, setConfig] = useState<Config | null>(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then((data: Config) => setConfig(data))
      .catch(console.error);
  }, []);

  if (!config) return null;

  return (
    <section id="contacts" className="w-full py-20">
      <h1 className="text-3xl text-[var(--black)] sm:text-4xl font-bold text-center mb-10">
        Наши контакты
      </h1>

      <div className="w-11/12 md:w-4/5 2xl:w-[75%] mx-auto flex flex-col md:flex-row items-center justify-between gap-y-10">
        {/* Контактная информация */}
        <div className="w-full md:w-[40%] flex flex-col items-center md:items-start justify-between gap-6">
          {/* Телефон */}
          <div className="flex items-center">
            <div className="w-14 h-14 max-lg:hidden mr-3 flex items-center justify-center rounded-full bg-[var(--primary-color)]">
              <img className="w-8 h-8" src={phone} alt="" />
            </div>
            <div>
              <h1 className="text-[rgb(43,43,43)] font-bold text-center md:text-left">
                {config.phone}
              </h1>
              <p className="font-light text-[rgb(60,60,60)] text-center md:text-left">
                {config.email}
              </p>
            </div>
          </div>

          {/* Адрес */}
          <div className="flex items-center">
            <div className="w-14 h-14 max-lg:hidden mr-3 flex items-center justify-center rounded-full bg-[var(--primary-color)]">
              <img className="w-8 h-8" src={marker} alt="" />
            </div>
            <div>
              <h1 className="text-[rgb(43,43,43)] font-bold text-center md:text-left">
                {config.city}
              </h1>
              <p className="font-light text-[rgb(60,60,60)] text-center md:text-left">
                {config.city}, {config.address}
              </p>
            </div>
          </div>

          {/* Время работы */}
          <div className="flex items-center">
            <div className="w-14 h-14 max-lg:hidden mr-3 flex items-center justify-center rounded-full bg-[var(--primary-color)]">
              <img className="w-8 h-8" src={clock} alt="" />
            </div>
            <div>
              <h1 className="text-[rgb(43,43,43)] font-bold text-center md:text-left">
                24 часа
              </h1>
              <p className="font-light text-[rgb(60,60,60)] text-center md:text-left">
                Без выходных
              </p>
            </div>
          </div>
        </div>

        {/* Карта */}
        <div className="w-full md:w-[60%] min-h-[300px]">
          <iframe
            title="Yandex Map"
            src={config.yandex_map_link}
            className="w-full h-full aspect-video rounded-xl"
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
