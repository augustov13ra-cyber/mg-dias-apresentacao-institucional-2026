import {
  Award,
  Check,
  Container,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Radio,
  Radar,
  Satellite,
  ShieldCheck,
  Truck,
  Globe2,
  Share2,
} from "lucide-react";

import { Brand } from "./brand";
import { Kicker, Photo, SlideLayout } from "./slide-primitives";

const fleet = [
  { title: "LS convencional", image: "/images/frota-ls.jpg" },
  { title: "L convencional", image: "/images/frota-l.jpg" },
  { title: "40” espaçado • Vanderléa", image: "/images/frota-vanderlea.jpg" },
  { title: "20” convencional", image: "/images/frota-20.jpg" },
  { title: "Toco Sider", image: "/images/frota-toco-sider.jpg" },
  { title: "Truck", image: "/images/frota-truck.jpg" },
  { title: "3/4", image: "/images/frota-tres-quartos.jpg" },
];

export function FleetSlide() {
  return (
    <SlideLayout index={7} section="Nossa frota" tone="light">
      <div className="flex h-full flex-col px-[72px] pb-[96px] pt-[58px]">
        <Kicker className="reveal">Nossa frota</Kicker>
        <div className="reveal mt-4 flex items-end justify-between">
          <h2 className="slide-subtitle max-w-[1260px] font-extrabold text-slide-ink">
            Estrutura preparada para diferentes desafios.
          </h2>
          <span className="slide-badge rounded-full bg-slide-mint px-6 py-3 font-bold uppercase tracking-[0.1em] text-slide-green-deep">
            Frota terceirizada
          </span>
        </div>
        <div className="mt-8 grid flex-1 grid-cols-4 grid-rows-2 gap-5">
          {fleet.map((vehicle, index) => (
            <article
              key={vehicle.title}
              className="reveal group relative min-h-0 overflow-hidden rounded-[18px] bg-slide-navy"
              style={{ animationDelay: `${100 + index * 55}ms` }}
            >
              <Photo
                src={vehicle.image}
                alt={`Veículo ${vehicle.title} da frota terceirizada`}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slide-navy-deep via-slide-navy-deep/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-slide-paper">
                <h3 className="slide-caption font-bold">{vehicle.title}</h3>
                <span className="slide-chrome text-slide-green">{String(index + 1).padStart(2, "0")}</span>
              </div>
            </article>
          ))}
          <article className="reveal flex flex-col justify-between rounded-[18px] bg-slide-green p-7 text-slide-navy-deep" style={{ animationDelay: "485ms" }}>
            <Truck className="size-14" strokeWidth={1.4} />
            <div>
              <div className="slide-caption font-extrabold">Versatilidade operacional</div>
              <p className="slide-chrome mt-3 leading-relaxed opacity-75">
                Diferentes configurações para atender a cada desafio logístico.
              </p>
            </div>
          </article>
        </div>
      </div>
    </SlideLayout>
  );
}

const trackingSteps = [
  { icon: Satellite, title: "Rastreamento", text: "Tecnologia para localizar e acompanhar os veículos." },
  { icon: Radio, title: "Controle", text: "Empresas especializadas apoiando cada operação." },
  { icon: ShieldCheck, title: "Segurança", text: "Mais visibilidade e acompanhamento em cada etapa." },
];

