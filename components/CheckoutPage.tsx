
import React from 'react';
import { useState, useEffect } from 'react';
import { useShopContext } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import type { Order, PaymentMethod } from '../types';

interface CheckoutPageProps {
  onPlaceOrder: (order: Order) => void;
  onCancel: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onPlaceOrder, onCancel }) => {
  const { cart, placeOrder } = useShopContext();
  const { currentUser } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<1 | 2>(1); // 1: Shipping, 2: Payment
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });
  
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit Card');
  // Mock payment form state
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');

  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({ ...prev, name: currentUser.email.split('@')[0] }));
    }
  }, [currentUser]);

  const totalPrice = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone) {
        alert('Please fill in all shipping details.');
        return;
    }
    setStep(2);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Basic Mock Validation
    if (paymentMethod === 'Credit Card' && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)) {
        alert("Please enter valid card details.");
        return;
    }
    if (paymentMethod === 'UPI' && !upiId) {
        alert("Please enter a valid UPI ID.");
        return;
    }
    
    setIsProcessing(true);
    try {
      const newOrder = await placeOrder(formData, paymentMethod);
      onPlaceOrder(newOrder);
    } catch (error) {
      console.error("Failed to place order:", error);
      alert("There was an issue placing your order. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">Checkout</h1>
        
        {/* Progress Indicator */}
        <div className="max-w-3xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-4">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-red-600 text-white' : 'bg-gray-300'} font-bold`}>1</div>
                <span className={step >= 1 ? 'text-gray-800 font-medium' : 'text-gray-500'}>Shipping</span>
                <div className="w-16 h-1 bg-gray-300">
                    <div className={`h-full bg-red-600 transition-all ${step === 2 ? 'w-full' : 'w-0'}`}></div>
                </div>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-red-600 text-white' : 'bg-gray-300'} font-bold`}>2</div>
                <span className={step >= 2 ? 'text-gray-800 font-medium' : 'text-gray-500'}>Payment</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Main Form Section */}
          <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-md">
            {step === 1 ? (
                <form id="shipping-form" onSubmit={handleNextStep} className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Shipping Details</h2>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500" />
                    </div>
                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                        <textarea name="address" id="address" rows={3} value={formData.address} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"></textarea>
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500" />
                    </div>
                </form>
            ) : (
                <form id="payment-form" onSubmit={handleFinalSubmit} className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-gray-800">Payment Method</h2>
                        <button type="button" onClick={() => setStep(1)} className="text-sm text-red-600 hover:underline">Change Shipping</button>
                    </div>
                    
                    <div className="space-y-4">
                        {/* Credit Card Option */}
                        <div className={`border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === 'Credit Card' ? 'border-red-600 bg-red-50' : 'border-gray-200'}`} onClick={() => setPaymentMethod('Credit Card')}>
                            <div className="flex items-center">
                                <input type="radio" name="payment" checked={paymentMethod === 'Credit Card'} onChange={() => setPaymentMethod('Credit Card')} className="h-4 w-4 text-red-600 focus:ring-red-500" />
                                <span className="ml-3 font-medium text-gray-900">Credit / Debit Card</span>
                            </div>
                            {paymentMethod === 'Credit Card' && (
                                <div className="mt-4 pl-7 grid grid-cols-2 gap-4" onClick={e => e.stopPropagation()}>
                                    <div className="col-span-2">
                                        <input type="text" placeholder="Card Number" value={cardDetails.number} onChange={e => setCardDetails({...cardDetails, number: e.target.value})} className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm" maxLength={16} />
                                    </div>
                                    <div>
                                        <input type="text" placeholder="MM/YY" value={cardDetails.expiry} onChange={e => setCardDetails({...cardDetails, expiry: e.target.value})} className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm" maxLength={5} />
                                    </div>
                                    <div>
                                        <input type="password" placeholder="CVV" value={cardDetails.cvv} onChange={e => setCardDetails({...cardDetails, cvv: e.target.value})} className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm" maxLength={3} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* UPI Option */}
                        <div className={`border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === 'UPI' ? 'border-red-600 bg-red-50' : 'border-gray-200'}`} onClick={() => setPaymentMethod('UPI')}>
                            <div className="flex items-center">
                                <input type="radio" name="payment" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} className="h-4 w-4 text-red-600 focus:ring-red-500" />
                                <span className="ml-3 font-medium text-gray-900">UPI (Google Pay, PhonePe)</span>
                            </div>
                            {paymentMethod === 'UPI' && (
                                <div className="mt-4 pl-7" onClick={e => e.stopPropagation()}>
                                     <input type="text" placeholder="Enter UPI ID (e.g. user@okaxis)" value={upiId} onChange={e => setUpiId(e.target.value)} className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
                                </div>
                            )}
                        </div>

                        {/* COD Option */}
                        <div className={`border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === 'COD' ? 'border-red-600 bg-red-50' : 'border-gray-200'}`} onClick={() => setPaymentMethod('COD')}>
                            <div className="flex items-center">
                                <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="h-4 w-4 text-red-600 focus:ring-red-500" />
                                <span className="ml-3 font-medium text-gray-900">Cash on Delivery</span>
                            </div>
                        </div>
                    </div>
                </form>
            )}
          </div>

          {/* Order Summary Section */}
          <div className="md:col-span-1 bg-white p-8 rounded-lg shadow-md h-fit sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2 mb-6">
              {cart.map(item => (
                <div key={item.product.id} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium text-gray-700">{item.product.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold text-gray-900 pt-2">
                <p>Total</p>
                <p>₹{totalPrice.toFixed(2)}</p>
              </div>
            </div>

            {step === 1 ? (
                 <button
                    onClick={handleNextStep} // Trigger form logic manually or via form id
                    form="shipping-form"
                    className="mt-8 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                    Continue to Payment
                </button>
            ) : (
                 <button
                    onClick={handleFinalSubmit}
                    form="payment-form"
                    disabled={isProcessing}
                    className="mt-8 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400 disabled:cursor-not-allowed"
                >
                    {isProcessing ? 'Processing...' : `Pay ₹${totalPrice.toFixed(2)}`}
                </button>
            )}

            <button
              type="button"
              onClick={onCancel}
              disabled={isProcessing}
              className="mt-4 w-full flex justify-center py-2 px-4 text-sm font-medium text-gray-500 hover:text-gray-800 focus:outline-none"
            >
              Cancel Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
