
import React from 'react';
import { useShopContext } from '../context/ShopContext';

interface CartProps {
  showCart: boolean;
  setShowCart: (show: boolean) => void;
  onProceedToCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ showCart, setShowCart, onProceedToCheckout }) => {
  const { cart, removeFromCart, clearCart, addToCart } = useShopContext();
  const totalPrice = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${showCart ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setShowCart(false)}></div>
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl z-50 transform transition-transform ${showCart ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-xl font-bold text-gray-800">Your Cart</h2>
            <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {cart.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-4">
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.product.id} className="flex items-center space-x-4">
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-20 h-20 rounded-md object-cover" />
                    <div className="flex-grow">
                      <h3 className="text-md font-semibold text-gray-800">{item.product.name}</h3>
                      <p className="text-sm text-gray-500">₹{item.product.price}</p>
                      <div className="flex items-center mt-2">
                          <button onClick={() => removeFromCart(item.product.id)} className="px-2 py-1 border rounded-l-md">-</button>
                          <span className="px-3 py-1 border-t border-b">{item.quantity}</span>
                          <button onClick={() => addToCart(item.product)} className="px-2 py-1 border rounded-r-md">+</button>
                      </div>
                    </div>
                    <p className="font-bold">₹{item.product.price * item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {cart.length > 0 && (
            <div className="p-4 border-t">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Subtotal</span>
                <span className="text-xl font-bold">₹{totalPrice.toFixed(2)}</span>
              </div>
              <button onClick={onProceedToCheckout} className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 font-bold">Proceed to Checkout</button>
              <button onClick={clearCart} className="w-full mt-2 text-sm text-gray-500 hover:text-red-600">Clear Cart</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
