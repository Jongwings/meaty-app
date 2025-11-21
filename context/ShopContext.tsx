
import React, { useState, createContext, useContext, ReactNode, useEffect } from 'react';
import type { Product, CartItem, ShopContextType, LandingPageContent, Category, Order, CustomerDetails, OrderStatus, PaymentMethod } from '../types';
import * as api from '../services/apiService';
import { useAuth } from './AuthContext';

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const emptyLandingContent: LandingPageContent = {
  heroTitle: '',
  heroSubtitle: '',
  featuredProductIds: [],
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [landingPageContent, setLandingPageContent] = useState<LandingPageContent>(emptyLandingContent);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setIsLoading(true);
        // Admin view fetches all orders, customer view fetches their own.
        const ordersUserId = window.location.hash === '#/admin' ? undefined : currentUser?.id;
        
        const [productsData, categoriesData, landingContentData, ordersData] = await Promise.all([
          api.fetchProducts(),
          api.fetchCategories(),
          api.fetchLandingPageContent(),
          api.fetchOrders(ordersUserId),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
        setLandingPageContent(landingContentData);
        setOrders(ordersData);
      } catch (error) {
        console.error("Failed to load initial data", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, [currentUser]); // Reload data when user logs in/out

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter((item) => item.product.id !== productId);
    });
  };

  const clearCart = () => {
    setCart([]);
  };
  
  const updateLandingPageContent = async (newContent: LandingPageContent) => {
    const updatedContent = await api.saveLandingPageContent(newContent);
    setLandingPageContent(updatedContent);
  };

  const addProduct = async (newProductData: Omit<Product, 'id'>) => {
    const newProduct = await api.addProduct(newProductData);
    setProducts(prevProducts => [...prevProducts, newProduct]);
  };

  const updateProduct = async (updatedProduct: Product) => {
    const savedProduct = await api.updateProduct(updatedProduct);
    setProducts(prevProducts => 
      prevProducts.map(p => p.id === savedProduct.id ? savedProduct : p)
    );
  };

  const deleteProduct = async (productId: number) => {
    await api.deleteProduct(productId);
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
  };
  
  const placeOrder = async (customerDetails: CustomerDetails, paymentMethod: PaymentMethod): Promise<Order> => {
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const userId = currentUser ? currentUser.id : null;
    const newOrder = await api.createOrder(customerDetails, cart, total, userId, paymentMethod);
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const updatedOrder = await api.updateOrderStatus(orderId, status);
    setOrders(prevOrders => 
      prevOrders.map(o => o.id === updatedOrder.id ? updatedOrder : o)
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-600 mb-4 animate-pulse">Meaty</h1>
          <p className="text-xl text-gray-700">Loading fresh cuts for you...</p>
        </div>
      </div>
    );
  }

  const value: ShopContextType = {
    products,
    categories,
    cart,
    orders,
    landingPageContent,
    isLoading,
    addToCart,
    removeFromCart,
    clearCart,
    updateLandingPageContent,
    addProduct,
    updateProduct,
    deleteProduct,
    placeOrder,
    updateOrderStatus
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShopContext = (): ShopContextType => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShopContext must be used within a ShopProvider');
  }
  return context;
};
