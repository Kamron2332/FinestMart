"use client";

const CATEGORIES = [
  {
    title: "Dairy Products",
    emoji: "🥛",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "Vegetables & Fruits",
    emoji: "🥕",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "Spices & Seasonings",
    emoji: "🌶️",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "Honey",
    emoji: "🍯",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "Flour",
    emoji: "🌾",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

type CategorySectionProps = {
  searchTerm: string;
};

export default function CategorySection({ searchTerm }: CategorySectionProps) {
  const filtered = CATEGORIES.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <section id="categories" className="max-w-7xl mx-auto px-5 md:px-8 py-10 scroll-mt-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl font-bold text-ink dark:text-cream">Categories</h2>
        {searchTerm && (
          <p className="text-sm text-ink/50 dark:text-cream/50">
            &quot;{searchTerm}&quot; uchun {filtered.length} ta natija
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-ink/60 dark:text-cream/60 text-sm">
          Hech narsa topilmadi. Boshqa so&apos;z bilan qidirib ko&apos;ring.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {filtered.map((c) => (
            <div
              key={c.title}
              className="group cursor-pointer rounded-2xl p-5 bg-white dark:bg-[#1d2129] border border-black/5 dark:border-white/10 hover:border-brand/40 hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-xl bg-cream dark:bg-white/5 flex items-center justify-center text-2xl mb-4 group-hover:scale-105 transition-transform">
                {c.emoji}
              </div>
              <p className="font-semibold text-ink dark:text-cream">{c.title}</p>
              <p className="text-xs text-ink/50 dark:text-cream/50 mt-1 leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
