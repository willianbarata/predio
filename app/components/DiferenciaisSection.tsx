"use client";

import { useEffect, useRef } from "react";

const diferenciais = [
  {
    title: "Localizações estratégicas",
    desc: "Empreendimentos em regiões com infraestrutura completa e alta demanda.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Alto potencial de valorização",
    desc: "Investimentos com retorno garantido em áreas de crescimento constante.",
    icon: (
      <svg viewBox="0 0 24 24">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
  {
    title: "Acabamento moderno",
    desc: "Materiais premium e design contemporâneo em cada detalhe.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: "Segurança e conforto",
    desc: "Sistemas modernos de segurança e ambientes projetados para o bem-estar.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Facilidade de pagamento",
    desc: "Condições flexíveis e personalizadas para realizar seu investimento.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
];

export default function DiferenciaisSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const els = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="diferenciais" className="section diferenciais" ref={sectionRef}>
      <div className="container">
        <div className="text-center animate-on-scroll">
          <span className="section-label">Por que escolher a gente</span>
          <h2 className="section-title">Nossos diferenciais</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Cada detalhe pensado para oferecer o melhor em qualidade de vida e
            retorno financeiro.
          </p>
        </div>
        <div className="diferenciais-grid">
          {diferenciais.map((item, i) => (
            <div
              key={item.title}
              className={`diferencial-card animate-on-scroll animate-delay-${
                i + 1
              }`}
            >
              <div className="diferencial-icon">{item.icon}</div>
              <h3 className="diferencial-title">{item.title}</h3>
              <p className="diferencial-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
