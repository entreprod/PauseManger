import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { OrdersProvider } from './context/OrdersContext';
import { RestaurantsProvider } from './context/RestaurantsContext';
import Navbar from './components/Navbar';
import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Restaurant from './pages/Restaurant';
import RestaurantDetails from './pages/RestaurantDetails';
import './styles/App.css';
import './styles/auth-orders.css';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <OrdersProvider>
                <RestaurantsProvider>
                  <Router>
                    <Navbar />
                    <LoginModal />
                    <main className="app">
                      <Routes>
                        <Route path="/" element={<Home key="home" />} />
                        <Route path="/favoris" element={<Home key="favoris" initialFavOnly />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/commandes" element={<Orders />} />
                        <Route path="/restaurant/:id" element={<Restaurant />} />
                        <Route path="/restaurant/:id/menu" element={<RestaurantDetails />} />
                      </Routes>
                    </main>
                  </Router>
                </RestaurantsProvider>
              </OrdersProvider>
            </FavoritesProvider>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
