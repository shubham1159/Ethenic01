import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const categories = [
  { id: 1, name: "Sarees", image: "/assets/products/prod01.jpg" },
  { id: 2, name: "Kurtas", image: "/assets/video/cat02.jpg" },
  { id: 3, name: "Lehengas", image: "/assets/video/cat03.jpg" },
  { id: 4, name: "Sherwanis", image: "/assets/video/cat01.jpg" },
  { id: 5, name: "Kurtis", image: "/assets/products/cat02.jpg" },
  { id: 6, name: "Ethnic Sets", image: "/assets/video/hero06.jpg" },
];

const CategorySection = () => {
  return (
    <section className="category-section py-5">
      <Container>
        <h2 className="text-center mb-4 section-title">Shop by Category</h2>
        <Row className="g-4">
          {categories.map((cat) => (
            <Col key={cat.id} xs={6} sm={4} md={3} lg={2}>
              <div className="category-card text-center">
                <div className="category-img-wrapper">
                  <img src={cat.image} alt={cat.name} className="img-fluid rounded" />
                </div>
                <h6 className="mt-2">{cat.name}</h6>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default CategorySection;