export function TrackingSlide() {
  return (
    <SlideLayout index={8} section="Segurança e rastreamento">
      <div className="slide-grid-texture absolute inset-0 opacity-25" />
      <div className="relative grid h-full grid-cols-[0.88fr_1.12fr] gap-[90px] px-[84px] pb-[108px] pt-[72px]">
        <div className="reveal relative flex items-center justify-center">
          <div className="absolute size-[650px] rounded-full border border-slide-green/15" />
          <div className="absolute size-[490px] rounded-full border border-slide-green/25" />
          <div className="absolute size-[340px] rounded-full border border-slide-green/40" />
          <Radar className="absolute right-[60px] top-[90px] size-16 text-slide-green/50" strokeWidth={1} />
          <div className="relative text-center">
            <div className="text-[190px] font-extrabold leading-none tracking-[-0.08em] text-slide-green">100%</div>
            <div className="slide-kicker mt-6 font-bold uppercase text-slide-paper">da frota rastreada</div>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <Kicker className="reveal">Segurança e rastreamento</Kicker>
          <h2 className="slide-title reveal mt-7 max-w-[900px] font-extrabold">
            Sua carga acompanhada em cada etapa.
          </h2>
          <p className="slide-body reveal mt-8 max-w-[830px] text-slide-paper/70">
            Contamos com uma frota 100% rastreada, trabalhando com empresas especializadas
            em rastreamento para proporcionar mais segurança, controle e acompanhamento das
            operações.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="reveal rounded-[18px] border border-slide-paper/12 bg-slide-paper/5 p-6" style={{ animationDelay: `${220 + index * 80}ms` }}>
                  <Icon className="size-9 text-slide-green" strokeWidth={1.5} />
                  <h3 className="slide-caption mt-5 font-bold">{step.title}</h3>
                  <p className="slide-chrome mt-3 leading-relaxed text-slide-paper/55">{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

const operations = [
  { title: "Carga excedente", image: "/images/operacao-carga-excedente.jpg" },
  { title: "Estufagem de containers", image: "/images/operacao-estufagem.jpg" },
  { title: "Carga perigosa • ISOTANK", image: "/images/operacao-isotank.jpg" },
  { title: "Caminhão baú 3/4", image: "/images/frota-tres-quartos.jpg" },
  { title: "Carreta Sider", image: "/images/operacao-carreta-sider.jpg" },
  { title: "Carreta aberta", image: "/images/operacao-carreta-aberta.jpg" },
  { title: "Veículos LS e L", image: "/images/frota-l.jpg" },
];

export function OperationsSlide() {
  return (
    <SlideLayout index={9} section="Nossas operações">
      <div className="flex h-full flex-col px-[72px] pb-[92px] pt-[56px]">
        <Kicker className="reveal">Nossas operações</Kicker>
        <div className="reveal mt-4 flex items-end justify-between">
          <h2 className="slide-subtitle font-extrabold">Experiência que vai além do transporte.</h2>
          <Container className="size-14 text-slide-green" strokeWidth={1.2} />
        </div>
        <div className="mt-8 grid flex-1 grid-cols-5 grid-rows-2 gap-4">
          {operations.map((operation, index) => (
            <article
              key={operation.title}
              className={`reveal group relative min-h-0 overflow-hidden rounded-[16px] ${index === 0 ? "col-span-2 row-span-2" : ""}`}
              style={{ animationDelay: `${100 + index * 60}ms` }}
            >
              <Photo
                src={operation.image}
                alt={`Operação de ${operation.title.toLowerCase()}`}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slide-navy-deep/95 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
                <span className="h-6 w-1 shrink-0 bg-slide-green" />
                <h3 className="slide-chrome font-semibold text-slide-paper">{operation.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

const logoSpaces = [
  { title: "Certificações", subtitle: "Inserir logotipos oficiais", icon: Award },
  { title: "Gerenciadoras de risco", subtitle: "Inserir logotipos oficiais", icon: ShieldCheck },
  { title: "Seguradoras parceiras", subtitle: "Inserir logotipos oficiais", icon: Plus },
];

export function CertificationsSlide() {
  return (
    <SlideLayout index={10} section="Segurança e certificações" tone="light">
      <div className="grid h-full grid-cols-[0.82fr_1.18fr] gap-[84px] px-[84px] pb-[108px] pt-[76px]">
        <div className="flex flex-col justify-center">
          <Kicker className="reveal">Segurança e qualidade</Kicker>
          <h2 className="slide-title reveal mt-7 font-extrabold text-slide-ink">
            Compromisso com a segurança e a qualidade.
          </h2>
          <p className="slide-body reveal mt-8 max-w-[740px] text-slide-gray">
            Trabalhamos com gerenciadoras de risco e seguradoras parceiras, buscando
            proporcionar maior segurança e confiabilidade em nossas operações.
          </p>
          <div className="reveal mt-12 flex items-center gap-4 text-slide-green-deep">
            <ShieldCheck className="size-12" strokeWidth={1.4} />
            <span className="slide-caption font-semibold">Confiabilidade em cada operação.</span>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-5">
          {logoSpaces.map((space, index) => {
            const Icon = space.icon;
            return (
              <article
                key={space.title}
                className="reveal flex min-h-[205px] items-center justify-between rounded-[22px] border-2 border-dashed border-slide-line bg-slide-paper px-10"
                style={{ animationDelay: `${140 + index * 90}ms` }}
              >
                <div className="flex items-center gap-7">
                  <span className="grid size-16 place-items-center rounded-full bg-slide-mint text-slide-green-deep">
                    <Icon className="size-8" strokeWidth={1.4} />
                  </span>
                  <div>
                    <h3 className="slide-body font-bold text-slide-ink">{space.title}</h3>
                    <p className="slide-caption mt-2 text-slide-gray">{space.subtitle}</p>
                  </div>
                </div>
                <span className="slide-chrome rounded-full border border-slide-line px-5 py-2 uppercase tracking-[0.12em] text-slide-gray">
                  Espaço reservado
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}

const differentials = [
  "Experiência desde 1997",
  "Frota 100% rastreada",
  "Atendimento especializado",
  "Soluções logísticas diversificadas",
];

export function WhySlide() {
  return (
    <SlideLayout index={11} section="Por que escolher a MG DIAS">
      <div className="slide-grid-texture absolute inset-0 opacity-25" />
      <div className="relative flex h-full flex-col px-[84px] pb-[102px] pt-[68px]">
        <Kicker className="reveal">Por que escolher a MG DIAS?</Kicker>
        <h2 className="slide-title reveal mt-6 font-extrabold">Compromisso que faz a diferença.</h2>
        <div className="mt-10 grid grid-cols-2 gap-5">
          {differentials.map((item, index) => (
            <article key={item} className="reveal flex items-center gap-8 rounded-[18px] border border-slide-paper/12 bg-slide-paper/5 px-9 py-7" style={{ animationDelay: `${120 + index * 80}ms` }}>
              <span className="slide-subtitle font-extrabold text-slide-green">{String(index + 1).padStart(2, "0")}</span>
              <span className="slide-body font-bold">{item}</span>
              <Check className="ml-auto size-8 shrink-0 text-slide-green" strokeWidth={2} />
            </article>
          ))}
        </div>
        <blockquote className="reveal mt-auto max-w-[1500px] border-l-4 border-slide-green pl-8 pt-6">
          <p className="slide-body-lg font-semibold text-slide-paper">
            “Mais do que transportar cargas, construímos relações de confiança.”
          </p>
        </blockquote>
      </div>
    </SlideLayout>
  );
}

const contacts = [
  { label: "Telefone", value: "[TELEFONE]", icon: Phone },
  { label: "WhatsApp", value: "[WHATSAPP]", icon: MessageCircle },
  { label: "E-mail", value: "[E-MAIL]", icon: Mail },
  { label: "Site", value: "[SITE]", icon: Globe2 },
  { label: "Redes sociais", value: "[REDES SOCIAIS]", icon: Share2 },
];

export function ClosingSlide() {
  return (
    <SlideLayout index={12} section="Encerramento" className="overflow-hidden">
      <Photo
        src="/images/capa-carreta-container.jpg"
        alt="Carreta com container seguindo pela rodovia"
        className="absolute inset-0 size-full object-cover object-[65%_center]"
      />
      <div className="closing-shade absolute inset-0" />
      <div className="slide-grid-texture absolute inset-0 opacity-20" />
      <div className="relative z-10 flex h-full flex-col px-[84px] pb-[104px] pt-[60px]">
        <div className="reveal flex items-center justify-between">
          <Brand />
          <MapPin className="size-10 text-slide-green" strokeWidth={1.4} />
        </div>
        <div className="my-auto max-w-[1250px]">
          <Kicker className="reveal">Vamos movimentar o seu próximo projeto</Kicker>
          <h2 className="slide-title-lg reveal mt-7 font-extrabold">MG DIAS TRANSPORTES</h2>
          <p className="slide-subtitle reveal mt-5 font-bold text-slide-green">
            Movimentando o Futuro desde 1997.
          </p>
          <p className="slide-body reveal mt-7 max-w-[900px] text-slide-paper/75">
            Estamos preparados para movimentar seus projetos com segurança, qualidade e
            compromisso.
          </p>
          <div className="reveal mt-9 inline-flex items-center gap-5 rounded-full bg-slide-green px-10 py-5 text-slide-navy-deep">
            <span className="slide-caption font-extrabold tracking-[0.05em]">VAMOS CONVERSAR?</span>
            <MessageCircle className="size-8" />
          </div>
        </div>
        <div className="reveal grid grid-cols-5 gap-4 border-t border-slide-paper/20 pt-6">
          {contacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <div key={contact.label} className="flex min-w-0 items-center gap-4">
                <Icon className="size-7 shrink-0 text-slide-green" strokeWidth={1.6} />
                <div className="min-w-0">
                  <div className="slide-chrome text-slide-paper/50">{contact.label}</div>
                  <div className="slide-chrome mt-1 truncate font-bold text-slide-paper">{contact.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}
