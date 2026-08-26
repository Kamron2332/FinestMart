"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import SalesSection from "@/components/SalesSection";
import FaqSection from "@/components/FaqSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Navbar />
      <main>
        <Hero searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <CategorySection searchTerm={searchTerm} />
        <SalesSection />
        <FaqSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
