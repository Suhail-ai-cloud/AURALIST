import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FrontGrille.css";

gsap.registerPlugin(ScrollTrigger);

export default function FrontGrille() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      /* 🔒 Initial states — prevents refresh animation */
      gsap.set([textRef.current, imageRef.current], {
        opacity: 0,
        y: 32,
      });

      /* =========================
         DESKTOP / LARGE SCREENS
      ========================= */
      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true, // 🔑 play once only
          },
          defaults: {
            ease: "power3.out",
            duration: 1.1,
          },
        });

        tl.to(textRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.7");

        /* Subtle surface drift — desktop only */
        gsap.to(imageRef.current, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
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
            ease: "power3.out",
            duration: 0.9,
          },
        })
          .to(textRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.6");
        // ❌ no parallax on mobile (intentional)
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="grille-section" ref={sectionRef}>
      <div className="grille-inner">
        {/* TEXT */}
        <div className="grille-text" ref={textRef}>
          <h2 className="grille-title">Precision at the surface.</h2>
          <p className="grille-description">
            A perforated metal grille allows sound to travel freely while
            shielding the speaker beneath.
          </p>
        </div>

        {/* IMAGE */}
        <div className="grille-image-wrap" ref={imageRef}>
          <img
            src="/Assets/FRONT GRILLE — ACOUSTIC SURFACE/Grill.png"
            alt="Front grille acoustic surface"
            className="grille-image"
          />
        </div>
      </div>
    </section>
  );
}
