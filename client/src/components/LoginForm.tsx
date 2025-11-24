import React, { useState, useContext } from "react";
import { authApi } from "../services/api";
import { AuthContext } from "../context/AuthContext";

interface Props {
  onClose?: () => void;
  // делаем setToken опциональным, чтобы TS не ругался если кто-то передаёт его (старый код)
  setToken?: (token: string) => void;
}

export default function LoginForm({ onClose, setToken }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Используем контекст, если он доступен
  const auth = useContext(AuthContext) as {
    login?: (token: string, role: string) => void;
  } | null;

  async function handleLogin() {
    try {
      setLoading(true);
      const data = await authApi.login(email, password); // { token, role }
      // Сначала используем метод из контекста (если есть)
      if (auth?.login) {
        auth.login(data.token, data.role);
      } else if (typeof setToken === "function") {
        // fallback — вызываем проп setToken если он передан
        setToken(data.token);
      } else {
        console.warn("No auth.login and no setToken provided — token is not stored");
      }

      if (onClose) onClose();
    } catch (err: any) {
      alert(err?.message ?? "Ошибка при входе");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-form">
      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div style={{ marginTop: 8 }}>
        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Вход..." : "Войти"}
        </button>
        {onClose && <button onClick={onClose} style={{ marginLeft: 8 }}>Отмена</button>}
      </div>
    </div>
  );
}

