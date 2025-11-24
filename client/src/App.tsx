import React from 'react';
import { AuthProvider } from './context/AuthContext';
import ProductsPage from './pages/Products';
import NavBar from './components/NavBar';
import Profile from './pages/Profile';
export default function App(){
  return (<AuthProvider>
    <div className="container">
      <NavBar />
      <Profile />
      <ProductsPage />
    </div>
  </AuthProvider>);
}
