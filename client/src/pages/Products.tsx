import React, { useEffect, useState, useContext } from "react";
import { productsApi } from "../services/api";
import { AuthContext } from "../context/AuthContext";

import CreateProductModal from "../components/modals/CreateProductModal";
import EditProductModal from "../components/modals/EditProductModal";

export default function ProductsPage() {
  const { token, role } = useContext(AuthContext);

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [createOpen, setCreateOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // загрузка списка
  async function load() {
    try {
      setLoading(true);
      const data = await productsApi.getAll();
      setProducts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // создание
  async function handleCreate(data: any) {
    if (!token) return alert("Нет токена (войдите)");

    const created = await productsApi.create(data, token);
    setProducts(p => [...p, created]);
  }

  // обновление
  async function handleUpdate(id: number, data: any) {
    if (!token) return alert("Нет токена");

    const updated = await productsApi.update(id, data, token);
    setProducts(p => p.map(item => (item.id === id ? updated : item)));
  }

  // удаление
  async function handleDelete(id: number) {
    if (!token) return alert("Нет токена");

    await productsApi.remove(id, token);
    setProducts(p => p.filter(x => x.id !== id));
  }

  return (
    <div className="products-page">

      <div className="header-row">
        <h2>Подбор матрасов</h2>

        {role === "admin" && (
          <button className="btn" onClick={() => setCreateOpen(true)}>
            Добавить матрас
          </button>
        )}
      </div>

      {loading ? (
        <div className="muted">Загрузка...</div>
      ) : (
        <div className="catalog-grid">
          {products.map(p => (
            <div className="product-card" key={p.id}>
              <h4>{p.title}</h4>
              <div className="muted">{p.category?.title}</div>

              <div className="price">{p.price} $</div>

              <button className="btn-small">В корзину</button>

              {role === "admin" && (
                <div className="admin-controls">
                  <button className="btn-ghost" onClick={() => setEditingId(p.id)}>
                    Ред.
                  </button>
                  <button
                    className="btn-ghost danger"
                    onClick={() => handleDelete(p.id)}
                  >
                    Удал.
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* модалка создания */}
      <CreateProductModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={handleCreate}
      />

      {/* модалка редактирования */}
      <EditProductModal
        isOpen={editingId !== null}
        productId={editingId}
        onClose={() => setEditingId(null)}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

