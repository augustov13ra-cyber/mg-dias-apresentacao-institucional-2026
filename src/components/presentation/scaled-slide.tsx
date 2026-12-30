import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const SLIDE_WIDTH = 1920;
const SLIDE_HEIGHT = 1080;

type ScaledSlideProps = {
  children: ReactNode;
  label: string;
};

export function ScaledSlide({ children, label }: ScaledSlideProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateScale = () => {
      const nextScale = Math.min(
        container.clientWidth / SLIDE_WIDTH,
        container.clientHeight / SLIDE_HEIGHT,
      );
      setScale(Math.max(0.01, nextScale));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative size-full overflow-hidden" aria-label={label}>
      <div
        className="slide-wrapper"
        style={{ "--scale": scale } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
