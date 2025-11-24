import React, { createContext, useState, useEffect } from 'react';
export const AuthContext = createContext<any>({ token:null, role:null, login:()=>{}, logout:()=>{} });

export const AuthProvider = ({children}:{children:any})=>{
  const [token, setToken] = useState<string | null>(()=> localStorage.getItem('token'));
  const [role, setRole] = useState<string|null>(()=> localStorage.getItem('role'));
  useEffect(()=>{ if(token){ localStorage.setItem('token', token); } else localStorage.removeItem('token'); }, [token]);
  useEffect(()=>{ if(role){ localStorage.setItem('role', role); } else localStorage.removeItem('role'); }, [role]);
  function login(tokenStr:string, roleStr:string){ setToken(tokenStr); setRole(roleStr); }
  function logout(){ setToken(null); setRole(null); }
  return <AuthContext.Provider value={{ token, role, login, logout }}>{children}</AuthContext.Provider>
}
