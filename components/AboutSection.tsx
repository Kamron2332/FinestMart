export default function AboutSection() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-5 md:px-8 py-14 scroll-mt-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl font-bold text-ink dark:text-cream mb-4">About Us</h2>
          <p className="text-ink/60 dark:text-cream/60 leading-relaxed">
            FinestMart — bu sizga eng yangi va sifatli oziq-ovqat mahsulotlarini
            uyingizgacha yetkazib beruvchi xizmat. Biz fermer xo&apos;jaliklari
            bilan to&apos;g&apos;ridan-to&apos;g&apos;ri ishlaymiz, shuning uchun
            mahsulotlarimiz doim yangi va arzon narxda.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            ["5,000+", "Mamnun mijozlar"],
            ["120+", "Yetkazib beruvchilar"],
            ["300+", "Mahsulot turlari"],
            ["4.9/5", "O'rtacha reyting"],
          ].map(([stat, label]) => (
            <div
              key={label}
              className="rounded-2xl bg-white dark:bg-[#1d2129] border border-black/5 dark:border-white/10 p-5 text-center"
            >
              <p className="text-2xl font-extrabold text-brand">{stat}</p>
              <p className="text-xs text-ink/50 dark:text-cream/50 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
