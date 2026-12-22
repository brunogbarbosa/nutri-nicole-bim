"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para agendar?",
    answer:
      "Use o link de agendamento desta página: informe seu nome, escolha a data e o turno desejados e aguarde o retorno da Nicole para a confirmação. O atendimento é em Ribeirão Preto e on-line.",
  },
  {
    question: "Quais são os focos da Nicole?",
    answer:
      "Nutrição clínica e esportiva, com especialização em Nutrição Esportiva e Obesidade (USP): emagrecimento sustentável e hipertrofia, com estratégia e sem restrições desnecessárias.",
  },
  {
    question: "Onde consulto valores e formatos de atendimento?",
    answer:
      "Os valores e os formatos de atendimento são informados pela Nicole no retorno da solicitação de agendamento ou pelo Instagram.",
  },
  {
    question: "Onde encontro a Nicole no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
