import { useState, useEffect } from "react";

export default function ImageSlider({ images, autoPlay = true, interval = 3000 }) {
  const [current, setCurrent] = useState(0);

  const goToPrev = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      goToNext();
    }, interval);

    return () => clearInterval(timer);
  }, [current, autoPlay, interval]);

  if (!images || images.length === 0) return null;

  return (
    <div className="slider">
      <button className="arrow left" onClick={goToPrev}>
        ‹
      </button>

      <div className="slide-window">
        <img src={images[current]} alt={`Slide ${current + 1}`} className="slide-image" />
      </div>

      <button className="arrow right" onClick={goToNext}>
        ›
      </button>

      <div className="dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}