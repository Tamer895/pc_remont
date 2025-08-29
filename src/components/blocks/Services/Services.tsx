import { Button } from "../../ui/Button/Button";

type CardProps = {
  title: string;
  list: string[];
  imageUrl?: string;
  buttonText?: string;
  className?: string
};

export function Card({ title, list, imageUrl, buttonText = "Подробнее", className }: CardProps) {
  return (
    <div className={`${className} w-full md:w-1/3 bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center justify-between p-4`}>
      {/* Изображение */}
      <div className="">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-52 object-cover rounded-t-2xl mb-4"
        />
      )}

      {/* Заголовок */}
      <h3 className="text-xl font-bold text-center mb-3">{title}</h3>

      {/* Список */}
      <ul className="list-disc list-inside marker:text-blue-500 text-gray-700 mb-4 w-full">
        {list.map((item, idx) => (
            <li key={idx}>{item}</li>
        ))}
      </ul>
      </div>

      {/* Кнопка */}
      <Button
      id="open-fullscreen-form"
        variant="outline"
        className="!text-[var(--primary-color)] !border-1 hover:!text-white w-full"
      >
        {buttonText}
      </Button>
    </div>
  );
}

export default function Services() {
  const servicesData = [
    {
      title: "Ремонт компьютеров и ноутбуков",
      imageUrl: "https://remont.antishop.kz/img/services/remont-kompyuterov-i-noutbukov/ремонт-ноутбуков.jpg",
      list: [
        "Проконсультируем по возникшим вопросам.",
        "Переустановим программное обеспечение.",
        "Обновим драйверы и удалим вирусы."
      ],
      buttonText: "Записаться"
    },
    {
      title: "Чистка компьютеров и ноутбуков",
      imageUrl: "https://computerr.kz/cleaningpc.jpg",
      list: [
        "Чистим систему охлаждения и прочие комплектующие.",
        "После чистки наносим на процессоры свежую термопасту.",
        "Удаляем окисление с материнской платы и платы жесткого диска."
      ],
      buttonText: "Записаться"
    },
  ];

  return (
    <section id="services" className="relative w-[90%] lg:w-full mx-auto flex flex-col items-center my-10 md:my-20">
      {/* Фоновые изображения */}
      <img 
        src="https://ipc2u.ru/upload/medialibrary/243/gyst0a0b3mtkfyk485jf0fjl97vno3hj.png"
        alt="Motherboard"
        className="absolute left-0 top-10 w-64 hidden md:block"
      />
      <img 
        src="https://28bit.ru/wa-data/public/shop/products/31/87/8731/images/20836/20836.970.png"
        alt="Graphics card"
        className="absolute right-0 bottom-10 w-72 hidden md:block"
      />

      <h2 className="text-2xl font-bold mb-8 md:text-4xl text-center relative z-10 text-[var(--black)]">Наши услуги</h2>

      <div className="relative z-10 w-full flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-6">
        {servicesData.map((service, idx) => (
          <Card
            key={idx}
            className="h-[525px]"
            title={service.title}
            imageUrl={service.imageUrl}
            list={service.list}
            buttonText={service.buttonText}
          />
        ))}
        <Card
          title={"Восстановление и оптимизация Windows"}
          imageUrl={"https://dommaster.kh.ua/wp-content/uploads/2018/07/windwows-install.jpg"}
          list={[
            "Настраиваем систему.", 
            "Возвращаем операционную систему в рабочее состояние после сбоя.", 
            "Устраняем серьезные ошибки в БИОС и других программных элементах.",
            "Восстанавливаем удаленные файлы и данные с поврежденных дисков.",
            "Удаление вирусов и настройки системы.",
            "Проводим программно-профилактическое обслуживание.",
            "Ускоряем компьютер с помощью специальных программ.",
            "Удаляем вирусы и программный «хлам», замедляющий компьютеры."
          ]}
          buttonText={"Записаться"}
        />
      </div>
    </section>
  )
}
