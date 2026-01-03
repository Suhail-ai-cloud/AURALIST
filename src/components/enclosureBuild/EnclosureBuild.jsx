import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./EnclosureBuild.css";

gsap.registerPlugin(ScrollTrigger);

export default function EnclosureBuild() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const imageRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      /* 🔒 Initial states (prevents refresh animation) */
      gsap.set(
        [titleRef.current, descRef.current, imageRef.current, buttonRef.current],
        { opacity: 0, y: 32 }
      );

      /* =========================
         DESKTOP / LARGE SCREENS
      ========================= */
      mm.add("(min-width: 601px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true, // 🔑 plays once only
          },
          defaults: {
            ease: "power3.out",
            duration: 1.1,
          },
        });

        tl.to(titleRef.current, { opacity: 1, y: 0 })
          .to(descRef.current, { opacity: 1, y: 0 }, "-=0.8")
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.8")
          .to(buttonRef.current, { opacity: 1, y: 0 }, "-=0.7");

        /* Subtle image drift (desktop only) */
        gsap.to(imageRef.current, {
          y: -24,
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
         MOBILE
      ========================= */
      mm.add("(max-width: 600px)", () => {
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
          .to(titleRef.current, { opacity: 1, y: 0 })
          .to(descRef.current, { opacity: 1, y: 0 }, "-=0.6")
          .to(imageRef.current, { opacity: 1, y: 0 }, "-=0.6")
          .to(buttonRef.current, { opacity: 1, y: 0 }, "-=0.6");
        // ❌ no parallax on mobile (intentional)
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="enclosure-section" ref={sectionRef}>
      <div className="enclosure-content">
        <h2 className="enclosure-title" ref={titleRef}>
          Built to be handled.
        </h2>

        <p className="enclosure-description" ref={descRef}>
          A rigid enclosure with rounded edges protects internal
          components while maintaining a refined, professional feel.
        </p>

        <div className="enclosure-image-wrap" ref={imageRef}>
          <img
            src="/Assets/ENCLOSURE & BUILD/handle_closep(1).png"
            alt="Auralis enclosure close-up"
            className="enclosure-image"
          />
        </div>

        <button className="enclosure-button" ref={buttonRef}>
          Learn about the materials
        </button>
      </div>
    </section>
  );
}
