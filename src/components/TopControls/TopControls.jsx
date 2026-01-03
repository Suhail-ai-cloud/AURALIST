import "./TopControls.css";

export default function TopControls() {
  return (
    <section className="top-controls-section">
      <div className="top-controls-image-wrap">

        <img
          src="/Assets/TOP CONTROLS — INTERFACE/top_control.png"
          alt="Top controls interface"
          className="top-controls-image"
        />

        <div className="top-controls-overlay">
          <h2 className="top-controls-title">
            Immediate <span>control.</span> No distraction.
          </h2>

          <p className="top-controls-description">
            Physical knobs and switches offer real-time adjustment
            without menus or delay.
          </p>
        </div>

      </div>
    </section>
  );
}
