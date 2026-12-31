import Image from "next/image";
import heroImage from "@/assets/images/hero-couple.webp";

export default function HeroCouple({ className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src={heroImage}
        alt="Hero Couple"
        priority
        className="w-full h-auto object-contain"
      />
    </div>
  );
}