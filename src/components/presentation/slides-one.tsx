import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Container,
  FileCheck2,
  FlaskConical,
  Forklift,
  Globe2,
  History,
  MapPinned,
  PackageOpen,
  Route,
  ShieldCheck,
  Truck,
  UserRound,
  Warehouse,
} from "lucide-react";

import { Brand } from "./brand";
import { Kicker, Photo, SlideLayout } from "./slide-primitives";

export function CoverSlide() {
  return (
    <SlideLayout index={0} section="Capa" className="overflow-hidden">
      <Photo
        src="/images/capa-carreta-container.jpg"
        alt="Carreta transportando um container em uma rodovia ao entardecer"
        priority
        className="absolute inset-0 size-full object-cover"
      />
      <div className="cover-shade absolute inset-0" />
      <div className="slide-grid-texture absolute inset-0 opacity-30" />
      <div className="relative z-10 flex h-full flex-col px-[96px] pb-[112px] pt-[64px]">
        <div className="reveal">
          <Brand />
        </div>
        <div className="mt-auto max-w-[1180px]">
          <Kicker className="reveal">Transportes Rodoviários</Kicker>
          <h1 className="slide-title-lg reveal mt-8 font-extrabold text-slide-paper">
            MG DIAS
            <span className="mt-2 block text-slide-green">TRANSPORTES</span>
          </h1>
          <div className="reveal mt-10 flex items-center gap-6">
            <span className="h-px w-24 bg-slide-green" />
            <p className="slide-body-lg font-medium text-slide-paper">
              Movimentando o Futuro desde 1997
            </p>
          </div>
        </div>
      </div>
      <div className="slide-chrome absolute right-[72px] top-[76px] z-10 flex items-center gap-3 font-semibold uppercase tracking-[0.18em] text-slide-paper">
        <span className="size-2 rounded-full bg-slide-green" />
        Desde 1997
      </div>
    </SlideLayout>
  );
}

const specialties = [
  "Transporte Nacional",
  "Transporte Mercosul",
  "Cargas Excedentes",
  "Operações Especializadas",
];

