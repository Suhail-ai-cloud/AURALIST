import { useEffect, useRef, useState } from "react";
import { FiPlus } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./TakeCloserLook.css";

gsap.registerPlugin(ScrollTrigger);

/* =========================
   DATA
========================= */

const FEATURES = [
  {
    id: 1,
    title: "Precision Control",
    desc: "Finely tuned dials provide accurate sound control.",
    image: "/Assets/TakeCloserLook/Top_control_image.png",
  },
  {
    id: 2,
    title: "Premium Grill",
    desc: "Engineered metal grill for clear acoustics.",
    image: "/Assets/TakeCloserLook/Grill_image.png",
  },
  {
    id: 3,
    title: "Carry Handle",
    desc: "Balanced grip for easy transport.",
    image: "/Assets/TakeCloserLook/Handle_grip.png",
  },
  {
    id: 4,
    title: "Water Resistance",
    desc: "Handles splashes and outdoor use.",
    image: "/Assets/TakeCloserLook/Water.png",
  },
];

const COLORS = [
  {
    id: "black",
    image: "/Assets/TakeCloserLook/Gemini_Generated_Image_50dtsr50dtsr50dt.png",
    color: "#111111",
  },
  {
    id: "silver",
    image: "/Assets/TakeCloserLook/slv.png",
    color: "#bfc3c7",
  },
  {
    id: "orange",
    image: "/Assets/TakeCloserLook/Orange_image.png",
    color: "#c66a2b",
  },
];

/* =========================
   COMPONENT
========================= */

export default function TakeCloserLook() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const featurePanelRef = useRef(null);
  const colorRef = useRef(null);

  const bgCurrent = useRef(null);
  const bgNext = useRef(null);

  const [activeFeature, setActiveFeature] = useState(null);
  const [activeColor, setActiveColor] = useState(COLORS[0].id);
  const [loaded, setLoaded] = useState(false);

  /* =========================
     PRELOAD IMAGES
  ========================= */
  useEffect(() => {
    const images = [
      ...COLORS.map(c => c.image),
      ...FEATURES.map(f => f.image),
    ];
    let done = 0;

    images.forEach(src => {
      const img = new Image();
      img.src = src;
      img.onload = img.onerror = () => {
        done++;
        if (done === images.length) setLoaded(true);
      };
    });
  }, []);

  /* =========================
     SCROLL ENTRY ANIMATION
  ========================= */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(titleRef.current, { opacity: 0, y: -32 });
      gsap.set(featurePanelRef.current, { opacity: 0, x: -140 });
      gsap.set(colorRef.current, { opacity: 0, y: 32 });

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          once: true,
        },
        defaults: {
          ease: "power2.out",
          duration: 1.6,
        },
      })
        .to(titleRef.current, { opacity: 1, y: 0 })
        .to(featurePanelRef.current, { opacity: 1, x: 0 }, "-=1.2")
        .to(colorRef.current, { opacity: 1, y: 0 }, "-=1.0");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* =========================
     BACKGROUND TRANSITION
  ========================= */
  const swapBackground = (nextImage) => {
    if (!bgCurrent.current || !bgNext.current) return;

    bgNext.current.style.backgroundImage = `url(${nextImage})`;
    gsap.set(bgNext.current, { opacity: 0, scale: 1.02 });

    gsap.to(bgNext.current, {
      opacity: 1,
      scale: 1,
      duration: 1.1,
      ease: "power2.out",
    });

    gsap.to(bgCurrent.current, {
      opacity: 0,
      scale: 1.02,
      duration: 1.1,
      ease: "power2.out",
      onComplete: () => {
        bgCurrent.current.style.backgroundImage = `url(${nextImage})`;
        gsap.set(bgCurrent.current, { opacity: 1, scale: 1 });
        gsap.set(bgNext.current, { opacity: 0 });
      },
    });
  };

  return (
    <section className="take-closer-look" ref={sectionRef}>
      {/* BACKGROUND */}
      <div
        ref={bgCurrent}
        className="bg-layer"
        style={{ backgroundImage: `url(${COLORS[0].image})` }}
      />
      <div ref={bgNext} className="bg-layer" />

      {!loaded && (
        <div className="image-loader">
          <div className="spinner" />
        </div>
      )}

      {/* TITLE */}
      <div className="take-closer-title" ref={titleRef}>
        <h2>
          Take a closer look<span>.</span>
        </h2>
      </div>

      {/* FEATURES */}
      <div className="feature-panel" ref={featurePanelRef}>
        {FEATURES.map(item => (
          <div
            key={item.id}
            className={`feature-item ${activeFeature === item.id ? "active" : ""}`}
            onClick={() => {
              setActiveFeature(item.id);
              swapBackground(item.image);
            }}
          >
            <div className="icon-wrap">
              <FiPlus />
            </div>
            <div className="feature-text">
              <h4>{item.title}</h4>
              {activeFeature === item.id && <p>{item.desc}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* COLORS */}
      <div className="color-selector" ref={colorRef}>
        {COLORS.map(item => (
          <button
            key={item.id}
            className={`color-dot ${activeColor === item.id ? "active" : ""}`}
            style={{ backgroundColor: item.color }}
            onClick={() => {
              setActiveFeature(null);
              setActiveColor(item.id);
              swapBackground(item.image);
            }}
            aria-label={`Select ${item.id} color`}
          />
        ))}
      </div>
    </section>
  );
}
