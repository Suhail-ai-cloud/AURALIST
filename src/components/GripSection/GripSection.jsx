import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./GripSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function GripSection() {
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
      /* 🔒 Initial state (prevents refresh animation) */
      gsap.set([titleRef.current, imageRef.current, descRef.current], {
        opacity: 0,
        y: 40,
      });

      /* =========================
         DESKTOP / LARGE SCREENS
      ========================= */
      mm.add("(min-width: 1025px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
          defaults: {
            ease: "power2.out", // softer, heavier
            duration: 1.5,      // slow & confident
          },
        });

        tl.to(titleRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=1.0")
          .to(descRef.current, { opacity: 1, y: 0 }, "-=1.0");

        /* Ultra-subtle center drift (feels tactile) */
        gsap.to(imageRef.current, {
          y: -16,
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
         TABLET / MOBILE
      ========================= */
      mm.add("(max-width: 1024px)", () => {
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
        // ❌ no parallax on smaller screens
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="grip-section" ref={sectionRef}>
      <div className="grip-inner">
        {/* TITLE */}
        <div className="grip-title-wrap" ref={titleRef}>
          <h2 className="grip-title">Grip, without compromise.</h2>
        </div>

        {/* IMAGE */}
        <div className="grip-image-wrap" ref={imageRef}>
          <img
            src="/Assets/Grip, without compromise/Grip, without compromise.png"
            alt="Contoured grip design"
            className="grip-image"
          />
        </div>

        {/* DESCRIPTION */}
        <div className="grip-description-wrap" ref={descRef}>
          <p className="grip-description">
            Contoured side panels improve handling and stability
            during repeated use.
          </p>
        </div>
      </div>
    </section>
  );
}
