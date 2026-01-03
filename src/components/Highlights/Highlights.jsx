import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Highlights.css";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    title: "Carry sound with confidence.",
    image: "/Assets/Get the highlights/A Man Hanging The Speaker.png",
  },
  {
    title: "Grip, without compromise.",
    image: "/Assets/Get the highlights/Grip.png",
  },
  {
    title: "Designed for indoor ambience.",
    image: "/Assets/Get the highlights/In room ambiense setted.png",
  },
  {
    title: "Ready for the outdoors.",
    image: "/Assets/Get the highlights/Out_door.png",
  },
  {
    title: "Refined presence, anywhere.",
    image: "/Assets/Get the highlights/Sofa.png",
  },
];

export default function Highlights() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const trackRef = useRef(null);
  const dotsRef = useRef(null);

  const cardWidthRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  /* =========================
     MEASURE CARD WIDTH
  ========================= */
  useEffect(() => {
    const firstCard = trackRef.current?.querySelector(".highlight-card");
    if (!firstCard) return;

    const gap = 40;
    cardWidthRef.current = firstCard.offsetWidth + gap;
  }, []);

  /* =========================
     SCROLL REVEAL (ONCE)
  ========================= */
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.set([headerRef.current, trackRef.current, dotsRef.current], {
        opacity: 0,
        y: 32,
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true, // 🔑 NO refresh animation
        },
        defaults: {
          ease: "power3.out",
          duration: 1.1,
        },
      })
        .to(headerRef.current, { opacity: 1, y: 0 })
        .to(trackRef.current, { opacity: 1, y: 0 }, "-=0.7")
        .to(dotsRef.current, { opacity: 1, y: 0 }, "-=0.6");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* =========================
     SLIDE FUNCTION
  ========================= */
  const slideTo = (index) => {
    const clamped = Math.max(0, Math.min(index, highlights.length - 1));
    setActiveIndex(clamped);

    gsap.to(trackRef.current, {
      x: -clamped * cardWidthRef.current,
      duration: 0.9,
      ease: "power2.out",
    });
  };

  return (
    <section className="highlights-section" ref={sectionRef}>
      {/* HEADER */}
      <div className="highlights-header" ref={headerRef}>
        <h2>Get the highlights.</h2>

        <div className="highlights-arrows">
          <button onClick={() => slideTo(activeIndex - 1)}>
            <FiChevronLeft />
          </button>
          <button onClick={() => slideTo(activeIndex + 1)}>
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* VIEWPORT */}
      <div className="highlights-viewport">
        <div className="highlights-track" ref={trackRef}>
          {highlights.map((item, i) => (
            <div className="highlight-card" key={i}>
              <img src={item.image} alt={item.title} />
              <div className="highlight-overlay">
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DOTS */}
      <div className="highlights-dots" ref={dotsRef}>
        {highlights.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === activeIndex ? "active" : ""}`}
            onClick={() => slideTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
