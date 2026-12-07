"use client";

import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "../icons";
import * as React from "react";
import { Button } from "../atoms/button";
import { cn } from "../lib/utils";

export type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
export type CarouselOptions = NonNullable<UseCarouselParameters[0]>;
export type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number, jump?: boolean) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  scrollSnaps: number[];
  scrollProgress: number;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

export function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) throw new Error("useCarousel must be used within a <Carousel />");
  return context;
}

export const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }, ref) => {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([]);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  const onSelect = React.useCallback((embla: CarouselApi) => {
    if (!embla) return;
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
    setSelectedIndex(embla.selectedScrollSnap());
  }, []);

  const onInit = React.useCallback((embla: CarouselApi) => {
    if (!embla) return;
    setScrollSnaps(embla.scrollSnapList());
  }, []);

  const onScroll = React.useCallback((embla: CarouselApi) => {
    if (!embla) return;
    setScrollProgress(embla.scrollProgress());
  }, []);

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api]);
  const scrollTo = React.useCallback(
    (index: number, jump?: boolean) => api?.scrollTo(index, jump),
    [api],
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    onInit(api);
    onSelect(api);
    onScroll(api);
    api.on("reInit", onInit);
    api.on("reInit", onSelect);
    api.on("reInit", onScroll);
    api.on("select", onSelect);
    api.on("scroll", onScroll);
    return () => {
      api.off("select", onSelect);
      api.off("scroll", onScroll);
    };
  }, [api, onInit, onSelect, onScroll]);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        opts,
        orientation,
        scrollPrev,
        scrollNext,
        scrollTo,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
        scrollProgress,
        plugins,
        setApi,
      }}
    >
      <div
        ref={ref}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-orientation={orientation}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
});
Carousel.displayName = "Carousel";

export const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { carouselRef, orientation } = useCarousel();
  return (
    <div ref={carouselRef} className="overflow-hidden" data-slot="carousel-viewport">
      <div
        ref={ref}
        data-slot="carousel-container"
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className,
        )}
        {...props}
      />
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useCarousel();
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className,
      )}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

export const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      data-slot="carousel-previous"
      className={cn(
        "absolute z-[1] h-8 w-8 rounded-full",
        orientation === "horizontal"
          ? "left-2 top-1/2 -translate-y-1/2"
          : "left-1/2 top-2 -translate-x-1/2 rotate-90",
        className,
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft className="h-4 w-4" />
      <span className="sr-only">Previous slide</span>
    </Button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      data-slot="carousel-next"
      className={cn(
        "absolute z-[1] h-8 w-8 rounded-full",
        orientation === "horizontal"
          ? "right-2 top-1/2 -translate-y-1/2"
          : "bottom-2 left-1/2 -translate-x-1/2 rotate-90",
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Next slide</span>
    </Button>
  );
});
CarouselNext.displayName = "CarouselNext";

export interface CarouselDotsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Active dot class (token-friendly). */
  activeClassName?: string;
  inactiveClassName?: string;
}

/** Dot pagination bound to the parent {@link Carousel} Embla API. */
export const CarouselDots = React.forwardRef<HTMLDivElement, CarouselDotsProps>(
  (
    {
      className,
      activeClassName = "h-2 w-5 bg-primary-main",
      inactiveClassName = "size-2 bg-border",
      ...props
    },
    ref,
  ) => {
    const { scrollSnaps, selectedIndex, scrollTo } = useCarousel();
    return (
      <div
        ref={ref}
        data-slot="carousel-dots"
        className={cn("flex items-center justify-center gap-2", className)}
        {...props}
      >
        {scrollSnaps.map((_, i) => {
          const isActive = i === selectedIndex;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => scrollTo(i)}
              className={cn(
                "rounded transition-all",
                isActive ? activeClassName : inactiveClassName,
              )}
            />
          );
        })}
      </div>
    );
  },
);
CarouselDots.displayName = "CarouselDots";

export interface CarouselProgressProps
  extends React.HTMLAttributes<HTMLDivElement> {
  trackClassName?: string;
  barClassName?: string;
}

/** Scroll progress bar bound to Embla `scrollProgress()`. */
export const CarouselProgress = React.forwardRef<
  HTMLDivElement,
  CarouselProgressProps
>(
  (
    {
      className,
      trackClassName = "h-1 w-full overflow-hidden rounded-full bg-border",
      barClassName = "h-full rounded-full bg-primary-main transition-[width] duration-75",
      ...props
    },
    ref,
  ) => {
    const { scrollProgress } = useCarousel();
    const pct = Math.max(0, Math.min(1, scrollProgress)) * 100;
    return (
      <div
        ref={ref}
        data-slot="carousel-progress"
        className={cn(trackClassName, className)}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        {...props}
      >
        <div className={barClassName} style={{ width: `${pct}%` }} />
      </div>
    );
  },
);
CarouselProgress.displayName = "CarouselProgress";
