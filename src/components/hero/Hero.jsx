// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import "./Hero.css";

// export default function Hero() {
//   const heroRef = useRef(null);
//   const titleRef = useRef(null);
//   const taglineRef = useRef(null);
//   const imageRef = useRef(null);

//   useEffect(() => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;
//     if (reduceMotion) return;

//     const ctx = gsap.context(() => {
//       /* 🔒 LOCK INITIAL STATES (NO FLASH ON REFRESH) */
//       gsap.set(imageRef.current, { opacity: 0, scale: 1.05 });
//       gsap.set(titleRef.current, { opacity: 0, y: 24 });
//       gsap.set(taglineRef.current?.children || [], {
//         opacity: 0,
//         y: 18,
//       });

//       /* 🎬 TIMELINE */
//       const tl = gsap.timeline({
//         delay: 0.15,
//         defaults: {
//           ease: "power3.out",
//           duration: 1.3,
//         },
//       });

//       tl.to(imageRef.current, {
//         opacity: 1,
//         scale: 1,
//       })
//         .to(
//           titleRef.current,
//           {
//             opacity: 1,
//             y: 0,
//           },
//           "-=0.9"
//         )
//         .to(
//           taglineRef.current?.children || [],
//           {
//             opacity: 1,
//             y: 0,
//             stagger: 0.14,
//           },
//           "-=0.8"
//         );
//     }, heroRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section className="hero" ref={heroRef}>
//       <h1 className="hero-title" ref={titleRef}>
//         AURALIS
//       </h1>

//       <p className="hero-tagline" ref={taglineRef}>
//         <span>Sound,</span>
//         <span>built to</span>
//         <span>move.</span>
//       </p>

//       <img
//         ref={imageRef}
//         src="/Assets/Hero/Hero.png"
//         alt="Auralis Speaker"
//         className="hero-image"
//         loading="eager"
//       />
//     </section>
//   );
// }
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      /* 🔒 LOCK INITIAL STATES (NO FLASH ON REFRESH) */
      gsap.set(imageRef.current, { opacity: 0, scale: 1.05 });
      gsap.set(titleRef.current, { opacity: 0, y: 24 });
      gsap.set(taglineRef.current?.children || [], {
        opacity: 0,
        y: 18,
      });

      /* 🎬 TIMELINE */
      const tl = gsap.timeline({
        delay: 0.15,
        defaults: {
          ease: "power3.out",
          duration: 1.3,
        },
      });

      tl.to(imageRef.current, {
        opacity: 1,
        scale: 1,
      })
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
          },
          "-=0.9"
        )
        .to(
          taglineRef.current?.children || [],
          {
            opacity: 1,
            y: 0,
            stagger: 0.14,
          },
          "-=0.8"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <h1 className="hero-title" ref={titleRef}>
        AURALIS
      </h1>

      <p className="hero-tagline" ref={taglineRef}>
        <span>Sound,</span>
        <span>built to</span>
        <span>move.</span>
      </p>

      <img
        ref={imageRef}
        src="/Assets/Hero/Hero.png"
        alt="Auralis Speaker"
        className="hero-image"
        loading="eager"
      />
    </section>
  );
}
