import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { site, bookingLink } from "@/lib/site";
import styles from "./hero.module.css";

// One photograph across every viewport.
const heroPortrait = {
  src: "/images/nicole-hero.jpg",
  alt: "Retrato de Nicole Bim de blusa verde-oliva, sentada e sorrindo em ambiente acolhedor",
};

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" tabIndex={-1} aria-labelledby="hero-heading">
      <div className={styles.photograph}>
        <Image {...heroPortrait} fill sizes="(max-width: 700px) 100vw, 78vw" loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <svg className={styles.orbit} viewBox="0 0 600 900" fill="none" aria-hidden="true">
        <path d="M26 895V290C26 130 137 24 295 24s279 106 279 266v605" stroke="currentColor" strokeWidth=".7" pathLength="1" data-draw data-delay="600" />
      </svg>
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-reveal="up" data-delay="80"><span /> NICOLE BIM · NUTRICIONISTA CLÍNICA E ESPORTIVA</p>
        <h1 className={styles.heading} id="hero-heading">
          <span data-reveal="line" data-delay="160">Emagrecer</span>{" "}
          <span data-reveal="line" data-delay="280">com estratégia,</span>{" "}
          <em data-reveal="line" data-delay="400">sem restrições.</em>
        </h1>
        <p className={styles.description} data-reveal="up" data-delay="520">Nutrição clínica e esportiva para emagrecimento sustentável e hipertrofia — com estratégia e sem restrições desnecessárias.</p>
        <a className={styles.cta} href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="620">
          <span>Solicitar agendamento</span><span className={styles.ctaIcon}><ArrowUpRight /></span>
        </a>
        <p className={styles.availability} data-reveal="up" data-delay="700"><span /> Ribeirão Preto · On-line</p>
      </div>
      <div className={styles.bottom}>
        <a className={styles.discover} href="#filosofia"><span className={styles.scrollLine} /><span>CONHEÇA A ABORDAGEM</span></a>
        <p>{site.name} <span>{site.profession}</span></p>
        <span className={styles.edition}>EMAGRECIMENTO SUSTENTÁVEL & HIPERTROFIA</span>
      </div>
    </section>
  );
}
