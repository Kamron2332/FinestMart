"use client";

import ProductCard from "./ProductCard";

const FEATURES = [
  "Fresh Vegetables",
  "100% Guarantee",
  "Cash on Delivery",
  "Fast Delivery",
];

type HeroProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

export default function Hero({ searchTerm, onSearchChange }: HeroProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: copy */}
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-ink dark:text-cream">
            Let your <span className="text-brand">groceries</span>
            <br />
            come to you
          </h1>
          <p className="mt-5 text-ink/60 dark:text-cream/60 max-w-md">
            Get fresh groceries online without stepping out to make delicious
            food with the freshest ingredients
          </p>

          <form onSubmit={handleSubmit} className="mt-7 flex max-w-md">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search here"
              className="flex-1 bg-white dark:bg-[#1d2129] border border-black/10 dark:border-white/10 rounded-l-full px-5 py-3 text-sm text-ink dark:text-cream placeholder:text-ink/40 dark:placeholder:text-cream/40 outline-none focus:ring-2 focus:ring-brand/40"
            />
            <button
              type="submit"
              aria-label="Qidirish"
              className="bg-brand text-white rounded-r-full px-5 flex items-center justify-center hover:brightness-95 transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </form>

          <ul className="mt-7 grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-ink/70 dark:text-cream/70 max-w-sm">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-brand-2 flex items-center justify-center shrink-0">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: image + floating cards */}
        <div className="relative flex justify-center md:justify-start md:pl-2">
          {/* decorative squiggle */}
          <svg
            className="absolute -top-8 right-4 w-64 h-64 text-brand/25 -z-0 hidden sm:block"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M20 100C20 60 60 20 100 20C140 20 160 50 150 80C140 110 100 90 90 120C80 150 130 160 160 140"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="relative z-10 w-full max-w-sm">
            {/* Plain <img> on purpose: sidesteps next/image's build-time sharp
                dependency, which fails silently on some Windows setups. */}
            <img
              src="/hero-light.webp"
              alt="Yetkazib beruvchi"
              width={640}
              height={688}
              loading="eager"
              className="w-full h-auto block dark:hidden"
            />
            <img
              src="/hero-dark.webp"
              alt="Yetkazib beruvchi"
              width={640}
              height={730}
              loading="eager"
              className="w-full h-auto hidden dark:block"
            />
          </div>

          <ProductCard
            name="Fresh Spinach"
            price="$12.00"
            icon="spinach"
            className="absolute top-4 right-2 md:right-4 z-20"
          />
          <ProductCard
            name="Fresh Carrot"
            price="$9.00"
            icon="carrot"
            className="absolute bottom-10 right-2 md:right-8 z-20"
          />
        </div>
      </div>
    </section>
  );
}
