"use client";

import { useEffect, useRef } from "react";

export default function EmpreendimentoSection() {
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
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    const els = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="empreendimento"
      className="section empreendimento"
      ref={sectionRef}
    >
      <div className="container">
        <div className="empreendimento-grid">
          <div className="animate-on-scroll">
            <div className="empreendimento-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/Create_a_cinematic_timelapse_construction_animatio_929780bba2_079.jpg"
                alt="Residencial Vista Horizonte"
                loading="lazy"
              />
              <span className="empreendimento-image-badge">Lançamento</span>
            </div>
          </div>
          <div>
            <div className="animate-on-scroll">
              <span className="empreendimento-label">
                Empreendimento em destaque
              </span>
              <h2 className="empreendimento-title">
                Residencial Vista Horizonte
              </h2>
            </div>
            <p className="empreendimento-desc animate-on-scroll animate-delay-1">
              Apartamentos modernos com design inteligente, lazer completo e
              localização privilegiada. O lugar ideal para viver com qualidade e
              investir com segurança.
            </p>
            <div className="empreendimento-features animate-on-scroll animate-delay-2">
              <div className="empreendimento-feature">
                <div className="empreendimento-feature-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <span>2 ou 3 dormitórios</span>
              </div>
              <div className="empreendimento-feature">
                <div className="empreendimento-feature-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M18 8h1a4 4 0 010 8h-1" />
                    <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <span>Varanda gourmet</span>
              </div>
              <div className="empreendimento-feature">
                <div className="empreendimento-feature-icon">
                  <svg viewBox="0 0 24 24">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <path d="M16 8h4a2 2 0 012 2v6a2 2 0 01-2 2h-4" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <span>Vaga de garagem</span>
              </div>
            </div>
            <div className="animate-on-scroll animate-delay-3">
              <a
                href="https://wa.me/5517999999999?text=Olá! Gostaria de conhecer o Residencial Vista Horizonte."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                id="cta-empreendimento"
              >
                Quero conhecer
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
