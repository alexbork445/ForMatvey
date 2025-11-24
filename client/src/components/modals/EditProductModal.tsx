import React, { useEffect, useState } from "react";
import { productsApi } from "../../services/api";

interface Props {
  productId: number | null;
  isOpen: boolean;
  onUpdate: (id: number, data: any) => Promise<void> | void;
  onClose: () => void;
}

export default function EditProductModal({
  productId,
  isOpen,
  onUpdate,
  onClose
}: Props) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  // Загружаем данные, когда открываем модалку
  useEffect(() => {
    if (!isOpen || !productId) return;

    async function load() {
      try {
        const p = await productsApi.getOne(productId);
        setTitle(p.title ?? "");
        setPrice(String(p.price ?? ""));
        setDesc(p.description ?? "");
      } catch (e) {
        console.error(e);
      }
    }

    load();
  }, [isOpen, productId]);

  // ❗ МОДАЛКА НЕ ДОЛЖНА УДАЛЯТЬСЯ (return null)  
  // она просто скрывается стилем
  if (!productId) return null;

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        title,
        price: Number(price),
        description: desc
      };

      await onUpdate(productId, payload);

      onClose();
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      style={{ display: isOpen ? "flex" : "none" }}
    >
      <div className="modal">

        <div className="modal-header">
          <strong>Редактировать товар</strong>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="form">
          <input value={title} onChange={e => setTitle(e.target.value)} />
          <input value={price} onChange={e => setPrice(e.target.value)} />
          <textarea value={desc} onChange={e => setDesc(e.target.value)} />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button className="btn-ghost" onClick={onClose}>Отмена</button>

          <button className="btn" disabled={loading} onClick={handleSubmit}>
            {loading ? "Сохранение…" : "Сохранить"}
          </button>
        </div>
      </div>
    </div>
  );
}
