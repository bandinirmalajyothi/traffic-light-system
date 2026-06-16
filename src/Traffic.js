import { useEffect, useState } from "react";
import "./styles.css";

const LIGHT_CONFIG = {
  red: {
    duration: 5000,
    next: "yellow",
    color: "red",
  },
  green: {
    duration: 5000,
    next: "red",
    color: "green",
  },
  yellow: {
    duration: 3000,
    next: "green",
    color: "yellow",
  },
};

export function Traffic() {
  const [currentLight, setCurrentLight] = useState("red");

  useEffect(() => {
    const { duration, next } = LIGHT_CONFIG[currentLight];

    const lightTimer = setTimeout(() => {
      setCurrentLight(next);
    }, duration);

    return () => {
      clearTimeout(lightTimer);
    };
  }, [currentLight]);

  return (
    <>
      <div className="traffic-light-container">
        {Object.keys(LIGHT_CONFIG).map((color) => {
          return (
            <div
              key={color}
              className={`light ${color} ${
                currentLight === color ? "active" : ""
              }`}
            />
          );
        })}
      </div>

      <div>
        {Object.keys(LIGHT_CONFIG).map((color) => {
          return (
            <div key={color} className={`${currentLight === color ? "" : "hidden"}`}>
              {color}
            </div>
          );
        })}
      </div>
    </>
  );
}
