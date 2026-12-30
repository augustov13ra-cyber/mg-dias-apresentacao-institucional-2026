import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid2X2,
  Minimize,
  Printer,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent as ReactTouchEvent,
} from "react";

import {
  clampSlideIndex,
  moveSlideIndex,
  slideIndexFromParam,
} from "@/lib/presentation-navigation";

import { Brand } from "./brand";
import { ScaledSlide } from "./scaled-slide";
import { slides } from "./slides";

export function PresentationApp({ slideParam }: { slideParam: number }) {
  const navigate = useNavigate({ from: "/" });
  const currentIndex = slideIndexFromParam(slideParam, slides.length);
  const currentSlide = slides[currentIndex] ?? slides[0]!;
  const [gridOpen, setGridOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number) => {
      const nextIndex = clampSlideIndex(index, slides.length);
      void navigate({
        to: ".",
        search: (previous) => ({ ...previous, slide: nextIndex + 1 }),
        replace: true,
      });
    },
    [navigate],
  );

  const goNext = useCallback(() => {
    goTo(moveSlideIndex(currentIndex, 1, slides.length));
  }, [currentIndex, goTo]);

  const goPrevious = useCallback(() => {
    goTo(moveSlideIndex(currentIndex, -1, slides.length));
  }, [currentIndex, goTo]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Fullscreen can be refused by an embedding browser; the deck remains usable.
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    document.title = `${currentIndex + 1}/${slides.length} — ${currentSlide.title} | MG DIAS`;
  }, [currentIndex, currentSlide.title]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && gridOpen) {
        setGridOpen(false);
        return;
      }
      if (event.key.toLowerCase() === "g") {
        event.preventDefault();
        setGridOpen((open) => !open);
        return;
      }
      if (event.key === "F5" || event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
        return;
      }
      if (gridOpen) return;
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goPrevious();
      }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(slides.length - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrevious, goTo, gridOpen, toggleFullscreen]);

  useEffect(() => {
    if (!isFullscreen) {
      setCursorVisible(true);
      return;
    }
    let timeout = 0;
    const revealCursor = () => {
      setCursorVisible(true);
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => setCursorVisible(false), 2400);
    };
    revealCursor();
    window.addEventListener("mousemove", revealCursor);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("mousemove", revealCursor);
    };
  }, [isFullscreen]);

  const onTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: ReactTouchEvent<HTMLElement>) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || end === undefined || Math.abs(end - start) < 60) return;
    if (end < start) goNext();
    else goPrevious();
  };

  const CurrentComponent = currentSlide.Component;

  return (
    <div
      className={`flex h-dvh min-h-[540px] flex-col overflow-hidden bg-background text-foreground ${isFullscreen && !cursorVisible ? "cursor-none" : ""}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {!isFullscreen && (
        <header className="z-30 flex h-20 shrink-0 items-center justify-between border-b border-border px-4 sm:px-7">
          <Brand compact />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGridOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Abrir visão geral"
            >
              <Grid2X2 className="size-4" />
              <span className="hidden sm:inline">Visão geral</span>
            </button>
            <Link
              to="/print"
              target="_blank"
              className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Exportar PDF"
              title="Exportar PDF"
            >
              <Printer className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Apresentar em tela cheia"
              title="Tela cheia (F5)"
            >
              <Expand className="size-4" />
            </button>
          </div>
        </header>
      )}

      <main className="relative min-h-0 flex-1 px-2 py-2 sm:px-6 sm:py-5">
        <div key={currentSlide.id} className="slide-enter size-full overflow-hidden rounded-[10px] shadow-2xl">
          <ScaledSlide label={`${currentIndex + 1} de ${slides.length}: ${currentSlide.title}`}>
            <CurrentComponent />
          </ScaledSlide>
        </div>
        <p className="sr-only" aria-live="polite">
          Slide {currentIndex + 1} de {slides.length}: {currentSlide.title}
        </p>
      </main>

      <footer className={`z-30 flex shrink-0 items-center gap-4 px-4 sm:px-7 ${isFullscreen ? "h-16 bg-background/80" : "h-20 border-t border-border"}`}>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevious}
            disabled={currentIndex === 0}
            className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentIndex === slides.length - 1}
            className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Próximo slide"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5" aria-label="Progresso da apresentação">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              className="group flex h-8 min-w-1 flex-1 items-center"
              aria-label={`Ir para slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentIndex ? "step" : undefined}
            >
              <span className={`h-1 w-full rounded-full transition-all group-hover:h-2 ${index <= currentIndex ? "bg-primary" : "bg-muted"}`} />
            </button>
          ))}
        </div>
        <div className="w-20 text-right text-sm font-semibold tabular-nums text-muted-foreground">
          {String(currentIndex + 1).padStart(2, "0")} / {slides.length}
        </div>
        {isFullscreen && (
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="grid size-11 place-items-center rounded-full border border-border"
            aria-label="Sair da tela cheia"
          >
            <Minimize className="size-4" />
          </button>
        )}
      </footer>

      {gridOpen && (
        <section className="fixed inset-0 z-50 overflow-y-auto bg-background text-foreground" aria-label="Visão geral dos slides">
          <div className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-border bg-background/95 px-5 backdrop-blur-md sm:px-8">
            <div>
              <h2 className="text-lg font-bold">Visão geral</h2>
              <p className="text-xs text-muted-foreground">13 slides • selecione um para apresentar</p>
            </div>
            <button
              type="button"
              onClick={() => setGridOpen(false)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold hover:bg-accent"
              aria-label="Fechar visão geral"
            >
              <X className="size-4" />
              Fechar
            </button>
          </div>
          <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-8 xl:grid-cols-3">
            {slides.map((slide, index) => {
              const SlideComponent = slide.Component;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    goTo(index);
                    setGridOpen(false);
                  }}
                  className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  aria-label={`Abrir slide ${index + 1}: ${slide.title}`}
                >
                  <div className={`aspect-video w-full overflow-hidden rounded-lg border-2 transition-colors ${index === currentIndex ? "border-primary" : "border-border group-hover:border-primary/50"}`}>
                    <div className="pointer-events-none size-full">
                      <ScaledSlide label={slide.title}>
                        <SlideComponent />
                      </ScaledSlide>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-sm font-semibold">{slide.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
