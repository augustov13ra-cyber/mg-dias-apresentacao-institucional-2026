import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PresentationApp } from "@/components/presentation/presentation-app";

const presentationSearchSchema = z.object({
  slide: z.number().int().default(1).catch(1),
});

export const Route = createFileRoute("/")({
  validateSearch: presentationSearchSchema,
  head: () => ({
    meta: [
      { title: "MG DIAS Transportes — Apresentação Institucional" },
      {
        name: "description",
        content:
          "Conheça a MG DIAS Transportes: experiência desde 1997 em transporte rodoviário, operações logísticas e soluções especializadas.",
      },
      { property: "og:title", content: "MG DIAS Transportes — Movimentando o Futuro desde 1997" },
      {
        property: "og:description",
        content:
          "Apresentação institucional da MG DIAS Transportes Rodoviários: história, serviços, frota, operações e segurança.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  return <PresentationApp slideParam={slide} />;
}
