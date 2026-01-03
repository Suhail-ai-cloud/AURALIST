import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Navbar.css";

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      {
        opacity: 0,
        y: -16,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        delay: 0.4, // calm, premium entry
      }
    );
  }, []);

  return (
    <header className="auralis-nav" ref={navRef}>
      <div className="auralis-nav-inner">
        {/* BRAND */}
        <div className="auralis-brand">AURALIS</div>

        {/* LINKS */}
        <nav className="auralis-links">
          <a href="#overview">Overview</a>
          <a href="#highlights">Highlights</a>
          <a href="#design">Design</a>
        </nav>
      </div>
    </header>
  );
}
