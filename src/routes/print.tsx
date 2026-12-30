import { createFileRoute } from "@tanstack/react-router";
import { Printer } from "lucide-react";
import { useEffect } from "react";

import { slides } from "@/components/presentation/slides";

export const Route = createFileRoute("/print")({
  head: () => ({
    meta: [
      { title: "MG DIAS Transportes — Impressão da apresentação" },
      {
        name: "description",
        content: "Versão para impressão da apresentação institucional MG DIAS Transportes.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "MG DIAS Transportes — Impressão" },
      {
        property: "og:description",
        content: "Apresentação institucional MG DIAS Transportes em formato widescreen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrintPresentation,
});

function PrintPresentation() {
  useEffect(() => {
    let cancelled = false;
    const images = Array.from(document.images);
    images.forEach((image) => {
      image.loading = "eager";
    });
    const imagePromises = images.map(
      (image) =>
        new Promise<void>((resolve) => {
          if (image.complete) {
            resolve();
            return;
          }
          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        }),
    );

    void Promise.all(imagePromises)
      .then(() => document.fonts.ready)
      .then(() => {
        if (!cancelled) window.print();
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="print-deck bg-background">
      <div className="no-print sticky top-0 z-50 flex items-center justify-between gap-6 border-b border-border bg-background px-8 py-5 text-foreground">
        <p className="max-w-3xl text-sm">
          Na janela de impressão, escolha <strong>“Salvar como PDF”</strong>, layout paisagem e
          margens “Nenhuma”. Cada slide será salvo em uma página.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
        >
          <Printer className="size-4" />
          Imprimir / salvar PDF
        </button>
      </div>
      {slides.map((slide) => {
        const SlideComponent = slide.Component;
        return (
          <div className="print-slide" key={slide.id}>
            <SlideComponent />
          </div>
        );
      })}
    </main>
  );
}
