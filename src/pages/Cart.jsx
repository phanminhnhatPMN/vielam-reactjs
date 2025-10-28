import { Button, Container, Form, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { moneyVN, useCart } from "../cart/CartContext";

export default function Cart() {
  const { state, dispatch, subtotal } = useCart();
  const rows = Object.values(state.items);

  const set_qty = (id, v) => dispatch({ type: "SET_QTY", id, qty: Math.max(1, +v || 1) });
  const remove  = (id)   => dispatch({ type: "REMOVE", id });

  if (!rows.length)
    return (
      <Container className="py-4">
        <h3>Giỏ hàng</h3>
        <p>Chưa có sản phẩm.</p>
        <Link className="btn btn-primary btn-sm" to="/shop">Tiếp tục mua</Link>
      </Container>
    );

  return (
    <Container className="py-4">
      <h3 className="mb-3">Giỏ hàng</h3>
      <Table bordered hover responsive size="sm">
        <thead>
          <tr>
            <th>Sản phẩm</th><th>Đơn giá</th><th style={{width:120}}>Số lượng</th><th>Thành tiền</th><th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ product, qty }) => (
            <tr key={product.id}>
              <td>{product.title}</td>
              <td>{moneyVN(product.price)}</td>
              <td>
                <Form.Control
                  type="number" min="1" value={qty}
                  onChange={e => set_qty(product.id, e.target.value)}
                  size="sm"
                />
              </td>
              <td>{moneyVN(product.price * qty)}</td>
              <td><Button variant="link" size="sm" onClick={() => remove(product.id)}>Xoá</Button></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan={3} className="text-end fw-semibold">Tạm tính</td><td>{moneyVN(subtotal)}</td><td/></tr>
        </tfoot>
      </Table>

      <div className="d-flex justify-content-between">
        <Button variant="link" size="sm" onClick={() => dispatch({ type: "CLEAR" })}>Xoá hết</Button>
        <Link to="/checkout" className="btn btn-primary btn-sm">Thanh toán</Link>
      </div>
    </Container>
  );
}
