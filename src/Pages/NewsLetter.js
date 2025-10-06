import React from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";

const NewsLetter = () => {

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
      }, []);
  return (
    <section className="newsletter-section py-5">
    <div className="container text-center">
      <h2 className="newsletter-title">Stay Connected with Ethnic Elegance</h2>
      <p className="newsletter-subtitle mb-4">
        Join our community to get updates on the latest ethnic collections, festive offers, 
        and timeless fashion inspirations straight to your inbox.
      </p>

      <form className="newsletter-form d-flex flex-column flex-md-row justify-content-center align-items-center gap-3">
        <input
          type="email"
          className="form-control rounded-pill px-4 py-2 newsletter-input"
          placeholder="Enter your email address"
          required
        />
        <button
          type="submit"
          className="btn rounded-pill px-4 py-2 newsletter-btn"
        >
          Subscribe
        </button>
      </form>
    </div>
  </section>
  );
};

export default NewsLetter;
