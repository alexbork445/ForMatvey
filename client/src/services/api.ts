const API_URL = "http://localhost:4000/api";

export const authApi = {
  async login(email: string, password: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error("Login failed");
    return res.json();
  }
};

export const productsApi = {
  async getAll() {
    const res = await fetch(`${API_URL}/products`);
    return res.json();
  },

  async getOne(id: number) {
    const res = await fetch(`${API_URL}/products/${id}`);
    return res.json();
  },

  async create(data: any, token: string) {
    const res = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async update(id: number, data: any, token: string) {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async remove(id: number, token: string) {
    return fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
  }
};

