import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { UserProvider } from './contexts/UserContext';

function App() {
  return (
    <Router>
      <UserProvider>
        <CartProvider>
          <WishlistProvider>
            <div className="min-h-screen bg-gray-100">
              <Header />
              <main className="pt-14 pb-16">
                <Routes>
                  <Route path="/" element={<Home />} />
                  {/* Add more routes as we create the pages */}
                </Routes>
              </main>
              <BottomNav />
            </div>
          </WishlistProvider>
        </CartProvider>
      </UserProvider>
    </Router>
  );
}

export default App;
