import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./DesignedToMove.css";

gsap.registerPlugin(ScrollTrigger);

export default function DesignedToMove() {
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
      /* 🔒 Lock initial state (no refresh animation) */
      gsap.set([textRef.current, imageRef.current], {
        opacity: 0,
        y: 48,
      });

      /* =========================
         DESKTOP / LARGE SCREENS
      ========================= */
      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true, // 🔑 only once
          },
          defaults: {
            ease: "power2.out", // softer than power3 → Apple-like
            duration: 1.6,      // 🔥 slow & confident
          },
        });

        tl.to(textRef.current, {
          opacity: 1,
          y: 0,
        }).to(
          imageRef.current,
          {
            opacity: 1,
            y: 0,
          },
          "-=1.0"
        );

        /* Ultra-subtle image settle (feels physical) */
        gsap.to(imageRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4, // very slow response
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
    <section className="move-section" ref={sectionRef}>
      <div className="move-inner">
        {/* TEXT */}
        <div className="move-text" ref={textRef}>
          <h2 className="move-title">Designed to move.</h2>
          <p className="move-description">
            An integrated handle allows effortless transport without
            compromising balance or durability.
          </p>
        </div>

        {/* IMAGE */}
        <div className="move-image-wrap" ref={imageRef}>
          <img
            src="/Assets/Designed to move/Top.png"
            alt="Integrated handle design"
            className="move-image"
          />
        </div>
      </div>
    </section>
  );
}
