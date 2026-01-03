import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ControlRefined.css";

gsap.registerPlugin(ScrollTrigger);

export default function ControlRefined() {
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
      /* 🔒 Initial lock (prevents refresh animation) */
      gsap.set([titleRef.current, imageRef.current, descRef.current], {
        opacity: 0,
        y: 36,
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
            ease: "power2.out",
            duration: 1.4, // calm & precise
          },
        })
          .to(titleRef.current, { opacity: 1, y: 0 })
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.9")
          .to(descRef.current, { opacity: 1, y: 0 }, "-=0.9");

        /* Subtle dial settle (desktop only) */
        gsap.to(imageRef.current, {
          y: -14,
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
            duration: 1.0,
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
    <section className="control-section" ref={sectionRef}>
      <div className="control-inner">
        {/* TITLE */}
        <h2 className="control-title" ref={titleRef}>
          Control, refined.
        </h2>

        {/* IMAGE */}
        <div className="control-image-wrap" ref={imageRef}>
          <img
            src="/Assets/Control, refined/Control.png"
            alt="Precision volume control dial"
            className="control-image"
          />
        </div>

        {/* DESCRIPTION */}
        <p className="control-description" ref={descRef}>
          A large, tactile volume dial provides precise adjustment with
          immediate feedback.
        </p>
      </div>
    </section>
  );
}
