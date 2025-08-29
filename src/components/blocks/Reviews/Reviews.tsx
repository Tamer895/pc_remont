import { Star } from "lucide-react";

import a from "../../../assets/reviews/a.jpg";
import b from "../../../assets/reviews/b.jpg";
import c from "../../../assets/reviews/c.jpg";
import d from "../../../assets/reviews/d.jpg";

const reviews = [
  {
    name: "Анна Ковалева",
    photo: a,
    rating: 5,
    text: "Обратилась в сервис с проблемой ноутбука — не включался и сильно грелся. Мастер почистил систему охлаждения, заменил термопасту и ноутбук заработал как новый. Очень довольна результатом!"
  },
  {
    name: "Владимир Попов",
    photo: b,
    rating: 5,
    text: "Компьютер начал жутко тормозить, думал покупать новый. Обратился сюда, специалисты быстро поставили SSD и перенесли все данные. Теперь работает в несколько раз быстрее. Спасибо за честность и качество!"
  },
  {
    name: "Игорь Демин",
    photo: c,
    rating: 5,
    text: "Отличный сервис! Устранили проблему с видеокартой всего за день. Цены адекватные, мастер всё подробно объяснил и показал. Теперь игры идут без лагов, буду рекомендовать друзьям."
  },
  {
    name: "Марина Лебедева",
    photo: d,
    rating: 5,
    text: "Обновила свой старый ПК — добавили память, заменили блок питания и настроили Windows. Работает тихо и быстро. Очень понравилось, что специалисты всё сделали аккуратно и профессионально."
  }
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="w-full px-4 sm:px-8 md:px-16 lg:px-20 py-16 flex flex-col items-center"
    >
      <h2 className="text-2xl font-bold mb-8 md:text-4xl text-center relative z-10 text-[var(--black)]">
        Отзывы клиентов
      </h2>

      <div className="w-full grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.15)] transition"
          >
            <img
              src={review.photo}
              alt={review.name}
              className="w-20 h-20 rounded-full mb-4 object-cover"
            />
            <h3 className="font-semibold text-lg mb-3 text-[var(--black)]">
              {review.name}
            </h3>
            <div className="flex mb-3">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < review.rating
                      ? "text-[var(--primary-color)]"
                      : "text-gray-300"
                  }
                  fill={i < review.rating ? "currentColor" : "none"}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600 mb-4">"{review.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}
