import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 mt-10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink/50 dark:text-cream/50">
        <Link href="#home" className="text-lg font-extrabold">
          <span className="text-brand">Finest</span>
          <span className="text-brand-2">Mart</span>
        </Link>
        <p>© {new Date().getFullYear()} FinestMart. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
}
