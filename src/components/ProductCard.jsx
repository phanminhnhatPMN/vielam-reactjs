import { Button, Card } from "react-bootstrap";
import { useCart } from "../cart/CartContext";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();

  const add_to_cart = () => dispatch({ type: "ADD", id: product.id, product, qty: 1 });

  return (
    <Card className="mb-3 h-100 shadow-sm border-0">
      <Card.Img
        src={product.image || "https://placehold.co/600x400?text=Item"}
        style={{ height: 170, objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title className="h6">{product.title}</Card.Title>
        <div className="fw-bold text-primary mb-2">
          {product.price.toLocaleString("vi-VN")} đ
        </div>
        <Button size="sm" onClick={add_to_cart}>Thêm vào giỏ</Button>
      </Card.Body>
    </Card>
  );
}
