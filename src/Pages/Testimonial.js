import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    quote:
      '“This fragrance is simply divine. It lasts all day and always draws compliments.”',
    author: 'Elena Moore',
    role: 'Fragrance Enthusiast',
  },
  {
    quote:
      '“The best perfume I’ve ever purchased. Elegant, fresh and absolutely addictive.”',
    author: 'Rahul Sharma',
    role: 'Luxury Blogger',
  },
  {
    quote:
      '“From the packaging to the scent, everything screams premium. Totally in love!”',
    author: 'Isabella Lee',
    role: 'Stylist & Influencer',
  },
];

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);


  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        setAnimating(false);
      }, 500); // animation duration
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonial-wrapper" >
      <div className={`testimonial-box blur-glass ${animating ? 'slide-out' : 'slide-in'}`}>
        <div className="testimonial-content">
          <h2 className="testimonial-heading">Our Scented Stories</h2>
          <p className="testimonial-quote">{testimonials[currentIndex].quote}</p>
          <p className="testimonial-author">{testimonials[currentIndex].author}</p>
          <p className="testimonial-role">{testimonials[currentIndex].role}</p>
          <div className="testimonial-dots">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(i)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
