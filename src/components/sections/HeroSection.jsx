"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import bgRangoli from "@/assets/images/bg.png";
import HeroFormCard from "@/components/ui/form/HeroFormCard";

// On desktop the slides are framed slightly higher so headwear is not cut off.
// hero1 is composed differently and looks right centred, so it keeps that.
const DESKTOP_FOCUS_HIGHER = "lg:object-[center_35%]";
// hero1 only needs a small lift, not the full one the others get.
const DESKTOP_FOCUS_SLIGHT = "lg:object-[center_40%]";

const heroImages = [
  {
    url: "https://matrimonys3-bucket.s3.ap-south-1.amazonaws.com/ui/hero/hero1.webp",
    desktopFocus: DESKTOP_FOCUS_SLIGHT,
  },
  { url: "https://matrimonys3-bucket.s3.ap-south-1.amazonaws.com/ui/hero/hero2.webp" },
  { url: "https://matrimonys3-bucket.s3.ap-south-1.amazonaws.com/ui/hero/hero3.webp" },
  { url: "https://matrimonys3-bucket.s3.ap-south-1.amazonaws.com/ui/hero/hero7.webp" },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rangoliUrl = bgRangoli?.src || bgRangoli;

  useEffect(() => {
    if (heroImages.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-white pb-4 sm:pb-10">
      {/* Rangoli */}
      <div
        className="pointer-events-none absolute -bottom-[180px] left-[-130px] z-10 h-[360px] w-[180px]"
        style={{
          backgroundImage: `url('${rangoliUrl}')`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left bottom",
          opacity: 0.9,
        }}
      />

      {/* Hero Slider */}
      <div className="pt-8 sm:pt-10 lg:pt-12">
        <div className="relative h-[380px] w-full rounded-2xl overflow-hidden bg-gray-100 sm:h-[450px] lg:h-[420px] xl:h-[460px]">
          {heroImages.map((image, index) => (
            <Image
              key={image.url}
              src={image.url}
              alt={`Wedding couple ${index + 1}`}
              fill
              priority={index === 0}
              unoptimized
              sizes="100vw"
              className={`object-cover object-center ${
                image.desktopFocus || DESKTOP_FOCUS_HIGHER
              } transition-all duration-1000 ease-in-out ${
                activeIndex === index
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
            />
          ))}

          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>

      {/* Form Card */}
      <div className="relative z-20 mx-auto -mt-28 w-[92%] sm:-mt-36 lg:-mt-40">
        <HeroFormCard />
      </div>
    </section>
  );
}