import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { cartApi } from "../services/cart";

interface Props {
  // основной ожидаемый набор
  p?: any;
  onEdit?: (p: any) => void;
  onDelete?: (p: any) => void;
  // альтернативные имена, которые могли использоваться в проекте
  product?: any;
  onEditItem?: (p: any) => void;
  onRemove?: (p: any) => void;
  // React key иногда проверяется — добавим опционально
  key?: React.Key;
  [k: string]: any; // допускаем дополнительные пропсы (глушим TS)
}

export default function ProductCard(props: Props) {
  const { role } = useContext(AuthContext);

  // разрешить оба имени: p или product
  const item = props.p ?? props.product;
  const onEdit = props.onEdit ?? props.onEditItem;
  const onDelete = props.onDelete ?? props.onRemove;

  if (!item) return null;

  async function addToCart() {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Войдите чтобы добавить в корзину");
      await cartApi.addToCart(item.id, 1);
      alert("Добавлено в корзину");
    } catch (e: any) {
      alert("Ошибка: " + (e?.message ?? e));
    }
  }

  return (
    <div className="card">
      <div className="title">{item.title}</div>
      <div className="muted">{item.Category ? item.Category.name : "—"}</div>
      <div style={{ marginTop: 8 }}>{item.description}</div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <div>
          <div className="price">{item.price} $</div>
          <div className="muted">Размер: {item.width || "-"}x{item.length || "-"} см</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button className="btn" onClick={addToCart}>В корзину</button>

          {role === "admin" && (
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-ghost" onClick={() => onEdit?.(item)}>Ред.</button>
              <button className="btn-ghost" onClick={() => onDelete?.(item)}>Удал.</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
