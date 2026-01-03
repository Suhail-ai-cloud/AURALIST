import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./EngineeredInside.css";

gsap.registerPlugin(ScrollTrigger);

export default function EngineeredInside() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const descRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      /* 🔒 Lock initial state (prevents refresh animation) */
      gsap.set([titleRef.current, imageRef.current, descRef.current], {
        opacity: 0,
        y: 42,
      });

      /* =========================
         DESKTOP / LARGE SCREENS
      ========================= */
      mm.add("(min-width: 769px)", () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true, // 🔑 play once only
          },
          defaults: {
            ease: "power2.out", // heavy, mechanical
            duration: 1.6,      // slow & confident
          },
        })
          .to(titleRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=1.1")
          .to(descRef.current, { opacity: 1, y: 0 }, "-=1.0");

        /* Subtle internal reveal drift (desktop only) */
        gsap.to(imageRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.35,
          },
        });
      });

      /* =========================
         MOBILE / TABLET
      ========================= */
      mm.add("(max-width: 768px)", () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          defaults: {
            ease: "power2.out",
            duration: 1.1,
          },
        })
          .to(titleRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.6")
          .to(descRef.current, { opacity: 1, y: 0 }, "-=0.6");
        // ❌ no parallax on mobile
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="engineered-section" ref={sectionRef}>
      <div className="engineered-inner">
        {/* TITLE */}
        <h2 className="engineered-title" ref={titleRef}>
          Engineered from the inside out.
        </h2>

        {/* IMAGE */}
        <div className="engineered-image-wrap" ref={imageRef}>
          <img
            src="/Assets/Engineered from the inside out/ENgeenring_inter.png"
            alt="Internal engineered components"
            className="engineered-image"
          />
        </div>

        {/* DESCRIPTION */}
        <p className="engineered-description" ref={descRef}>
          Internal components are carefully arranged to support clarity,
          projection, and long-term reliability.
        </p>
      </div>
    </section>
  );
}
