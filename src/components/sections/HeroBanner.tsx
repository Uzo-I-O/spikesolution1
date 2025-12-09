import React from 'react';
import './HeroBanner.css';

interface HeroBannerProps {
  data: {
    title: string;
    subtitle: string;
    image: string;
  };
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ data }) => {
  return (
    <div className="hero-banner">
      <div className="hero-image-container">
        <img src={data.image} alt={data.title} className="hero-image" />
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        <h1 className="hero-title">{data.title}</h1>
        <p className="hero-subtitle">{data.subtitle}</p>
      </div>
    </div>
  );
};

