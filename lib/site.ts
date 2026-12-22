export const site = {
  name: "Nicole Bim",
  profession: "Nutricionista",
  title: "Nicole Bim | Nutricionista em Ribeirão Preto e on-line",
  // TODO: WhatsApp não confirmado. O link público da bio do Instagram
  // (nutr.in/nutrinicolebim) é uma página de solicitação de agendamento
  // (nome + data/turno) e não expõe número de WhatsApp. Até confirmar o
  // número com a profissional, todos os CTAs apontam para esse link real.
  phone: "",
  displayPhone: "",
  contactUrl: "https://nutr.in/nutrinicolebim",
  instagram: "https://www.instagram.com/nicolebim.nutri/",
  instagramHandle: "@nicolebim.nutri",
  description:
    "Nicole Bim, nutricionista clínica e esportiva em Ribeirão Preto e on-line, com especialização em Nutrição Esportiva e Obesidade (USP). Emagrecimento sustentável e hipertrofia, com estratégia e sem restrições desnecessárias.",
};

export function bookingLink() {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}`;
}
