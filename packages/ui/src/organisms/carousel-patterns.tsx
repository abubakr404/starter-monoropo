"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
  CarouselProgress,
} from "../molecules/carousel";
import { CarouselThumbs } from "../molecules/carousel-thumbs";
import { Autoplay, ClassNames, Fade } from "../molecules/carousel-plugins";
import { cn } from "../lib/utils";

const SLIDE_TONES = [
  "bg-primary-lighter text-primary-darker",
  "bg-info-lighter text-info-darker",
  "bg-success-lighter text-success-darker",
  "bg-warning-lighter text-warning-darker",
  "bg-secondary-lighter text-secondary-darker",
] as const;

function DemoSlide({
  index,
  label,
  className,
}: {
  index: number;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-36 w-full items-center justify-center rounded-2xl text-sm font-semibold",
        SLIDE_TONES[index % SLIDE_TONES.length],
        className,
      )}
    >
      {label ?? `Slide ${index + 1}`}
    </div>
  );
}

function PatternBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2" data-slot="carousel-pattern">
      <p className="text-xs font-medium text-text-secondary">{title}</p>
      {children}
    </div>
  );
}

/** Gallery of high-value Embla patterns on the shared Carousel. */
export function CarouselPatternsSlot({
  locale = "en",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { locale?: "en" | "ar" }) {
  const direction = locale === "ar" ? "rtl" : "ltr";
  const slides = [0, 1, 2, 3, 4];

  return (
    <div
      data-slot="carousel-patterns"
      data-figma-node="carousel-patterns"
      dir={direction}
      className={cn("flex w-full flex-col gap-8", className)}
      {...props}
    >
      <PatternBlock title="Default · arrows + dots">
        <Carousel opts={{ align: "start", direction }} className="w-full max-w-md">
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem key={i}>
                <DemoSlide index={i} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Loop">
        <Carousel opts={{ loop: true, direction }} className="w-full max-w-md">
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem key={i}>
                <DemoSlide index={i} label={`Loop ${i + 1}`} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Align center · peek">
        <Carousel opts={{ align: "center", loop: true, direction }} className="w-full max-w-lg">
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem key={i} className="basis-[70%]">
                <DemoSlide index={i} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Drag free · variable width">
        <Carousel opts={{ dragFree: true, align: "start", direction }} className="w-full max-w-lg">
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem
                key={i}
                className={cn(i % 2 === 0 ? "basis-[40%]" : "basis-[55%]")}
              >
                <DemoSlide index={i} label={`${i % 2 === 0 ? "Narrow" : "Wide"} ${i + 1}`} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselProgress className="mt-3 max-w-lg" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Slides to scroll · multi (3)">
        <Carousel
          opts={{ slidesToScroll: 3, align: "start", containScroll: "trimSnaps", direction }}
          className="w-full max-w-2xl"
        >
          <CarouselContent>
            {slides.concat([5, 6, 7, 8]).map((i) => (
              <CarouselItem key={i} className="basis-1/3">
                <DemoSlide index={i} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Vertical">
        <Carousel
          orientation="vertical"
          opts={{ align: "start", direction }}
          className="w-full max-w-xs"
        >
          <CarouselContent className="h-48">
            {slides.slice(0, 4).map((i) => (
              <CarouselItem key={i} className="basis-1/2">
                <DemoSlide index={i} className="h-20" />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Thumbnails sync">
        <CarouselThumbs
          direction={direction}
          className="max-w-md"
          slides={slides.map((i) => (
            <DemoSlide key={i} index={i} className="h-40" />
          ))}
          thumbs={slides.map((i) => (
            <DemoSlide key={i} index={i} className="h-16 rounded-md text-[10px]" />
          ))}
        />
      </PatternBlock>

      <PatternBlock title="Autoplay">
        <Carousel
          opts={{ loop: true, direction }}
          plugins={[
            Autoplay({ delay: 2500, stopOnInteraction: true, stopOnMouseEnter: true }),
          ]}
          className="w-full max-w-md"
        >
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem key={i}>
                <DemoSlide index={i} label={`Auto ${i + 1}`} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselDots className="mt-3" />
          <CarouselProgress className="mt-2" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Fade (embla-carousel-fade)">
        <Carousel
          opts={{ loop: true, duration: 30, direction }}
          plugins={[Fade()]}
          className="w-full max-w-md"
        >
          <CarouselContent>
            {slides.slice(0, 4).map((i) => (
              <CarouselItem key={i}>
                <DemoSlide index={i} label={`Fade ${i + 1}`} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="Class names plugin">
        <Carousel
          opts={{ loop: true, direction }}
          plugins={[ClassNames()]}
          className="w-full max-w-md [&_.is-snapped]:opacity-100 [&_[data-slot=carousel-item]]:opacity-40 [&_[data-slot=carousel-item]]:transition-opacity"
        >
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem key={i} className="basis-[80%]">
                <DemoSlide index={i} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>

      <PatternBlock title="RTL / LTR via Embla direction">
        <p className="text-[11px] text-muted-foreground">
          Current gallery locale: {locale.toUpperCase()} → direction={direction}
        </p>
        <Carousel opts={{ loop: true, direction }} className="w-full max-w-md">
          <CarouselContent>
            {slides.map((i) => (
              <CarouselItem key={i}>
                <DemoSlide
                  index={i}
                  label={locale === "ar" ? `شريحة ${i + 1}` : `Slide ${i + 1}`}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots className="mt-3" />
        </Carousel>
      </PatternBlock>
    </div>
  );
}
