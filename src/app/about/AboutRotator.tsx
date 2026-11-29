"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import StorySection from "@/components/StorySection";
import { InnerHero } from "@/components/ui";
import { heroSubtitle } from "@/lib/data";

type Person = {
  name: string;
  hero: string;
  heroAlt: string;
  image: string;
  alt: string;
  paragraphs: string[];
  /** layout values from that person's design frame (1440 wide) */
  layout: {
    imageW: string;
    imageH: string;
    minH: string;
    textLeft: string;
    textMaxW: string;
    textTop: string;
    bottomGap: string;
    paragraphGap?: string;
  };
};

const people: Person[] = [
  // About.pdf
  {
    name: "Karan Singh",
    hero: "/images/about-hero.jpg",
    heroAlt: "Sculpture of a seated figure with wings in a stone courtyard",
    image: "/images/karan-singh.jpg",
    alt: "Karan Singh seated in a leather armchair",
    paragraphs: [
      "Karan is graduated from the school of planning & architecture, Delhi, after his graduation he completed his masters in urban planning. working on projects ranging from architecture to interiors. He always motivated to transform what is regular and conventional and flirt with the boundaries of art in architecture. Careful deliberation at each step of process for building the project. In the urban and economic scenario today, that dictates most of the construction and architectural practices. He attempts to erase the difference between practicality and innovation.",
      "Karan’s intricate looks highlight his innovative approach towards materials and craftsmanship. Weaving every project through a concept makes his work unique and he envisions buildings as pieces of art. His thinking is significant to the point where the lines between fantasy and fact blur also reflecting his ever lasting love affair with nature and its beauty, reminiscing panoramic landscapes made to add layers of nature and inspired forms in his projects.",
    ],
    layout: {
      imageW: "md:w-[42.57vw]",
      imageH: "md:h-[58.47vw]",
      minH: "md:min-h-[58.47vw]",
      textLeft: "md:pl-[48.54vw]",
      textMaxW: "md:max-w-[45.56vw]",
      textTop: "md:pt-[2.08vw]",
      bottomGap: "md:mb-[2.99vw]",
    },
  },
  // ANIMATION.pdf
  {
    name: "Neha Gupta",
    hero: "/images/about-hero-neha.jpg",
    heroAlt: "Living room with gold-capped columns, a crystal chandelier and curved white sofas",
    image: "/images/neha-gupta.jpg",
    alt: "Neha Gupta seated in front of a large painting",
    paragraphs: [
      "For Neha, Architecture is not just a profession but an attitude to life. she completed graduation & post graduation in housing planning and from school of planning & architecture Delhi.",
      "The joy of process of developing an interior that will soon become a new home is something that gives inspiration and new creative powers. As she is never afraid to experiment and always follow the latest trends in fashion, design, materials, contemporary art. Her mission is to create a new quality of life, develop individual solutions and make an incredible dreams come true.",
      "The joy of process of developing an interior that will soon become a new home is something that gives inspiration and new creative powers. As she is never afraid to experiment and always follow the latest trends in fashion, design, materials, contemporary art. Her mission is to create a new quality of life, develop individual solutions and make an incredible dreams come true.",
      "The joy of process of developing an interior that will soon become a new home is something that gives inspiration and new creative powers.",
    ],
    layout: {
      imageW: "md:w-[40.7vw]",
      imageH: "md:h-[70.76vw]",
      minH: "md:min-h-[70.76vw]",
      textLeft: "md:pl-[48.19vw]",
      textMaxW: "md:max-w-[45.8vw]",
      textTop: "md:pt-[3.4vw]",
      bottomGap: "md:mb-[3.4vw]",
      paragraphGap: "md:space-y-[35px]",
    },
  },
];

/** How long each founder stays on screen before swapping (ms). */
const HOLD = 7000;

export default function AboutRotator() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);

  function selectProfile(index: number, scrollToProfile = false) {
    setActive(index);
    setManual(true);
    if (scrollToProfile && window.matchMedia("(max-width: 767px)").matches) {
      requestAnimationFrame(() => profileRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      }));
    }
  }

  useEffect(() => {
    if (paused || manual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (window.matchMedia("(min-width: 768px)").matches && !document.hidden) {
        setActive((i) => (i + 1) % people.length);
      }
    }, HOLD);
    return () => clearInterval(t);
  }, [paused, manual]);

  return (
    <div className="about-page mobile-reference-page bg-black">
      <InnerHero
        title="About Us"
        subtitle={heroSubtitle}
        image={people.map((p) => p.hero)}
        alt={people.map((p) => p.heroAlt)}
        active={active}
      />

      <div
        ref={profileRef}
        className="about-profiles relative grid touch-pan-y"
        onTouchStart={(event) => { gesture.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
        onTouchEnd={(event) => {
          if (!gesture.current) return;
          const dx = event.changedTouches[0].clientX - gesture.current.x;
          const dy = event.changedTouches[0].clientY - gesture.current.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) selectProfile((active + 1) % people.length);
          gesture.current = null;
        }}
        onTouchCancel={() => { gesture.current = null; }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {people.map((p, i) => {
          const on = i === active;
          // Outgoing: text fades first, then the photo. Incoming: photo first, then the text slides in.
          const imageClass = `transition-opacity duration-1000 ease-in-out ${on ? "opacity-100 delay-[400ms]" : "opacity-0 delay-200"}`;
          const textClass = `transition-[opacity,transform] duration-700 ease-out ${
            on ? "opacity-100 translate-y-0 delay-[800ms]" : "opacity-0 translate-y-4 delay-0"
          }`;
          return (
            <div
              key={p.name}
              className={`about-profile col-start-1 row-start-1 ${on ? "z-10" : "pointer-events-none z-0"}`}
              style={{ "--profile-offset": `${(i - active) * 100}%` } as CSSProperties}
              aria-hidden={!on}
              inert={!on}
            >
              <StorySection
                heading={p.name}
                showMonogram
                image={p.image}
                alt={p.alt}
                paragraphs={p.paragraphs}
                {...p.layout}
                imageClass={imageClass}
                textClass={textClass}
              />
            </div>
          );
        })}
      </div>
      <nav aria-label="Choose a founder" className="about-controls relative z-20 mx-6 mb-10 grid grid-cols-2 gap-3 md:mx-auto md:max-w-lg">
        {people.map((person, index) => (
          <button
            key={person.name}
            type="button"
            onClick={() => selectProfile(index, true)}
            aria-label={`Show ${person.name}`}
            aria-pressed={active === index}
            className={`min-h-12 rounded border px-3 py-3 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${active === index ? "border-white bg-white text-black" : "border-white/40 text-white hover:bg-white/10"}`}
          >
            {person.name}
          </button>
        ))}
      </nav>
      <p className="sr-only" role="status">Showing {people[active].name}, profile {active + 1} of {people.length}</p>
    </div>
  );
}
