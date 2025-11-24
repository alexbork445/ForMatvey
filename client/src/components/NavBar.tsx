import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import LoginForm from './LoginForm';
export default function NavBar(){
  const { token, role, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  return (<div className="navbar">
    <div className="brand">Матрасы — Уют & Сон</div>
    <div style={{display:'flex',gap:10,alignItems:'center'}}>
      <input className="search" placeholder="Поиск матрасов..." />
      {token ? <><div className="muted">Роль: {role}</div><button className="btn-ghost" onClick={logout}>Выйти</button></> : <button className="btn" onClick={()=>setOpen(s=>!s)}>Войти</button>}
    </div>
    {open && <LoginForm onClose={()=>setOpen(false)} />}
  </div>);
}
