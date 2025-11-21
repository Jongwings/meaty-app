
import React from 'react';
import type { Order } from '../types';

interface OrderConfirmationPageProps {
  order: Order | null;
  onReturnHome: () => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ order, onReturnHome }) => {
  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-4">
        <h1 className="text-4xl font-extrabold text-gray-800">No order details found.</h1>
        <button onClick={onReturnHome} className="mt-8 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700">
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">Order Placed Successfully!</h1>
          <p className="mt-2 text-md text-gray-500">Thank you for your purchase.</p>
        </div>

        {/* Receipt Card (View Only) */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-8">
          {/* Receipt Header */}
          <div className="bg-gray-50 p-6 border-b">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-red-600 uppercase tracking-wider">Meaty</h2>
                    <p className="text-sm text-gray-500 mt-1">Fresh Meats Delivered</p>
                </div>
                <div className="text-right">
                    <h3 className="text-lg font-semibold text-gray-700">INVOICE</h3>
                    <p className="text-sm text-gray-600">Order #: <span className="font-mono">{order.id}</span></p>
                    <p className="text-sm text-gray-600">Date: {new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
            </div>
          </div>

          {/* Customer & Payment Info */}
          <div className="p-6 grid grid-cols-2 gap-8 border-b">
            <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Bill To</h4>
                <p className="font-bold text-gray-800">{order.customer.name}</p>
                <p className="text-sm text-gray-600 whitespace-pre-line">{order.customer.address}</p>
                <p className="text-sm text-gray-600 mt-1">Ph: {order.customer.phone}</p>
            </div>
            <div className="text-right">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Payment Details</h4>
                <p className="text-sm text-gray-600">Method: <span className="font-semibold">{order.paymentMethod}</span></p>
                <p className="text-sm text-gray-600">Status: <span className={`font-semibold ${order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-yellow-600'}`}>{order.paymentStatus}</span></p>
            </div>
          </div>

          {/* Order Items Table */}
          <div className="p-6">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b-2 border-gray-200 text-xs font-semibold text-gray-500 uppercase">
                        <th className="pb-3">Item</th>
                        <th className="pb-3 text-center">Qty</th>
                        <th className="pb-3 text-right">Price</th>
                        <th className="pb-3 text-right">Total</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {order.items.map(item => (
                        <tr key={item.product.id} className="border-b border-gray-100">
                            <td className="py-4">
                                <p className="font-semibold text-gray-800">{item.product.name}</p>
                                <p className="text-xs text-gray-500">{item.product.weight}</p>
                            </td>
                            <td className="py-4 text-center">{item.quantity}</td>
                            <td className="py-4 text-right">₹{item.product.price}</td>
                            <td className="py-4 text-right font-medium">₹{(item.product.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="bg-gray-50 p-6">
             <div className="flex flex-col items-end space-y-2">
                <div className="flex justify-between w-full sm:w-1/2 text-gray-600">
                    <span>Subtotal:</span>
                    <span>₹{order.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-full sm:w-1/2 text-gray-600">
                    <span>Delivery:</span>
                    <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between w-full sm:w-1/2 text-xl font-bold text-gray-800 border-t border-gray-300 pt-2 mt-2">
                    <span>Grand Total:</span>
                    <span>₹{order.total.toFixed(2)}</span>
                </div>
             </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center">
          <button onClick={onReturnHome} className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 shadow-md transition-colors duration-200">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
