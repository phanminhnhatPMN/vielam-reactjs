import { Container, Nav, Navbar, Badge } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../cart/CartContext";

export default function Header() {
  const { count } = useCart();
  const { pathname } = useLocation();

  const isActive = (p) => (pathname === p ? "active" : "");

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
          Cổng Hướng Nghiệp
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/"           className={isActive("/")}>Trang chủ</Nav.Link>
          <Nav.Link as={Link} to="/recruitment" className={isActive("/recruitment")}>Tuyển dụng</Nav.Link>
          <Nav.Link as={Link} to="/shop"        className={isActive("/shop")}>Dịch vụ</Nav.Link>
          <Nav.Link as={Link} to="/cart"        className={isActive("/cart")}>
            Giỏ hàng <Badge bg="primary">{count}</Badge>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
