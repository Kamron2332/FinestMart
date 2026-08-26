const DEALS = [
  { title: "Weekend Fruits", cut: "-20%", color: "bg-[#F2643C]" },
  { title: "Dairy Bundle", cut: "-15%", color: "bg-[#EFA23D]" },
  { title: "Spice Box", cut: "-30%", color: "bg-[#5B9A3B]" },
];

export default function SalesSection() {
  return (
    <section id="sales" className="max-w-7xl mx-auto px-5 md:px-8 py-14 scroll-mt-20">
      <h2 className="text-2xl font-bold text-ink dark:text-cream mb-2">Sales</h2>
      <p className="text-ink/60 dark:text-cream/60 text-sm mb-8 max-w-md">
        Haftalik chegirmalar — sevimli mahsulotlaringizni arzonroq narxda oling.
      </p>
      <div className="grid sm:grid-cols-3 gap-6">
        {DEALS.map((d) => (
          <div
            key={d.title}
            className="rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 bg-white dark:bg-[#1d2129]"
          >
            <div className={`${d.color} h-24 flex items-center justify-center text-white text-3xl font-extrabold`}>
              {d.cut}
            </div>
            <div className="p-4">
              <p className="font-semibold text-ink dark:text-cream">{d.title}</p>
              <p className="text-xs text-ink/50 dark:text-cream/50 mt-1">
                Faqat shu hafta amal qiladi.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
