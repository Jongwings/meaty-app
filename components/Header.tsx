import React from 'react';
import type { View } from '../App';
import { useShopContext } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  setShowCart: (show: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, setShowCart }) => {
  const { cart } = useShopContext();
  const { currentUser, logout } = useAuth();
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);
  const isActionBlocked = currentView === 'checkout' || currentView === 'login' || currentView === 'account';

  const handleLogout = () => {
    logout();
    setCurrentView('customer');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
               <h1 className="text-3xl font-bold text-red-600 cursor-pointer" onClick={() => !isActionBlocked && setCurrentView('customer')}>Meaty</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <button 
                  onClick={() => setCurrentView('account')}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${isActionBlocked ? 'cursor-not-allowed opacity-50' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                  disabled={isActionBlocked}
                >
                  My Account
                </button>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 bg-red-600 text-white hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                 <button 
                  onClick={() => setCurrentView('login')}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${isActionBlocked ? 'cursor-not-allowed opacity-50' : 'bg-red-600 text-white hover:bg-red-700'}`}
                  disabled={isActionBlocked}
                >
                  Login
                </button>
              </>
            )}
            <button 
              onClick={() => setShowCart(true)} 
              disabled={isActionBlocked}
              className="relative p-2 text-gray-600 hover:text-red-600 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};