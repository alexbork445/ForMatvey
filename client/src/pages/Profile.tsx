import React, { useEffect, useState, useContext } from 'react';
import { cartApi } from '../services/cart';
import { AuthContext } from '../context/AuthContext';
export default function Profile(){
  const { token } = useContext(AuthContext);
  const [items,setItems]=useState<any[]>([]);
  const [error,setError]=useState<string|null>(null);
  useEffect(()=>{ if(token){ cartApi.getMyCart().then(setItems).catch((e:any)=>setError(e.message)); } },[token]);
  async function remove(id:number){ try{ await cartApi.remove(id); setItems(i=>i.filter(x=>x.id!==id)); } catch(e:any){ setError(e.message); } }
  return (<div style={{marginTop:16}} className="card">
    <h3>Профиль — Моя корзина</h3>
    {token ? <div>{items.length===0 ? <div className="muted">Корзина пуста</div> : <ul>{items.map(it=> <li key={it.id}><b>{it.product.title}</b> — {it.product.price}$ x {it.quantity} <button className="btn-ghost" onClick={()=>remove(it.id)}>Удалить</button></li>)}</ul>}</div> : <div className="muted">Войдите чтобы увидеть корзину</div>}
    {error && <div className="message">Ошибка: {error}</div>}
  </div>);
}
