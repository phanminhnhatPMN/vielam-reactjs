import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartCtx = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { id, product, qty = 1 } = action;
      const cur = state.items[id];
      const nextQty = (cur?.qty || 0) + qty;
      return { ...state, items: { ...state.items, [id]: { product, qty: nextQty } } };
    }
    case "SET_QTY": {
      const { id, qty } = action;
      if (qty <= 0) {
        const next = { ...state.items }; delete next[id];
        return { ...state, items: next };
      }
      return { ...state, items: { ...state.items, [id]: { ...state.items[id], qty } } };
    }
    case "REMOVE": {
      const next = { ...state.items }; delete next[action.id];
      return { ...state, items: next };
    }
    case "CLEAR":
      return { items: {} };
    default:
      return state;
  }
}

function init() {
  try { return JSON.parse(localStorage.getItem("cart") || '{"items":{}}'); }
  catch { return { items: {} }; }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  useEffect(() => localStorage.setItem("cart", JSON.stringify(state)), [state]);

  const count    = useMemo(() => Object.values(state.items).reduce((s, it) => s + it.qty, 0), [state]);
  const subtotal = useMemo(() => Object.values(state.items)
                            .reduce((s, it) => s + it.product.price * it.qty, 0), [state]);

  return (
    <CartCtx.Provider value={{ state, dispatch, count, subtotal }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);
export const moneyVN = (n) => n.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
