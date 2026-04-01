import "./SolarSystem.css";

import { useState } from "react";

const PLANETS = [
  {
    name: "Mercury",
    orbitMult: 14,
    planetMult: 0.7,
    durationSec: 12,
    info: "Smallest planet. Rocky and heavily cratered. Closest to the Sun.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.40), rgba(255,255,255,0) 55%), radial-gradient(circle at 55% 55%, #bdbdbd, #7f7f7f 75%)",
  },
  {
    name: "Venus",
    orbitMult: 18,
    planetMult: 1.0,
    durationSec: 16,
    info: "Hottest planet due to a thick atmosphere. Bright, cloud-covered world.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), rgba(255,255,255,0) 55%), radial-gradient(circle at 55% 55%, #f1d08a, #b07a1a 78%)",
  },
  {
    name: "Earth",
    orbitMult: 22,
    planetMult: 1.05,
    durationSec: 20,
    info: "Our home planet. Liquid water on the surface and one natural  — the Moon.",
    bg:
      "radial-gradient(circle at 28% 28%, rgba(255,255,255,0.35), rgba(255,255,255,0) 55%), radial-gradient(circle at 55% 55%, #2f7ad6, #0e2f66 78%), radial-gradient(circle at 60% 45%, rgba(44, 160, 88, 0.85), rgba(44, 160, 88, 0) 55%), radial-gradient(circle at 35% 60%, rgba(255,255,255,0.42), rgba(255,255,255,0) 58%)",
  },
  {
    name: "Mars",
    orbitMult: 26,
    planetMult: 0.8,
    durationSec: 24,
    info: "The Red Planet. Cold desert world with the largest volcano in the solar system.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.28), rgba(255,255,255,0) 55%), radial-gradient(circle at 55% 55%, #d35a2a, #7b2a12 78%)",
  },
  {
    name: "Jupiter",
    orbitMult: 34,
    planetMult: 2.2,
    durationSec: 32,
    info: "Largest planet. Gas giant with strong storms, including the Great Red Spot.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), rgba(255,255,255,0) 55%), linear-gradient(90deg, #e8d9c3 0%, #d5bfa5 14%, #f0e1cb 28%, #c59a7a 44%, #f1e3cd 60%, #d0b193 74%, #efe0ca 100%)",
  },
  {
    name: "Saturn",
    orbitMult: 40,
    planetMult: 2.0,
    durationSec: 38,
    info: "Famous for its rings. Gas giant with many moons.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), rgba(255,255,255,0) 55%), linear-gradient(90deg, #f2e7c8 0%, #e3d2a6 22%, #f5ecd2 48%, #d8c18f 70%, #f2e7c8 100%)",
  },
  {
    name: "Uranus",
    orbitMult: 46,
    planetMult: 1.5,
    durationSec: 44,
    info: "Ice giant. Rotates on its side, giving extreme seasons.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), rgba(255,255,255,0) 55%), radial-gradient(circle at 55% 55%, #9fe2e5, #57b9c7 78%)",
  },
  {
    name: "Neptune",
    orbitMult: 52,
    planetMult: 1.5,
    durationSec: 52,
    info: "Farthest major planet. Ice giant with very fast winds.",
    bg:
      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.22), rgba(255,255,255,0) 55%), radial-gradient(circle at 55% 55%, #3b74e6, #142a6b 78%)",
  },
];

export default function SolarSystem({ onMoonClick }) {
  const [tooltip, setTooltip] = useState({
    open: false,
    x: 0,
    y: 0,
    title: "",
    text: "",
  });

  const openTooltipAtEvent = (planet, event) => {
    setTooltip({
      open: true,
      x: event.clientX,
      y: event.clientY,
      title: planet.name,
      text: planet.info,
    });
  };

  const moveTooltip = (event) => {
    setTooltip((prev) => (prev.open ? { ...prev, x: event.clientX, y: event.clientY } : prev));
  };

  const openTooltipAtElement = (planet, element) => {
    const rect = element.getBoundingClientRect();
    setTooltip({
      open: true,
      x: rect.left + rect.width / 2,
      y: rect.top,
      title: planet.name,
      text: planet.info,
    });
  };

  const closeTooltip = () => setTooltip((prev) => ({ ...prev, open: false }));

  return (
    <section id="solar-system" className="solar-section" aria-label="Solar system">
      <div className="solar-wrapper">
        <h2 className="solar-title">SOLAR SYSTEM</h2>

        <div className="solar-system" role="img" aria-label="Planets orbiting around the Sun">
          <div className="sun" aria-hidden="true" />

          {PLANETS.map((planet) => (
            <div
              key={planet.name}
              className="orbit"
              style={
                {
                  "--orbit-mult": planet.orbitMult,
                  "--planet-mult": planet.planetMult,
                  "--duration": `${planet.durationSec}s`,
                  "--planet-bg": planet.bg,
                }
              }
              aria-label={`${planet.name} orbit`}
            >
              <div
                className={planet.name === "Earth" ? "planet planet--earth" : "planet"}
                aria-label={planet.name}
                tabIndex={0}
                onPointerEnter={(e) => openTooltipAtEvent(planet, e)}
                onPointerMove={moveTooltip}
                onPointerLeave={closeTooltip}
                onFocus={(e) => openTooltipAtElement(planet, e.currentTarget)}
                onBlur={closeTooltip}
              >
                {planet.name === "Earth" && (
                  <span className="moon-orbit" aria-hidden="true">
                    <button
                      type="button"
                      className="moon-button"
                      aria-label="Open Moon destination"
                      title="Open Moon destination"
                      onClick={onMoonClick}
                    >
                      <span className="moon" aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {tooltip.open && (
          <div
            className="solar-tooltip"
            role="tooltip"
            style={{ left: tooltip.x + 14, top: tooltip.y + 14 }}
          >
            <div className="solar-tooltipTitle">{tooltip.title}</div>
            <div className="solar-tooltipText">{tooltip.text}</div>
          </div>
        )}
      </div>
    </section>
  );
}
