import React, { useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: any) => Promise<void> | void;
}

export default function CreateProductModal({ isOpen, onClose, onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await onCreate({
        title,
        price: Number(price),
        description: desc,
      });
      onClose();
    } catch (e) {
      console.error(e);
      alert("Ошибка");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Создать товар</h3>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Название" />
        <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Цена" />
        <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Описание" />

        <div className="modal-actions">
          <button onClick={onClose}>Отмена</button>
          <button onClick={handleSubmit} disabled={loading}>
            {loading ? "..." : "Создать"}
          </button>
        </div>
      </div>
    </div>
  );
}




