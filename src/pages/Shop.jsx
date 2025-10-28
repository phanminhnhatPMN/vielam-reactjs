import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [products, setProducts] = useState([]);

  const get_products = async () => {
    const rs = await fetch("/data/products.json");
    const data = await rs.json();
    setProducts(data);
  };

  useEffect(() => { get_products(); }, []);

  return (
    <Container className="py-4">
      <h3 className="mb-3 fw-bold text-primary">Gói dịch vụ / Sản phẩm</h3>
      <Row xs={1} md={3} lg={4} className="g-3">
        {products.map(p => (
          <Col key={p.id}><ProductCard product={p} /></Col>
        ))}
      </Row>
    </Container>
  );
}
