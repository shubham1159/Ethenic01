import React from 'react';
import { useNavigate } from 'react-router-dom';

const VideoSection = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="custom-hero-section">
        <div className="custom-video-wrapper">
          <iframe
            className="custom-video-bg"
            src="https://www.youtube.com/embed/tyBJioe8gOs?autoplay=1&mute=1&loop=1&playlist=tyBJioe8gOs"
            title="Ethnic Wear Fashion"
            frameBorder="0"
            allow="autoplay; fullscreen"
            allowFullScreen
          ></iframe>
        </div>

        <div className="custom-hero-content">
          <h2>Traditional Elegance Redefined</h2>
          <h4>Experience the beauty of authentic ethnic craftsmanship.</h4>
          <button className="custom-hero-btn" onClick={() => navigate('/shop')}>
            Shop Collection
          </button>
        </div>
        
        {/* Parallax Scrolling Indicator */}
        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="arrow"></div>
        </div>
      </div>
    </>
  );
};

export default VideoSection;