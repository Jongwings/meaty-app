import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useShopContext } from '../context/ShopContext';
import type { OrderStatus } from '../types';

const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
    const colorClasses = {
        Pending: 'bg-yellow-100 text-yellow-800',
        Processing: 'bg-blue-100 text-blue-800',
        Shipped: 'bg-indigo-100 text-indigo-800',
        Completed: 'bg-green-100 text-green-800',
        Cancelled: 'bg-red-100 text-red-800',
    };
    return (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClasses[status]}`}>
            {status}
        </span>
    );
};

export const AccountPage: React.FC<{ onReturnHome: () => void; }> = ({ onReturnHome }) => {
  const { currentUser } = useAuth();
  const { orders } = useShopContext();

  if (!currentUser) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-4">
            <h1 className="text-4xl font-extrabold text-gray-800">Please log in to view this page.</h1>
            <button onClick={onReturnHome} className="mt-8 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700">
                Return to Home
            </button>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h1 className="text-2xl font-bold text-gray-800">My Account</h1>
            <p className="mt-2 text-gray-600">Welcome back, <span className="font-semibold text-red-600">{currentUser.email}</span>!</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Order History</h2>
            <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
              {orders.length > 0 ? orders.map(order => (
                <div key={order.id} className="p-4 border rounded-md bg-gray-50">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                    <div className="mb-4 sm:mb-0">
                      <p className="font-bold text-gray-800">Order ID: {order.id}</p>
                      <p className="text-sm text-gray-600">Date: {new Date(order.orderDate).toLocaleString()}</p>
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <div className="text-left sm:text-right w-full sm:w-auto">
                       <p className="font-bold text-lg text-red-600">₹{order.total.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="mt-4 border-t pt-4">
                    <h4 className="font-semibold mb-2">Items:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700">
                        {order.items.map(item => (
                            <li key={item.product.id}>{item.product.name} (x{item.quantity})</li>
                        ))}
                    </ul>
                  </div>
                </div>
              )) : (
                <p className="text-center text-gray-500 py-8">You haven't placed any orders yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
