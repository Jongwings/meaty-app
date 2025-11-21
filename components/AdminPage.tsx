
import React, { useState, useEffect } from 'react';
import { useShopContext } from '../context/ShopContext';
import type { LandingPageContent, Product, Order, OrderStatus } from '../types';
import { ProductEditModal } from './ProductEditModal';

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

export const AdminPage: React.FC = () => {
  const { 
    landingPageContent, 
    updateLandingPageContent, 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct,
    orders,
    updateOrderStatus
  } = useShopContext();

  const [formData, setFormData] = useState<LandingPageContent>(landingPageContent);
  const [notification, setNotification] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    setFormData(landingPageContent);
  }, [landingPageContent]);

  const handleLandingPageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  const handleLandingPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ids = formData.featuredProductIds.toString().split(',').map(id => parseInt(id.trim(), 10)).filter(id => !isNaN(id));
    const validIds = ids.filter(id => products.some(p => p.id === id));
    
    if (validIds.length !== ids.length) {
        alert('Some product IDs are invalid and have been removed.');
    }

    const newContent = {
        ...formData,
        featuredProductIds: validIds,
    };
    
    updateLandingPageContent(newContent);
    setNotification('Landing page content updated successfully!');
    setTimeout(() => setNotification(''), 3000);
  };

  const handleOpenModalForEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };
  
  const handleOpenModalForAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSaveProduct = (productData: Product | Omit<Product, 'id'>) => {
    if ('id' in productData) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    handleCloseModal();
  };
  
  const handleDeleteProduct = (productId: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
        deleteProduct(productId);
    }
  };

  const handlePrintOrder = (order: Order) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice #${order.id}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @media print {
              body { -webkit-print-color-adjust: exact; }
            }
          </style>
        </head>
        <body class="bg-white p-8 font-sans">
          <div class="max-w-2xl mx-auto border border-gray-200 p-8">
            <!-- Header -->
            <div class="flex justify-between items-start mb-8 border-b pb-8">
               <div>
                  <h1 class="text-3xl font-bold text-red-600 uppercase tracking-wider">Meaty</h1>
                  <p class="text-sm text-gray-500 mt-1">Fresh Meats Delivered</p>
                  <p class="text-xs text-gray-400">123 Butcher Street, Food City, 560001</p>
               </div>
               <div class="text-right">
                  <h2 class="text-xl font-semibold text-gray-700">INVOICE</h2>
                  <p class="text-sm text-gray-600">#${order.id}</p>
                  <p class="text-sm text-gray-600">${new Date(order.orderDate).toLocaleDateString()}</p>
               </div>
            </div>

            <!-- Bill To & Payment -->
            <div class="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h3 class="text-xs font-bold text-gray-400 uppercase mb-2">Bill To</h3>
                <p class="font-bold text-gray-800">${order.customer.name}</p>
                <p class="text-sm text-gray-600 whitespace-pre-line">${order.customer.address}</p>
                <p class="text-sm text-gray-600 mt-1">Ph: ${order.customer.phone}</p>
              </div>
               <div class="text-right">
                <h3 class="text-xs font-bold text-gray-400 uppercase mb-2">Payment Details</h3>
                <p class="text-sm text-gray-600">Method: <span class="font-semibold">${order.paymentMethod}</span></p>
                <p class="text-sm text-gray-600">Status: <span class="font-semibold ${order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-600'}">${order.paymentStatus}</span></p>
              </div>
            </div>

            <!-- Items -->
            <table class="w-full text-left mb-8">
              <thead>
                <tr class="border-b-2 border-gray-200 text-xs font-semibold text-gray-500 uppercase">
                  <th class="pb-3">Item</th>
                  <th class="pb-3 text-center">Qty</th>
                  <th class="pb-3 text-right">Price</th>
                  <th class="pb-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody class="text-sm">
                ${order.items.map(item => `
                  <tr class="border-b border-gray-100">
                    <td class="py-4">
                      <p class="font-semibold text-gray-800">${item.product.name}</p>
                      <p class="text-xs text-gray-500">${item.product.weight}</p>
                    </td>
                    <td class="py-4 text-center">${item.quantity}</td>
                    <td class="py-4 text-right">₹${item.product.price}</td>
                    <td class="py-4 text-right font-medium">₹${(item.product.price * item.quantity).toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <!-- Totals -->
            <div class="flex justify-end mb-8">
              <div class="w-1/2">
                 <div class="flex justify-between py-2 border-b">
                    <span class="text-gray-600">Subtotal</span>
                    <span class="font-medium">₹${order.total.toFixed(2)}</span>
                 </div>
                 <div class="flex justify-between py-2 border-b">
                    <span class="text-gray-600">Delivery</span>
                    <span class="text-green-600">Free</span>
                 </div>
                 <div class="flex justify-between py-4">
                    <span class="text-xl font-bold text-gray-800">Total</span>
                    <span class="text-xl font-bold text-gray-800">₹${order.total.toFixed(2)}</span>
                 </div>
              </div>
            </div>
            
            <div class="text-center text-xs text-gray-400 mt-12">
               <p>Thank you for shopping with Meaty!</p>
            </div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };


  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
        
          {/* Order Management */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Order Management</h1>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {orders.length > 0 ? orders.map(order => (
                <div key={order.id} className={`p-4 border rounded-md ${order.status === 'Pending' ? 'bg-yellow-50 border-yellow-200' : 'bg-white'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-bold text-gray-800">#{order.id}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${order.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>
                            {order.paymentStatus} ({order.paymentMethod})
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">Customer: {order.customer.name}</p>
                      <p className="text-sm text-gray-600">Date: {new Date(order.orderDate).toLocaleString()}</p>
                    </div>
                    <div className="text-right flex flex-row sm:flex-col justify-between items-end">
                       <p className="font-bold text-lg text-red-600">₹{order.total.toFixed(2)}</p>
                       <div className="mt-2">
                           <OrderStatusBadge status={order.status} />
                       </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-3">
                     <div className="flex items-center">
                        <button 
                            onClick={() => handlePrintOrder(order)}
                            className="flex items-center text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-md transition-colors text-sm font-medium"
                            title="Print Invoice"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                            </svg>
                            Print Invoice
                        </button>
                     </div>
                     <div className="flex items-center space-x-2">
                        <label className="text-sm text-gray-600 mr-2">Update Status:</label>
                        <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className="block w-36 sm:w-40 pl-3 pr-8 py-1 text-sm border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 rounded-md"
                        >
                            <option>Pending</option>
                            <option>Processing</option>
                            <option>Shipped</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </select>
                     </div>
                  </div>
                </div>
              )) : (
                <p className="text-center text-gray-500">No orders yet.</p>
              )}
            </div>
          </div>
          
          {/* Product Management */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>
                <button onClick={handleOpenModalForAdd} className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-semibold">
                    Add New Product
                </button>
            </div>
            <div className="space-y-4">
                {products.map(product => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-md">
                        <div className="flex items-center space-x-4">
                            <img src={product.imageUrl} alt={product.name} className="w-16 h-16 rounded-md object-cover" />
                            <div>
                                <p className="font-bold">{product.name}</p>
                                <p className="text-sm text-gray-600">₹{product.price}</p>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={() => handleOpenModalForEdit(product)} className="text-sm bg-blue-500 text-white py-1 px-3 rounded-md hover:bg-blue-600">Edit</button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="text-sm bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
          </div>

          {/* Landing Page Editor */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Landing Page Editor</h1>
            {notification && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                <span className="block sm:inline">{notification}</span>
              </div>
            )}
            <form onSubmit={handleLandingPageSubmit} className="space-y-6">
              <div>
                <label htmlFor="heroTitle" className="block text-sm font-medium text-gray-700">Hero Title</label>
                <input type="text" name="heroTitle" id="heroTitle" value={formData.heroTitle} onChange={handleLandingPageChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label htmlFor="heroSubtitle" className="block text-sm font-medium text-gray-700">Hero Subtitle</label>
                <textarea name="heroSubtitle" id="heroSubtitle" rows={3} value={formData.heroSubtitle} onChange={handleLandingPageChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label htmlFor="featuredProductIds" className="block text-sm font-medium text-gray-700">Featured Product IDs (comma-separated)</label>
                <input type="text" name="featuredProductIds" id="featuredProductIds" value={formData.featuredProductIds.join(', ')} onChange={(e) => setFormData(prev => ({...prev, featuredProductIds: e.target.value.split(',').map(s => Number(s.trim()))}))} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500" />
                <p className="mt-2 text-xs text-gray-500">Available IDs: {products.map(p => p.id).join(', ')}</p>
              </div>
              <div>
                <button type="submit" className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">Save Landing Page Changes</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <ProductEditModal 
            product={editingProduct} 
            onClose={handleCloseModal} 
            onSave={handleSaveProduct}
        />
      )}
    </div>
  );
};