export function AboutSlide() {
  return (
    <SlideLayout index={1} section="Quem somos" tone="light">
      <div className="grid h-full grid-cols-[1.02fr_0.98fr] gap-[72px] px-[84px] pb-[106px] pt-[72px]">
        <div className="flex flex-col justify-center">
          <Kicker className="reveal">Quem somos</Kicker>
          <h2 className="slide-title reveal mt-7 max-w-[860px] font-extrabold text-slide-ink">
            Experiência que movimenta negócios.
          </h2>
          <div className="slide-body reveal mt-8 max-w-[820px] space-y-5 text-slide-gray">
            <p>
              A MG DIAS Transportes é especializada em operações logísticas, oferecendo
              excelência nos serviços de transporte rodoviário.
            </p>
            <p>
              Desde 1997, trabalhamos com compromisso, qualidade, segurança e eficiência
              para atender às necessidades de nossos clientes.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5">
            {specialties.map((item, index) => (
              <div
                key={item}
                className="reveal flex items-center gap-4 border-t-2 border-slide-line pt-4"
                style={{ animationDelay: `${240 + index * 70}ms` }}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-slide-mint text-slide-green-deep">
                  <Check className="size-5" strokeWidth={3} />
                </span>
                <span className="slide-service font-bold text-slide-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal relative min-h-0 overflow-hidden rounded-[28px]">
          <Photo
            src="/images/capa-carreta-container.jpg"
            alt="Caminhão da operação rodoviária em uma estrada cercada por natureza"
            className="absolute inset-0 size-full object-cover object-[62%_center]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slide-navy-deep/80 via-transparent to-transparent" />
          <div className="absolute bottom-12 left-10 right-10 flex items-end justify-between text-slide-paper">
            <div>
              <div className="slide-kicker font-bold text-slide-green">Compromisso</div>
              <div className="slide-subtitle mt-3 font-bold">Excelência em movimento.</div>
            </div>
            <Truck className="size-16 text-slide-green" strokeWidth={1.4} />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function HistorySlide() {
  return (
    <SlideLayout index={2} section="Nossa história" className="overflow-hidden">
      <div className="absolute inset-y-0 right-0 w-[54%]">
        <Photo
          src="/images/historia-rodovia.jpg"
          alt="Rodovia atravessando a paisagem brasileira ao amanhecer"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-slide-navy-deep via-slide-navy-deep/20 to-slide-navy-deep/30" />
      </div>
      <div className="absolute inset-y-0 left-0 w-[65%] bg-linear-to-r from-slide-navy-deep via-slide-navy-deep to-transparent" />
      <div className="relative z-10 grid h-full grid-cols-[0.94fr_1.06fr] px-[84px] pb-[110px] pt-[76px]">
        <div className="flex flex-col justify-center">
          <Kicker className="reveal">Nossa história</Kicker>
          <h2 className="slide-title reveal mt-7 max-w-[790px] font-extrabold">
            Uma trajetória construída com confiança.
          </h2>
          <p className="slide-body reveal mt-8 max-w-[720px] text-slide-paper/75">
            São quase três décadas de experiência no mercado, construindo relacionamentos,
            aprimorando operações e movimentando cargas com responsabilidade.
          </p>
          <div className="reveal mt-12 flex max-w-[760px] items-center gap-8">
            <div>
              <div className="slide-subtitle font-extrabold text-slide-green">1997</div>
              <div className="slide-caption mt-2 text-slide-paper/65">Fundação da MG DIAS</div>
            </div>
            <div className="relative h-px flex-1 bg-slide-paper/25">
              <span className="absolute -top-2 left-0 size-4 rounded-full bg-slide-green" />
              <ArrowRight className="absolute -top-4 right-0 size-8 text-slide-green" />
            </div>
            <div>
              <div className="slide-subtitle font-extrabold text-slide-paper">2026</div>
              <div className="slide-caption mt-2 text-slide-paper/65">29 anos de confiança</div>
            </div>
          </div>
        </div>
        <div className="reveal relative flex items-end justify-end pb-16 pl-16">
          <div className="text-right">
            <div className="text-[260px] font-extrabold leading-[0.78] tracking-[-0.08em] text-slide-paper">
              29
            </div>
            <div className="slide-kicker mt-8 font-bold text-slide-green">Anos de história</div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

const stats = [
  { value: "29", label: "anos de história", icon: History, accent: false },
  { value: "25.920+", label: "operações completadas", icon: Route, accent: true },
  { value: "50+", label: "parceiros de negócios", icon: Globe2, accent: false },
  { value: "1997", label: "ano de fundação", icon: Truck, accent: false },
];

export function NumbersSlide() {
  return (
    <SlideLayout index={3} section="Nossos números" tone="light">
      <div className="flex h-full flex-col px-[84px] pb-[100px] pt-[68px]">
        <Kicker className="reveal">Nossos números</Kicker>
        <div className="reveal mt-5 flex items-end justify-between">
          <h2 className="slide-title font-extrabold text-slide-ink">Resultados que nos movem.</h2>
          <p className="slide-caption max-w-[400px] pb-3 text-right text-slide-gray">
            Experiência, relações e operações que constroem a nossa trajetória.
          </p>
        </div>
        <div className="mt-10 grid flex-1 grid-cols-2 grid-rows-2 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <article
                key={stat.label}
                className={`reveal relative flex items-center justify-between overflow-hidden rounded-[24px] border px-12 py-8 ${
                  stat.accent
                    ? "border-slide-navy bg-slide-navy text-slide-paper"
                    : "border-slide-line bg-slide-paper text-slide-ink"
                }`}
                style={{ animationDelay: `${120 + index * 90}ms` }}
              >
                <div>
                  <div className="text-[112px] font-extrabold leading-none tracking-[-0.065em]">
                    {stat.value}
                  </div>
                  <div
                    className={`slide-body mt-4 font-semibold ${stat.accent ? "text-slide-green" : "text-slide-gray"}`}
                  >
                    {stat.label}
                  </div>
                </div>
                <Icon
                  className={`size-20 ${stat.accent ? "text-slide-green" : "text-slide-green-deep"}`}
                  strokeWidth={1.2}
                />
                <span className="absolute bottom-0 left-0 h-2 w-32 bg-slide-green" />
              </article>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}

export function LeadershipSlide() {
  return (
    <SlideLayout index={4} section="Nossa direção">
      <div className="slide-grid-texture absolute inset-0 opacity-25" />
      <div className="relative grid h-full grid-cols-[1fr_690px] gap-[92px] px-[84px] pb-[108px] pt-[72px]">
        <div className="flex flex-col justify-center">
          <Kicker className="reveal">Nossa direção</Kicker>
          <h2 className="slide-title reveal mt-7 max-w-[880px] font-extrabold">
            Liderança e compromisso.
          </h2>
          <div className="reveal mt-12 flex items-center gap-6">
            <span className="h-px w-16 bg-slide-green" />
            <div>
              <div className="slide-kicker font-bold text-slide-green">CEO</div>
              <div className="slide-subtitle mt-2 font-bold">Gustavo Dias</div>
            </div>
          </div>
          <p className="slide-body-lg reveal mt-10 max-w-[850px] text-slide-paper/72">
            “Uma gestão orientada pela qualidade, excelência operacional e construção de
            relacionamentos duradouros com clientes e parceiros.”
          </p>
          <ShieldCheck className="reveal mt-12 size-16 text-slide-green" strokeWidth={1.2} />
        </div>
        <div className="reveal relative flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-[28px] border border-slide-paper/15 bg-slide-navy-soft/60 px-16 text-center">
          <div className="absolute inset-8 rounded-[20px] border border-dashed border-slide-paper/20" />
          <div className="grid size-44 place-items-center rounded-full bg-slide-paper/5 text-slide-green">
            <UserRound className="size-24" strokeWidth={1} />
          </div>
          <div className="slide-kicker mt-10 font-bold text-slide-green">Espaço reservado</div>
          <div className="slide-body-lg mt-4 font-bold">Fotografia oficial do CEO</div>
          <p className="slide-caption mt-4 max-w-[420px] text-slide-paper/55">
            Inserir retrato profissional de Gustavo Dias.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}

const services = [
  { title: "Exportação", icon: ArrowUpRight },
  { title: "Importação", icon: ArrowDownLeft },
  { title: "Armazenagem de Carga Geral", icon: Warehouse },
  { title: "Pátio para Containers", icon: Container },
  { title: "Armazenagem de Equipamentos Especiais", icon: Box },
  { title: "Empilhadeiras para Containers de grande e médio porte", icon: Forklift },
  { title: "Empilhadeiras para estufagem de cargas de até 2,5 toneladas", icon: PackageOpen },
  { title: "Cargas Químicas Perigosas — ISOTANK", icon: FlaskConical, accent: true },
  { title: "Trânsito Aduaneiro — DTA", icon: FileCheck2 },
];

export function ServicesSlide() {
  return (
    <SlideLayout index={5} section="Nossos serviços" tone="light">
      <div className="flex h-full flex-col px-[72px] pb-[96px] pt-[56px]">
        <Kicker className="reveal">Nossos serviços</Kicker>
        <div className="reveal mt-4 flex items-end justify-between">
          <h2 className="slide-subtitle font-extrabold text-slide-ink">
            Soluções completas em transporte e logística.
          </h2>
          <p className="slide-caption pb-1 text-slide-gray">Da origem ao destino.</p>
        </div>
        <div className="mt-8 grid flex-1 grid-cols-3 grid-rows-3 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`reveal relative flex min-h-0 flex-col justify-between rounded-[18px] border p-7 ${
                  service.accent
                    ? "border-slide-navy bg-slide-navy text-slide-paper"
                    : "border-slide-line bg-slide-paper text-slide-ink"
                }`}
                style={{ animationDelay: `${100 + index * 55}ms` }}
              >
                <div className="flex items-start justify-between">
                  <Icon
                    className={`size-10 ${service.accent ? "text-slide-green" : "text-slide-green-deep"}`}
                    strokeWidth={1.6}
                  />
                  <span className="slide-chrome opacity-40">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="slide-service mt-4 max-w-[500px] font-bold">
                  {service.title}
                </h3>
              </article>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}

const reachItems = [
  "Transporte rodoviário nacional",
  "Operações internacionais Mercosul",
  "Transporte de containers",
  "Movimentação de cargas especiais",
];

function MercosurMap() {
  return (
    <svg viewBox="0 0 700 800" className="h-full w-full" role="img" aria-label="Mapa ilustrativo do Brasil e dos países do Mercosul">
      <path
        d="M272 45 361 60 409 98 471 112 500 165 558 194 578 254 552 309 563 357 518 411 494 477 448 513 425 581 380 625 361 702 324 752 294 721 286 663 250 614 214 570 203 514 168 474 144 411 109 370 128 318 105 272 139 223 150 163 207 132 217 78Z"
        fill="var(--slide-navy-soft)"
        stroke="var(--slide-paper)"
        strokeOpacity="0.28"
        strokeWidth="3"
      />
      <path
        d="M279 167 363 147 438 169 499 210 522 267 494 323 507 361 461 401 445 466 398 492 356 469 328 417 274 393 237 345 209 288 234 229Z"
        fill="var(--slide-green)"
        fillOpacity="0.92"
        stroke="var(--slide-green)"
        strokeWidth="4"
      />
      <path d="M328 417 356 469 398 492 380 545 342 557 309 515Z" fill="var(--slide-paper)" fillOpacity="0.2" />
      <path d="M398 492 445 466 432 522 399 554 380 545Z" fill="var(--slide-paper)" fillOpacity="0.34" />
      <path d="M342 557 380 545 399 554 380 625 361 702 324 752 294 721 303 643Z" fill="var(--slide-paper)" fillOpacity="0.14" />
      <circle cx="390" cy="302" r="10" fill="var(--slide-navy-deep)" />
      <text x="390" y="278" textAnchor="middle" fill="var(--slide-navy-deep)" fontSize="28" fontWeight="800">BRASIL</text>
      <text x="324" y="604" textAnchor="middle" fill="var(--slide-paper)" fillOpacity="0.8" fontSize="19">ARGENTINA</text>
      <text x="412" y="520" textAnchor="middle" fill="var(--slide-paper)" fontSize="18">URUGUAI</text>
      <text x="343" y="493" textAnchor="middle" fill="var(--slide-paper)" fontSize="18">PARAGUAI</text>
      <path d="M120 110h90M510 670h86" stroke="var(--slide-green)" strokeWidth="3" />
      <text x="120" y="94" fill="var(--slide-paper)" fillOpacity="0.6" fontSize="18" letterSpacing="3">MERCOSUL</text>
      <text x="596" y="698" textAnchor="end" fill="var(--slide-paper)" fillOpacity="0.6" fontSize="18" letterSpacing="2">ILUSTRATIVO</text>
    </svg>
  );
}

export function ReachSlide() {
  return (
    <SlideLayout index={6} section="Transporte Nacional e Mercosul">
      <div className="slide-grid-texture absolute inset-0 opacity-20" />
      <div className="relative grid h-full grid-cols-[0.92fr_1.08fr] gap-12 px-[84px] pb-[100px] pt-[72px]">
        <div className="flex flex-col justify-center">
          <Kicker className="reveal">Nacional + Mercosul</Kicker>
          <h2 className="slide-title reveal mt-7 max-w-[840px] font-extrabold">
            Conectando destinos e oportunidades.
          </h2>
          <div className="mt-12 space-y-5">
            {reachItems.map((item, index) => (
              <div
                key={item}
                className="reveal flex items-center gap-5 border-b border-slide-paper/12 pb-5"
                style={{ animationDelay: `${180 + index * 70}ms` }}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-slide-green/10 text-slide-green">
                  {index === 0 ? <Truck className="size-6" /> : index === 1 ? <Globe2 className="size-6" /> : index === 2 ? <Container className="size-6" /> : <Box className="size-6" />}
                </span>
                <span className="slide-body font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal relative min-h-0 py-2">
          <MercosurMap />
          <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-3 text-center">
            <MapPinned className="size-6 text-slide-green" />
            <span className="slide-chrome uppercase tracking-[0.12em] text-slide-paper/50">
              Mapa ilustrativo • sem rotas ou filiais
            </span>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
