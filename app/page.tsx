"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Lista funcționalităților afișate pe pagina principală
const features = [
  { icon: "📚", title: "Biblioteca ta", description: "Organizează toate cursurile într-un singur loc." },
  { icon: "🧠", title: "Neuronel AI", description: "Primește explicații și rezumate din cursurile tale." },
  { icon: "🎬", title: "Video AI", description: "Transformă videoclipurile în materiale de studiu." },
  { icon: "🎯", title: "Flashcards", description: "Memorează informațiile prin recapitulare inteligentă." },
];

export default function Home() {
  const featuresRef = useRef<HTMLElement>(null);
  const [temaDeschisa, setTemaDeschisa] = useState(false);

  useEffect(() => {
    // 1. Animăm elementele cu clasa "reveal" când intră în ecran
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("reveal-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    // 2. Schimbăm tema paginii când secțiunea de funcționalități se apropie
    const verificaTema = () => {
      const pozitie = featuresRef.current?.getBoundingClientRect().top ?? Infinity;
      setTemaDeschisa(pozitie <= window.innerHeight * 0.65);
    };

    window.addEventListener("scroll", verificaTema, { passive: true });
    window.addEventListener("resize", verificaTema);
    verificaTema();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", verificaTema);
      window.removeEventListener("resize", verificaTema);
    };
  }, []);

  const tema = temaDeschisa ? "tema-deschisa" : "tema-inchisa";
  const accent = temaDeschisa ? "accent-deschis" : "accent-inchis";

  return (
    <main className={`pagina-principala ${tema}`}>
      <header className="absolute top-6 right-6 flex gap-3 z-10">

      <Link href="/login" className="border border-[#D4AF37] rounded-lg px-5 py-2 text-white hover:bg-[#890034] transition-colors">
        Login
      </Link>

      <Link href="/register" className="bg-[#D4AF37] text-[#650021] rounded-lg px-5 py-2 font-semibold hover:bg-[#F0D98D] transition-colors">
        Sign up
      </Link>

    </header>
      {/* Secțiunea 1: Titlul */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="reveal text-6xl md:text-8xl font-bold">
          Neur<span className={accent}>ON</span>
        </h1>
        <p className="reveal reveal-delay-1 mt-4 text-2xl">NeurON. Stres OFF.</p>
        <p className="reveal reveal-delay-2 mt-4">Asistentul tău inteligent de studiu.</p>
        <a href="#functionalitati" className={`mt-10 inline-block ${accent}`}>
          Descoperă NeurON ↓
        </a>
      </section>

      {/* Secțiunea 2: Funcționalitățile */}
      <section ref={featuresRef} id="functionalitati" className="min-h-screen flex flex-col justify-center px-6 py-24">
        <h2 className="reveal text-4xl font-bold text-center">Învață în stilul tău.</h2>

        <div className="max-w-5xl w-full mx-auto mt-12 grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => (
            <article key={feature.title} className={`reveal reveal-delay-${(index % 3) + 1} card`}>
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold" style={{ color: "var(--visiniu)" }}>{feature.title}</h3>
              <p className="mt-3 text-gray-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Secțiunea 3: Butonul de acces */}
      <section className="min-h-[65vh] flex flex-col items-center justify-center text-center px-6 py-24">
        <h2 className="reveal text-4xl font-bold">Activează-ți neuronii!</h2>
        <Link href="/dashboard" className="reveal reveal-delay-1 mt-8 inline-block rounded-xl px-8 py-4 font-bold"
          style={{ backgroundColor: "var(--auriu)", color: "var(--visiniu-inchis)" }}>
          Intră în platformă
        </Link>
      </section>

    </main>
  );
}