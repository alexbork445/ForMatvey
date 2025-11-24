import { API_BASE } from "../config";

export {};

function getAuthHeaders() {
  const t = localStorage.getItem("token");
  return t ? { Authorization: `Bearer ${t}` } : {};
}

async function handleResponse(res: Response) {
  const text = await res.text();
  let body = null;

  try {
    body = text ? JSON.parse(text) : null;
  } catch (e) {
    console.warn("JSON parse error", e);
  }

  if (!res.ok) {
    throw new Error(body?.message || "Ошибка запроса");
  }

  return body;
}

export const cartApi = {
  addToCart: async (product_id: number, quantity: number) =>
    handleResponse(
      await fetch(`${API_BASE}/api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ product_id, quantity }),
      })
    ),

  getMyCart: async () =>
    handleResponse(
      await fetch(`${API_BASE}/api/cart/my`, {
        headers: {
          ...getAuthHeaders(),
        },
      })
    ),

  // 🔥 ДОБАВЛЕНО
  remove: async (id: number) =>
    handleResponse(
      await fetch(`${API_BASE}/api/cart/${id}`, {
        method: "DELETE",
        headers: {
          ...getAuthHeaders(),
        },
      })
    ),
};
