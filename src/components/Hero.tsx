import React from "react";

type HeroProps = {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  children?: React.ReactNode;
};

/**
 * Nike-inspired full-bleed hero component.
 * - title: main headline
 * - subtitle: optional subheading
 * - backgroundImage: optional background image (falls back to a placeholder in public/imagensNike)
 * - children: optional CTA elements rendered below the subtitle
 */
const Hero: React.FC<HeroProps> = ({ title, subtitle, backgroundImage, children }) => {
  const bg = backgroundImage ?? "/imagensNike/image-you-need.png";

  return (
    <section
      className="relative w-full h-screen md:h-[85vh] bg-black"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
      <div
        className="absolute inset-0"
        aria-label="overlay"
        style={{
          background: "linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.6))",
        }}
      />
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div className="text-center max-w-3xl px-4">
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight drop-shadow-2xl">{title}</h1>
          {subtitle ? <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">{subtitle}</p> : null}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
export type { HeroProps };
