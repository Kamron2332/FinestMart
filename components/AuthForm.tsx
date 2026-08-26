"use client";

import Link from "next/link";
import { useState } from "react";

type AuthFormProps = {
  mode: "signin" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isSignUp = mode === "signup";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSignUp && !form.name) {
      setError("Ismingizni kiriting.");
      return;
    }
    if (!form.email || !form.password) {
      setError("Email va parolni kiriting.");
      return;
    }
    if (form.password.length < 6) {
      setError("Parol kamida 6 belgidan iborat bo'lishi kerak.");
      return;
    }
    setError("");
    setSuccess(true);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-[#14171c] px-5">
      <div className="w-full max-w-md bg-white dark:bg-[#1d2129] border border-black/5 dark:border-white/10 rounded-2xl shadow-lg p-8">
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-brand">Finest</span>
          <span className="text-brand-2">Mart</span>
        </Link>

        <h1 className="text-xl font-bold text-ink dark:text-cream mt-6 mb-1">
          {isSignUp ? "Hisob yarating" : "Xush kelibsiz"}
        </h1>
        <p className="text-sm text-ink/50 dark:text-cream/50 mb-6">
          {isSignUp
            ? "Bir necha soniyada ro'yxatdan o'ting."
            : "Hisobingizga kiring va xarid qilishni davom ettiring."}
        </p>

        {success ? (
          <p className="text-sm text-green-600 dark:text-green-400 bg-green-500/10 rounded-xl px-4 py-3">
            {isSignUp
              ? "Hisobingiz muvaffaqiyatli yaratildi!"
              : "Muvaffaqiyatli kirdingiz!"}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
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
                  className="w-full bg-cream dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-cream outline-none focus:ring-2 focus:ring-brand/40"
                />
              </div>
            )}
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
                className="w-full bg-cream dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-cream outline-none focus:ring-2 focus:ring-brand/40"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink/60 dark:text-cream/60 mb-1">
                Parol
              </label>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                placeholder="••••••••"
                className="w-full bg-cream dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-cream outline-none focus:ring-2 focus:ring-brand/40"
              />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full bg-brand text-white text-sm font-semibold px-6 py-3 rounded-full hover:brightness-95 transition"
            >
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </form>
        )}

        <p className="text-sm text-ink/50 dark:text-cream/50 mt-6">
          {isSignUp ? "Hisobingiz bormi?" : "Hisobingiz yo'qmi?"}{" "}
          <Link
            href={isSignUp ? "/signin" : "/signup"}
            className="text-brand font-semibold hover:underline"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </Link>
        </p>
      </div>
    </div>
  );
}
