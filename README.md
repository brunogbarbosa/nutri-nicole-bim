# Nicole Bim | Nutricionista em Ribeirão Preto e on-line

Site editorial de Nicole Bim (@nicolebim.nutri), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a nutrição clínica e esportiva — emagrecimento sustentável e hipertrofia, com especialização em Nutrição Esportiva e Obesidade (USP) —, o processo de solicitação de agendamento, respostas a dúvidas e o contato. Atendimento em Ribeirão Preto e on-line, conforme o perfil público dela.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- PENDÊNCIA — WhatsApp não confirmado: o link público da bio do Instagram (nutr.in/nutrinicolebim) é uma página de solicitação de agendamento (nome + data/turno, com retorno posterior da profissional) e não expõe número de WhatsApp. Todos os CTAs apontam para esse link real; há um TODO em `lib/site.ts` para trocar pelo wa.me quando o número for confirmado com ela.
- Ribeirão Preto e on-line, especialização em Nutrição Esportiva e Obesidade (USP), emagrecimento sustentável e hipertrofia conforme bio e nome do perfil; clínica e esportiva conforme o título da página de agendamento dela.
- CRN, endereço do consultório e valores não confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das fotos públicas dela (verde-musgo profundo #26332a, vinho #7a2e3a, rosé #e3c3ae e creme) — interpretação visual.
- Monograma "NB" vetorial criado para este site (arco + NB + ponto vinho); não é logo oficial — substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: WhatsApp, CRN, endereço, valores e textos antes da divulgação oficial.
