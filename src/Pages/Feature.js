import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaLock,
  FaShippingFast,
  FaHeadset,
  FaSyringe, // example (you can replace with proper icons)
} from "react-icons/fa";
import { GiSewingMachine } from "react-icons/gi"; // stitching icon
import { BiMessageDetail } from "react-icons/bi"; // live shopping

import "bootstrap/dist/css/bootstrap.min.css";

const Feature = () => {
  return (
    <div className="services-section">
      <Container>
        <Row className="text-center">
          <Col md={3} xs={6} className="service-item">
            <FaLock className="service-icon" />
            <p>Safe & Secure Payment</p>
          </Col>
          
          <Col md={3} xs={6} className="service-item">
            <BiMessageDetail className="service-icon" />
            <p>Live Shopping</p>
          </Col>
          <Col md={3} xs={6} className="service-item">
            <FaHeadset className="service-icon" />
            <p>Customer Care Service</p>
          </Col>
          <Col md={3} xs={6} className="service-item">
            <GiSewingMachine className="service-icon" />
            <p>Stitching Service</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Feature;
