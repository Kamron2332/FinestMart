"use client";

import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Iltimos, barcha maydonlarni to'ldiring.");
      return;
    }
    setError("");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="max-w-7xl mx-auto px-5 md:px-8 py-14 scroll-mt-20">
      <h2 className="text-2xl font-bold text-ink dark:text-cream mb-2">Contact</h2>
      <p className="text-ink/60 dark:text-cream/60 text-sm mb-8 max-w-md">
        Savolingiz bormi? Bizga xabar qoldiring, tez orada javob beramiz.
      </p>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <div>
          <label className="block text-xs font-medium text-ink/60 dark:text-cream/60 mb-1">
            Ism
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Ismingiz"
            className="w-full bg-white dark:bg-[#1d2129] border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-cream outline-none focus:ring-2 focus:ring-brand/40"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink/60 dark:text-cream/60 mb-1">
            Email
          </label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="siz@misol.com"
            className="w-full bg-white dark:bg-[#1d2129] border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-cream outline-none focus:ring-2 focus:ring-brand/40"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink/60 dark:text-cream/60 mb-1">
            Xabar
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Xabaringiz..."
            className="w-full bg-white dark:bg-[#1d2129] border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-cream outline-none focus:ring-2 focus:ring-brand/40 resize-none"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}
        {sent && (
          <p className="text-sm text-green-600 dark:text-green-400">
            Xabaringiz yuborildi! Tez orada bog&apos;lanamiz.
          </p>
        )}

        <button
          type="submit"
          className="bg-brand text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:brightness-95 transition"
        >
          Yuborish
        </button>
      </form>
    </section>
  );
}
