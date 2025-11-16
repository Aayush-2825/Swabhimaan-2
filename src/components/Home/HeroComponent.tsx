"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel-with-dots";
import { HomeCarousel } from "@/constants/CraouselImage";



export default function HeroCarousel() {
  return (
    <div className="relative w-full">
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full"
          autoplayInterval={5000}
        >
          <CarouselContent>
            {HomeCarousel.map((slide, index) => (
              <CarouselItem key={slide.id}>
                <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
                  <Image
                    src={slide.image}
                    alt={slide.title || "Government initiative"}
                    fill
                    priority={index === 0}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  {(slide.title || slide.description) && (
                    <div className="absolute bottom-8 sm:bottom-16 left-8 right-8 text-white z-10">
                      <div className="bg-blue-900/70 p-6 sm:p-8 rounded-lg max-w-4xl">
                        {slide.title && (
                          <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl mb-4 leading-tight">
                            {slide.title}
                          </h1>
                        )}
                        {slide.description && (
                          <p className="text-base sm:text-lg opacity-95 leading-relaxed">
                            {slide.description}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 lg:left-6 h-10 w-10 bg-white/90 hover:bg-orange-500 hover:text-white transition-colors duration-200" />
          <CarouselNext className="right-4 lg:right-6 h-10 w-10 bg-white/90 hover:bg-orange-500 hover:text-white transition-colors duration-200" />
        </Carousel>
      </div>
  );
}
