// src/components/HeroSlider.jsx – Auto-sliding hero image carousel
import { useState, useEffect, useCallback } from 'react';
import slide1 from '../images/slide1.png';
import slide2 from '../images/slide2.png';
import slide3 from '../images/slide3.png';
import slide4 from '../images/slide4.png';
import slide5 from '../images/slide5.png';
import './HeroSlider.css';

const SLIDES = [
  {
    img: slide1,
    title: 'Strategic Planning',
    desc: 'Our expert team collaborates to build robust software architecture tailored to your business goals.',
  },
  {
    img: slide2,
    title: 'Client Presentations',
    desc: 'We present clear, actionable digital roadmaps so you always know the next step in your project.',
  },
  {
    img: slide3,
    title: 'Modern Development',
    desc: 'State-of-the-art workspaces and cutting-edge tools power every line of code we write.',
  },
  {
    img: slide4,
    title: 'Futuristic Innovation',
    desc: 'Engineers and designers collaborate around holographic displays to build tomorrow\'s technology.',
  },
  {
    img: slide5,
    title: 'Product Delivery',
    desc: 'We celebrate every launch, delivering finished products that exceed client expectations.',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {SLIDES.map((s, i) => (
          <div className="slide" key={i}>
            <img src={s.img} alt={s.title} draggable={false} />
            <div className="slide-gradient" />
            <div className="slide-caption">
              <span className="slide-tag">Dev Spectra</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button className="slider-arrow left" onClick={prev} aria-label="Previous slide">‹</button>
      <button className="slider-arrow right" onClick={next} aria-label="Next slide">›</button>

      {/* Dots */}
      <div className="slider-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="slider-progress">
        <div
          className="slider-progress-bar"
          key={current}
          style={{ animationDuration: paused ? '0s' : '5s' }}
        />
      </div>
    </div>
  );
}
