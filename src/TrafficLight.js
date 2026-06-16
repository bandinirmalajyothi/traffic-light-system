import { useState, useEffect } from "react";
import "./styles.css";

const TRAFFIC_CONFIG = {
  red: {
    duration: 5000,
    next: "green",
    color: "red",
  },
  green: {
    duration: 5000,
    next: "yellow",
    color: "green",
  },
  yellow: {
    duration: 3000,
    next: "red",
    color: "yellow",
  },
};
export function TrafficLight() {
  const [currentLight, setCurrentLight] = useState("red");

  useEffect(() => {
    const { duration, next } = TRAFFIC_CONFIG[currentLight];

    const lightTimer = setTimeout(() => {
      setCurrentLight(next);
    }, duration);

    return () => {
      clearTimeout(lightTimer);
    };
  }, [currentLight]);

  return (
    <div className="traffic-light-container">
      {Object.keys(TRAFFIC_CONFIG).map((color) => {
        const isActive = currentLight === color;
        return (
          <div
            key={color}
            className={`light ${color} ${isActive ? "active" : ""}`}
            aria-label={`${color} light`}
          />
        );
      })}
    </div>
  );
}
