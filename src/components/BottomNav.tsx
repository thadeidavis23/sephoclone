import React from 'react';
import { Home, Grid, Search, User, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-sephora-white border-t border-medium-gray">
      <div className="flex justify-around items-center h-16">
        <Link to="/" className={`flex flex-col items-center ${isActive('/') ? 'text-sephora-black' : 'text-text-gray'}`}>
          <Home size={24} />
          <span className="text-xs mt-1">Home</span>
        </Link>
        <Link to="/categories" className={`flex flex-col items-center ${isActive('/categories') ? 'text-sephora-black' : 'text-text-gray'}`}>
          <Grid size={24} />
          <span className="text-xs mt-1">Categories</span>
        </Link>
        <Link to="/search" className={`flex flex-col items-center ${isActive('/search') ? 'text-sephora-black' : 'text-text-gray'}`}>
          <Search size={24} />
          <span className="text-xs mt-1">Search</span>
        </Link>
        <Link to="/account" className={`flex flex-col items-center ${isActive('/account') ? 'text-sephora-black' : 'text-text-gray'}`}>
          <User size={24} />
          <span className="text-xs mt-1">Account</span>
        </Link>
        <Link to="/cart" className={`flex flex-col items-center ${isActive('/cart') ? 'text-sephora-black' : 'text-text-gray'}`}>
          <div className="relative">
            <ShoppingBag size={24} />
            <span className="absolute -top-1 -right-1 bg-sephora-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </div>
          <span className="text-xs mt-1">Cart</span>
        </Link>
      </div>
    </nav>
  );
};

export default BottomNav;