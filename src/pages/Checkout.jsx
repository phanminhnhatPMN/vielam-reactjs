import { Col, Container, Form, Row } from "react-bootstrap";
import { useState } from "react";
import { moneyVN, useCart } from "../cart/CartContext";

export default function Checkout() {
  const { state, subtotal, dispatch } = useCart();
  const rows = Object.values(state.items);
  const [done, setDone] = useState(false);

  if (!rows.length) return <Container className="py-4"><h4>Giỏ hàng trống.</h4></Container>;

  const shipping = subtotal >= 500000 ? 0 : 30000;
  const total = subtotal + shipping;

  const place_order = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const order = {
      id: Date.now(),
      customer: Object.fromEntries(form.entries()),
      items: rows,
      subtotal, shipping, total
    };
    const old = JSON.parse(localStorage.getItem("orders") || "[]");
    old.push(order);
    localStorage.setItem("orders", JSON.stringify(old));
    dispatch({ type: "CLEAR" });
    setDone(true);
  };

  if (done) {
    return (
      <Container className="py-4">
        <h3>Đặt hàng thành công!</h3>
        <p>Chúng tôi đã ghi nhận đơn hàng của bạn.</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h3 className="mb-3">Thanh toán</h3>
      <Form onSubmit={place_order}>
        <Row className="g-4">
          <Col md={7}>
            <h5>Thông tin giao hàng</h5>
            <Form.Group className="mb-2"><Form.Label>Họ tên</Form.Label><Form.Control name="name" required /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Email</Form.Label><Form.Control type="email" name="email" required /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Số điện thoại</Form.Label><Form.Control name="phone" required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Địa chỉ</Form.Label><Form.Control as="textarea" rows={3} name="address" required /></Form.Group>

            <h5>Thanh toán</h5>
            <Form.Group className="mb-2"><Form.Label>Số thẻ</Form.Label><Form.Control name="card" placeholder="**** **** **** ****" required /></Form.Group>
            <Form.Group className="mb-4"><Form.Label>Hạn / CVC</Form.Label><Form.Control name="exp" placeholder="MM/YY • CVC" required /></Form.Group>

            <button className="btn btn-primary">Đặt hàng</button>
          </Col>

          <Col md={5}>
            <div className="border rounded p-3 bg-light">
              <h5>Tóm tắt đơn hàng</h5>
              <ul className="list-unstyled">
                {rows.map(({ product, qty }) => (
                  <li key={product.id} className="d-flex justify-content-between py-1">
                    <span>{product.title} × {qty}</span>
                    <b>{moneyVN(product.price * qty)}</b>
                  </li>
                ))}
              </ul>
              <hr />
              <p className="d-flex justify-content-between"><span>Tạm tính</span><b>{moneyVN(subtotal)}</b></p>
              <p className="d-flex justify-content-between"><span>Vận chuyển</span><b>{shipping ? moneyVN(shipping) : "Miễn phí"}</b></p>
              <p className="d-flex justify-content-between fs-5"><span>Tổng cộng</span><b>{moneyVN(total)}</b></p>
            </div>
          </Col>
        </Row>
      </Form>
    </Container>
  );
}
