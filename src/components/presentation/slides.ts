import type { ComponentType } from "react";

import {
  AboutSlide,
  CoverSlide,
  HistorySlide,
  LeadershipSlide,
  NumbersSlide,
  ReachSlide,
  ServicesSlide,
} from "./slides-one";
import {
  CertificationsSlide,
  ClosingSlide,
  FleetSlide,
  OperationsSlide,
  TrackingSlide,
  WhySlide,
} from "./slides-two";

export type SlideDefinition = {
  id: string;
  title: string;
  Component: ComponentType;
};

export const slides: SlideDefinition[] = [
  { id: "capa", title: "MG DIAS Transportes", Component: CoverSlide },
  { id: "quem-somos", title: "Quem somos", Component: AboutSlide },
  { id: "nossa-historia", title: "Nossa história", Component: HistorySlide },
  { id: "nossos-numeros", title: "Nossos números", Component: NumbersSlide },
  { id: "nossa-direcao", title: "Nossa direção", Component: LeadershipSlide },
  { id: "nossos-servicos", title: "Nossos serviços", Component: ServicesSlide },
  { id: "nacional-mercosul", title: "Nacional e Mercosul", Component: ReachSlide },
  { id: "nossa-frota", title: "Nossa frota", Component: FleetSlide },
  { id: "rastreamento", title: "Segurança e rastreamento", Component: TrackingSlide },
  { id: "nossas-operacoes", title: "Nossas operações", Component: OperationsSlide },
  { id: "certificacoes", title: "Segurança e certificações", Component: CertificationsSlide },
  { id: "diferenciais", title: "Por que escolher a MG DIAS", Component: WhySlide },
  { id: "encerramento", title: "Vamos conversar", Component: ClosingSlide },
];
