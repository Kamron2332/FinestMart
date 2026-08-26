type ProductCardProps = {
  name: string;
  price: string;
  className?: string;
  icon: "spinach" | "carrot";
};

function SpinachIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="52" rx="10" ry="4" fill="#DCE9C8" />
      <path d="M32 52C32 52 14 44 16 24C16 24 30 22 32 40C34 22 48 24 48 24C50 44 32 52 32 52Z" fill="#5B9A3B" />
      <path d="M32 52C32 40 32 30 32 22" stroke="#3F7A28" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 30C25 32 28 36 30 40" stroke="#3F7A28" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 30C39 32 36 36 34 40" stroke="#3F7A28" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CarrotIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M24 14C24 14 30 6 34 10C38 14 30 18 30 18" fill="#4E9A3A" />
      <path d="M28 16C28 16 33 9 37 12C41 15 34 19 34 19" fill="#4E9A3A" />
      <path d="M20 20C24 16 40 16 44 20C48 24 40 54 32 58C24 54 16 24 20 20Z" fill="#F0983A" />
      <path d="M32 24V52" stroke="#D97C1F" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <path d="M26 28L28 48" stroke="#D97C1F" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <path d="M38 28L36 48" stroke="#D97C1F" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export default function ProductCard({ name, price, className = "", icon }: ProductCardProps) {
  return (
    <div
      className={`bg-white dark:bg-[#1d2129] rounded-2xl border border-black/5 dark:border-white/10 shadow-lg shadow-black/5 p-4 w-40 text-center animate-fade-in-up ${className}`}
    >
      <div className="bg-cream dark:bg-white/5 rounded-xl flex items-center justify-center h-20 mb-3">
        {icon === "spinach" ? <SpinachIcon /> : <CarrotIcon />}
      </div>
      <p className="font-semibold text-sm text-ink dark:text-cream">{name}</p>
      <p className="text-brand text-sm font-bold mt-0.5">{price}</p>
    </div>
  );
}
