import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento sustentável", detail: "Acompanhamento para emagrecer com estratégia e sem restrições desnecessárias, construindo uma rotina que se sustenta no dia a dia.", Icon: LeafIcon },
  { title: "Hipertrofia e esporte", detail: "Nutrição esportiva para quem treina e busca hipertrofia, alinhando alimentação e rotina de treino ao seu objetivo.", Icon: MotionIcon },
  { title: "Obesidade e saúde", detail: "Cuidado nutricional voltado à obesidade e à saúde, com especialização em Nutrição Esportiva e Obesidade pela USP.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Estratégia,<br /><em>sem restrições.</em></h2>
          <p className={styles.note} data-reveal>Emagrecer de forma sustentável não pede extremos. Pede estratégia: um processo possível de manter, sem restrições desnecessárias e sem recomeçar do zero a cada semana.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
