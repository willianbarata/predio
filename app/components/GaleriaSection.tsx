"use client";

import { useEffect, useRef } from "react";

const galleryFrames = [
  { index: 0, label: "Terreno", stage: "Início" },
  { index: 10, label: "Fundação", stage: "Fase 1" },
  { index: 20, label: "Estrutura", stage: "Fase 2" },
  { index: 35, label: "Alvenaria", stage: "Fase 3" },
  { index: 50, label: "Acabamento", stage: "Fase 4" },
  { index: 60, label: "Fachada", stage: "Fase 5" },
  { index: 70, label: "Paisagismo", stage: "Fase 6" },
  { index: 79, label: "Entrega", stage: "Concluído" },
];

function getImagePath(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `/img/Create_a_cinematic_timelapse_construction_animatio_929780bba2_${padded}.jpg`;
}

export default function GaleriaSection() {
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
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );

    const els = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="galeria" className="section galeria" ref={sectionRef}>
      <div className="container">
        <div className="text-center animate-on-scroll">
          <span className="section-label">Acompanhe a evolução</span>
          <h2 className="section-title">Galeria da obra</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Veja a transformação do terreno até o edifício completo em cada etapa
            da construção.
          </p>
        </div>
        <div className="galeria-grid">
          {galleryFrames.map((frame, i) => (
            <div
              key={frame.index}
              className={`galeria-item animate-on-scroll animate-delay-${Math.min(
                i + 1,
                5
              )}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getImagePath(frame.index)}
                alt={`${frame.label} - ${frame.stage}`}
                loading="lazy"
              />
              <div className="galeria-item-overlay">
                <div>
                  <div className="galeria-item-label">{frame.label}</div>
                  <div className="galeria-item-stage">{frame.stage}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
