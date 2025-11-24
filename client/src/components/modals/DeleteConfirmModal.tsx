import React from "react";

interface Props {
  product?: any;
  productId?: number | null;
  onDelete?: (id: number) => Promise<void> | void;
  onDeleted?: () => Promise<void> | void;
  onClose: () => void;
  isOpen?: boolean;
  [k: string]: any;
}

export default function DeleteConfirmModal(props: Props) {
  const { product, productId, onDelete, onDeleted, onClose } = props;
  const id = productId ?? product?.id;
  const isOpen = props.isOpen ?? Boolean(id);
  if (!isOpen || !id) return null;

  const handle = async () => {
    try {
      if (onDelete) await onDelete(id);
      if (onDeleted) await onDeleted();
      onClose();
    } catch (e) {
      console.error(e);
      alert("Ошибка при удалении");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <strong>Удалить товар?</strong>
          <button onClick={onClose}>✕</button>
        </div>

        <div>Вы действительно хотите удалить {product?.title ?? "товар"}?</div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
          <button className="btn-ghost" onClick={onClose}>Отмена</button>
          <button className="btn" onClick={handle}>Удалить</button>
        </div>
      </div>
    </div>
  );
}

