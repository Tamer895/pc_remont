"use client";
import { useState } from "react";
import { Button } from "../../ui/Button/Button";

export default function RepairServices() {
  const generalServices = [
    { name: "Диагностика компьютера", price: "0 ₽" },
    { name: "Установка программ", price: "500 ₽" },
    { name: "Удаление вирусов", price: "400 ₽" },
    { name: "Настройка интернета", price: "300 ₽" },
  ];

  const repairServices = [
    { name: "Ремонт блока питания", price: "1000 ₽" },
    { name: "Ремонт материнской платы", price: "1500 ₽" },
    { name: "Замена жесткого диска", price: "800 ₽" },
    { name: "Ремонт ноутбука после залития", price: "2000 ₽" },
  ];

  const [activeTab, setActiveTab] = useState<"general" | "repair">("general");

  const currentServices = activeTab === "general" ? generalServices : repairServices;

  return (
    <section id="prices" className="relative w-full py-16">
      {/* Фоновое изображение */}
      <div className="absolute inset-0">
        <img
          src="https://com-dv.ru/wa-data/public/shop/themes/default/images/remont-computerov.jpg"
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" /> {/* затемнение */}
      </div>

      <div className="relative z-10 w-[90%] lg:w-3/4 mx-auto text-white">
        <h2 className="text-3xl font-bold text-center mb-8">Виды ремонта</h2>

        {/* Навигация */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={"outline"}
            onClick={() => setActiveTab("general")}
            className={`px-6 ${activeTab === "general" ? "!bg-white !text-[var(--primary-color)]" : "!text-white !border-white hover:!bg-white hover:!text-[var(--primary-color)]"}`}
          >
            Общие
          </Button>
          <Button
            variant={"outline"}
            onClick={() => setActiveTab("repair")}
            className={`px-6 ${activeTab === "repair" ? "!bg-white !text-[var(--primary-color)]" : "!text-white !border-white hover:!bg-white hover:!text-[var(--primary-color)]"}`}
          >
            Ремонт
          </Button>
        </div>

        {/* Таблица */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-white/10">
              <th className="p-3 text-left">Услуга</th>
              <th className="p-3 text-left">Цена</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {currentServices.map((service, idx) => (
              <tr key={idx} className="border-b border-white/20 hover:bg-white/10">
                <td className="p-3">{service.name}</td>
                <td className="p-3">{service.price}</td>
                <td className="p-3 text-right">
                  <Button
      id="open-fullscreen-form" variant="outline" className="!text-white !border-white hover:!bg-white hover:!text-[var(--primary-color)]">
                    Заказать
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
