import { useReducedMotion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function HeroVideo({ play }: { play: boolean }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`hero-film relative mx-auto h-full w-fit ${
        reduce ? "is-idle" : ""
      }`}
    >
      <div aria-hidden="true" className="hero-film__pool" />

      <img
        src={profile.portrait.src}
        srcSet={profile.portrait.srcSet}
        sizes="(max-width: 767px) 90vw, 45vw"
        width={profile.portrait.width}
        height={profile.portrait.height}
        alt={profile.portrait.alt}
        className="hero-film__media block h-full w-auto max-w-none select-none object-contain"
        loading="eager"
        fetchPriority="high"
        draggable={false}
        style={{
          opacity: play ? 1 : 0,
          transition: "opacity 1.2s ease",
        }}
      />
    </div>
  );
}
