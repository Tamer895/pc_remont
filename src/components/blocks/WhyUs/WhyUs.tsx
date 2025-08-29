import { Wrench, UserCheck, Truck, ShieldCheck } from "lucide-react";

export default function WhyUs() {
  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 py-12 md:py-20">
      <div className="w-[90%] lg:w-4/5 mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12 md:text-4xl text-[var(--black)]">
          Почему выбирают <span className="text-[var(--primary-color)]">нас?</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[var(--primary-color)]/10 text-[var(--primary-color)] mb-4">
              <Wrench size={32} />
            </div>
            <p className="text-lg font-medium">
              Отправляемся чинить вашу технику сразу после заявки
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[var(--primary-color)]/10 text-[var(--primary-color)] mb-4">
              <UserCheck size={32} />
            </div>
            <p className="text-lg font-medium">
              Нанимаем только квалифицированных мастеров
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[var(--primary-color)]/10 text-[var(--primary-color)] mb-4">
              <Truck size={32} />
            </div>
            <p className="text-lg font-medium">
              Берем на себя транспортировку и диагностику бесплатно
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[var(--primary-color)]/10 text-[var(--primary-color)] mb-4">
              <ShieldCheck size={32} />
            </div>
            <p className="text-lg font-medium">
              Несем ответственность за работу и даем гарантию
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
