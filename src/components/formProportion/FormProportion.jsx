import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FormProportion.css";

gsap.registerPlugin(ScrollTrigger);

export default function FormProportion() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const eyebrowRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      /* 🔒 Initial hidden states */
      gsap.set([imageRef.current, contentRef.current], {
        opacity: 0,
        y: 48,
      });

      gsap.set(eyebrowRef.current, {
        opacity: 0,
        y: -24,
      });

      /* =========================
         DESKTOP / LARGE SCREENS
      ========================= */
      mm.add("(min-width: 901px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true, // 🔑 NEVER replays
          },
          defaults: {
            ease: "power3.out",
            duration: 1.2,
          },
        });

        tl.to(eyebrowRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.8")
          .to(contentRef.current, { opacity: 1, y: 0 }, "-=0.9");

        /* Subtle parallax — desktop only */
        gsap.to(imageRef.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      /* =========================
         MOBILE / TABLET
      ========================= */
      mm.add("(max-width: 900px)", () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
            duration: 1,
          },
        })
          .to(eyebrowRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.6")
          .to(contentRef.current, { opacity: 1, y: 0 }, "-=0.7");
        // ❌ no parallax on mobile (intentional)
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="form-section" ref={sectionRef}>
      <h3 className="form-eyebrow" ref={eyebrowRef}>
        Balanced by design.
      </h3>

      <div className="form-container">
        {/* IMAGE */}
        <div className="form-image-wrap" ref={imageRef}>
          <img
            src="/Assets/FORM & PROPORTION/full_front.png"
            alt="Auralis speaker front view"
            className="form-image"
          />
        </div>

        {/* CONTENT */}
        <div className="form-content" ref={contentRef}>
          <h2 className="form-title">A form defined by balance.</h2>
          <p className="form-description">
            Carefully proportioned for stability, portability,
            and consistent sound projection.
          </p>
          <button className="form-button">
            See it from every angle
          </button>
        </div>
      </div>
    </section>
  );
}
