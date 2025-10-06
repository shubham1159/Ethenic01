import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="g-4">
          <Col xs={12} md={6} lg={3}>
            <h2 className="footer-logo">Nivara</h2>
            <p className="footer-desc">
              Embrace elegance with every fragrance. Discover your signature scent.
            </p>
          </Col>

          <Col xs={12} md={6} lg={3}>
            <h5 className="footer-title">Explore</h5>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Collections</a></li>
              <li><a href="#">Gift Sets</a></li>
              <li><a href="#">Best Sellers</a></li>
              <li><a href="#">About Us</a></li>
            </ul>
          </Col>

          <Col xs={12} md={6} lg={3}>
            <h5 className="footer-title">Customer Care</h5>
            <ul className="footer-links">
              <li><a href="#">Contact</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </Col>

          <Col xs={12} md={6} lg={3}>
            <h5 className="footer-title">Stay Updated</h5>
            <p className="footer-desc">Join our mailing list for updates & offers</p>
            <Form className="footer-form d-flex">
              <Form.Control type="email" placeholder="Email Address" />
              <Button variant="light" className="ms-2">Subscribe</Button>
            </Form>
            <div className="footer-socials mt-4">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaPinterestP /></a>
              <a href="#"><FaTwitter /></a>
            </div>
          </Col>
        </Row>

        <Row className="footer-bottom text-center pt-4 mt-5">
          <Col>
            <p>&copy; 2025 Axepert Exhibits Pvt. Ltd. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;