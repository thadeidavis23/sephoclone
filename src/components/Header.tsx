import React from 'react';
import { Search, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-sephora-white border-b border-medium-gray h-14 flex items-center justify-between px-4">
      <Link to="/" className="text-xl font-bold">
        SEPHORA
      </Link>
      <div className="flex items-center space-x-4">
        <Link to="/search">
          <Search size={24} />
        </Link>
        <Link to="/cart" className="relative">
          <ShoppingBag size={24} />
          <span className="absolute -top-1 -right-1 bg-sephora-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;