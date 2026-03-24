"use client";

import { useEffect, useRef } from "react";

export default function SobreSection() {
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
    <section id="sobre" className="section sobre" ref={sectionRef}>
      <div className="container">
        <div className="sobre-grid">
          <div>
            <div className="animate-on-scroll">
              <span className="sobre-label">Sobre nós</span>
              <h2 className="sobre-title">Quem somos</h2>
              <div className="sobre-divider" />
            </div>
            <p className="sobre-text animate-on-scroll animate-delay-1">
              A Horizonte Alto Rio Incorporadora atua em São José do Rio Preto
              desenvolvendo empreendimentos modernos, com alto padrão de
              qualidade, foco em valorização e excelente localização. Nosso
              compromisso é transformar projetos em lares que geram valor para
              toda a vida.
            </p>
            <div className="sobre-stats animate-on-scroll animate-delay-2">
              <div className="sobre-stat">
                <span className="sobre-stat-number">10+</span>
                <span className="sobre-stat-label">Anos de experiência</span>
              </div>
              <div className="sobre-stat">
                <span className="sobre-stat-number">500+</span>
                <span className="sobre-stat-label">Unidades entregues</span>
              </div>
              <div className="sobre-stat">
                <span className="sobre-stat-number">98%</span>
                <span className="sobre-stat-label">Clientes satisfeitos</span>
              </div>
            </div>
          </div>
          <div className="animate-on-scroll animate-delay-2">
            <div className="sobre-image-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/Create_a_cinematic_timelapse_construction_animatio_929780bba2_079.jpg"
                alt="Empreendimento Horizonte Alto Rio"
                loading="lazy"
              />
              <div className="sobre-image-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
