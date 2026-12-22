import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutNicole } from "@/components/about-nicole";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram } from "@/components/icons";
import { site, bookingLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Agendamento",
    title: "Marcar consulta",
    text: "Solicite um horário pelo link oficial de agendamento: informe seu nome, a data e o turno desejados, presencial em Ribeirão Preto ou on-line.",
    cta: "Solicitar agendamento",
    href: bookingLink(),
    Icon: ArrowUpRight,
  },
  {
    label: "Informações",
    title: "Dúvidas sobre o atendimento",
    text: "Valores, horários e formatos de atendimento são confirmados pela Nicole no retorno da solicitação ou pelo Instagram.",
    cta: "Ver o Instagram",
    href: site.instagram,
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutNicole />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / CONSULTA</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Consulta <em>nutricional</em></h2>
              <p data-reveal>Você pode marcar um horário ou conversar sobre a consulta antes de agendar.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image src="/images/nicole-editorial.jpg" alt="Nicole Bim de blusa bordô e jeans em frente a um espelho redondo" fill sizes="(max-width: 700px) 100vw, 52vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">Se apaixone<br /><em>pelo processo.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">NICOLE BIM · RIBEIRÃO PRETO · ON-LINE</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Solicite seu horário pelo link de agendamento e aguarde o retorno da Nicole.</p>
            <a className="button button-light" href={bookingLink()} target="_blank" rel="noopener noreferrer">
              Solicitar agendamento <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">NICOLE BIM</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-contact" href={bookingLink()} target="_blank" rel="noopener noreferrer" aria-label="Solicitar agendamento com Nicole Bim">
        <ArrowUpRight /><span>Solicitar agendamento</span>
      </a>
      <MotionDirector />
    </>
  );
}
