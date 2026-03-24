"use client";

import { useEffect, useRef } from "react";

export default function LocalizacaoSection() {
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
      { threshold: 0.15 }
    );

    const els = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="localizacao" className="section localizacao" ref={sectionRef}>
      <div className="container">
        <div className="localizacao-grid">
          <div className="animate-on-scroll">
            <div className="localizacao-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119065.4232611441!2d-49.45025825!3d-20.78985615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bdad66c81e80b9%3A0xf87ff17d3aee2c2d!2sS%C3%A3o%20Jos%C3%A9%20do%20Rio%20Preto%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização - São José do Rio Preto"
              />
            </div>
          </div>
          <div>
            <div className="animate-on-scroll">
              <span className="localizacao-label">Localização</span>
              <h2 className="localizacao-title">
                Uma região que não para de crescer
              </h2>
              <div
                className="gold-divider"
                style={{ margin: "24px 0" }}
              />
            </div>
            <div className="localizacao-city animate-on-scroll animate-delay-1">
              <svg viewBox="0 0 24 24" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              São José do Rio Preto — SP
            </div>
            <p className="localizacao-text animate-on-scroll animate-delay-2">
              Região em constante crescimento e valorização imobiliária. Uma das
              cidades com melhor qualidade de vida do interior paulista,
              referência em saúde, educação e comércio.
            </p>
            <div className="localizacao-highlights animate-on-scroll animate-delay-3">
              <div className="localizacao-highlight">
                <div className="localizacao-highlight-icon">
                  <svg viewBox="0 0 24 24" strokeWidth="2">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <span>Alta valorização imobiliária</span>
              </div>
              <div className="localizacao-highlight">
                <div className="localizacao-highlight-icon">
                  <svg viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <span>Infraestrutura completa</span>
              </div>
              <div className="localizacao-highlight">
                <div className="localizacao-highlight-icon">
                  <svg viewBox="0 0 24 24" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span>Acesso rápido a serviços essenciais</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
