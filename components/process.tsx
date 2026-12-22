import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Acesse o link de agendamento", description: "Abra a página de solicitação de agendamento da Nicole pelo botão desta página." },
  { number: "02", title: "Informe nome, data e turno", description: "Preencha seu nome e escolha a data e o turno desejados para a consulta." },
  { number: "03", title: "Aguarde o retorno", description: "A solicitação não confirma a consulta na hora: aguarde o retorno da Nicole para a confirmação." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como agendar<br /><em>sua consulta</em></h2>
        <p data-reveal>Solicite seu horário pelo link oficial de agendamento.</p>
      </div>
      <ol className={styles.steps} aria-label="Primeiros passos para agendar sua consulta">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Solicitar agendamento <ArrowUpRight /></a>
    </section>
  );
}
