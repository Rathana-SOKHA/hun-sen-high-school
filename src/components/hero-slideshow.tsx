"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import slideOne from "@/assets/slideshow/show-1.png";
import slideTwo from "@/assets/slideshow/show-2.png";
import slideThree from "@/assets/slideshow/show-3.png";

const slides = [slideOne, slideTwo, slideThree];

export function HeroSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="hero-photo" aria-hidden="true">
        {slides.map((slide, index) => (
          <Image
            className={`hero-slide${activeSlide === index ? " hero-slide-active" : ""}`}
            key={slide.src}
            src={slide}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
          />
        ))}
      </div>
      <div className="hero-pagination" role="group" aria-label="Choose hero image">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            className={activeSlide === index ? "active" : ""}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </>
  );
}
