"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Yetkazib berish qancha vaqt oladi?",
    a: "Odatda buyurtma shahar ichida 60-90 daqiqada yetkaziladi.",
  },
  {
    q: "To'lovni qanday amalga oshiraman?",
    a: "Naqd pul (Cash on Delivery), plastik karta yoki onlayn to'lov orqali to'lashingiz mumkin.",
  },
  {
    q: "Mahsulot sifatidan norozi bo'lsam nima qilaman?",
    a: "24 soat ichida murojaat qilsangiz, mahsulotni bepul almashtiramiz yoki pulingizni qaytaramiz.",
  },
  {
    q: "Qaysi hududlarga yetkazib berasiz?",
    a: "Hozircha shahar markazi va unga yaqin tumanlarga yetkazib beramiz.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="max-w-7xl mx-auto px-5 md:px-8 py-14 scroll-mt-20">
      <h2 className="text-2xl font-bold text-ink dark:text-cream mb-8">FAQ</h2>
      <div className="max-w-2xl divide-y divide-black/5 dark:divide-white/10 border-t border-b border-black/5 dark:border-white/10">
        {FAQS.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className="w-full flex items-center justify-between py-4 text-left"
                aria-expanded={open}
              >
                <span className="font-medium text-ink dark:text-cream text-sm sm:text-base">
                  {item.q}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`shrink-0 ml-4 text-brand transition-transform ${open ? "rotate-45" : ""}`}
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              {open && (
                <p className="pb-4 text-sm text-ink/60 dark:text-cream/60 max-w-xl">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
