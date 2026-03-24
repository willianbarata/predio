"use client";

import { useEffect, useRef } from "react";

const testimonials = [
  {
    text: "Excelente investimento, já valorizou muito! A qualidade do acabamento superou todas as minhas expectativas.",
    author: "Ricardo Alves",
    role: "Investidor",
    initials: "RA",
  },
  {
    text: "Atendimento profissional e transparente. Desde a compra até a entrega, cada etapa foi acompanhada com cuidado.",
    author: "Fernanda Costa",
    role: "Proprietária",
    initials: "FC",
  },
  {
    text: "Comprei na planta e foi a melhor decisão. O empreendimento ficou lindo e a valorização foi incrível.",
    author: "Marcos Souza",
    role: "Proprietário",
    initials: "MS",
  },
];

export default function DepoimentosSection() {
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
    <section id="depoimentos" className="section depoimentos" ref={sectionRef}>
      <div className="container">
        <div className="text-center animate-on-scroll">
          <span className="section-label">O que dizem nossos clientes</span>
          <h2 className="section-title">Depoimentos</h2>
          <div className="gold-divider" />
        </div>
        <div className="depoimentos-grid">
          {testimonials.map((item, i) => (
            <div
              key={item.author}
              className={`depoimento-card animate-on-scroll animate-delay-${
                i + 1
              }`}
            >
              <svg
                className="depoimento-quote-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
              </svg>
              <div className="depoimento-stars">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="depoimento-star" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="depoimento-text">&ldquo;{item.text}&rdquo;</p>
              <div className="depoimento-author">
                <div className="depoimento-avatar">{item.initials}</div>
                <div>
                  <div className="depoimento-author-name">{item.author}</div>
                  <div className="depoimento-author-role">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
