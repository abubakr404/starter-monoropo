"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
  type CarouselOptions,
} from "./carousel";
import { cn } from "../lib/utils";

export interface CarouselThumbsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Main slide nodes (one child per slide). */
  slides: React.ReactNode[];
  /** Thumbnail nodes — same length as slides. */
  thumbs: React.ReactNode[];
  opts?: CarouselOptions;
  thumbsOpts?: CarouselOptions;
  direction?: "ltr" | "rtl";
  mainClassName?: string;
  thumbsClassName?: string;
  thumbItemClassName?: string;
  activeThumbClassName?: string;
}

/**
 * Main carousel + thumbnail strip synced via Embla APIs.
 * Built on the shared {@link Carousel} — not a second carousel engine.
 */
export function CarouselThumbs({
  slides,
  thumbs,
  opts,
  thumbsOpts,
  direction = "ltr",
  className,
  mainClassName,
  thumbsClassName,
  thumbItemClassName,
  activeThumbClassName = "ring-2 ring-primary-main",
  ...props
}: CarouselThumbsProps) {
  const [mainApi, setMainApi] = React.useState<CarouselApi>();
  const [thumbsApi, setThumbsApi] = React.useState<CarouselApi>();
  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!mainApi) return;
    const onSelect = () => {
      const index = mainApi.selectedScrollSnap();
      setSelected(index);
      thumbsApi?.scrollTo(index);
    };
    onSelect();
    mainApi.on("select", onSelect);
    mainApi.on("reInit", onSelect);
    return () => {
      mainApi.off("select", onSelect);
    };
  }, [mainApi, thumbsApi]);

  return (
    <div
      data-slot="carousel-thumbs"
      dir={direction}
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    >
      <Carousel
        setApi={setMainApi}
        opts={{
          align: "start",
          loop: true,
          direction,
          ...opts,
        }}
        className={cn("w-full", mainClassName)}
      >
        <CarouselContent>
          {slides.map((slide, i) => (
            <CarouselItem key={i}>{slide}</CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <Carousel
        setApi={setThumbsApi}
        opts={{
          containScroll: "keepSnaps",
          dragFree: true,
          direction,
          ...thumbsOpts,
        }}
        className={cn("w-full", thumbsClassName)}
      >
        <CarouselContent className="-ml-2">
          {thumbs.map((thumb, i) => (
            <CarouselItem
              key={i}
              className={cn("basis-1/4 pl-2 sm:basis-1/5", thumbItemClassName)}
            >
              <button
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === selected ? "true" : undefined}
                onClick={() => mainApi?.scrollTo(i)}
                className={cn(
                  "w-full overflow-hidden rounded-lg border border-border transition",
                  i === selected && activeThumbClassName,
                )}
              >
                {thumb}
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
