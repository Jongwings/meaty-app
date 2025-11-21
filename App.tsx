
import React from 'react';
import { useState, useEffect } from 'react';
import { ShopProvider } from './context/ShopContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { CheckoutPage } from './components/CheckoutPage';
import { OrderConfirmationPage } from './components/OrderConfirmationPage';
import { ProductListPage } from './components/ProductListPage';
import { AdminHeader } from './components/AdminHeader';
import { AdminPage } from './components/AdminPage';
import { LoginPage } from './components/LoginPage';
import { AccountPage } from './components/AccountPage';
import { AdminLogin } from './components/AdminLogin';
import type { Order } from './types';

export type View = 'customer' | 'checkout' | 'orderConfirmation' | 'login' | 'account';

const CustomerApp: React.FC = () => {
  const { currentUser } = useAuth();
  const [currentView, setCurrentView] = useState<View>('customer');
  const [showCart, setShowCart] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);
  // Track where the user wanted to go before being intercepted by login
  const [pendingView, setPendingView] = useState<View | null>(null);

  const handleProceedToCheckout = () => {
    setShowCart(false);
    if (!currentUser) {
        // Remember user wanted to checkout, then send to login
        setPendingView('checkout');
        setCurrentView('login');
    } else {
        setCurrentView('checkout');
    }
  };

  const handlePlaceOrder = (order: Order) => {
    setLatestOrder(order);
    setCurrentView('orderConfirmation');
  };
  
  const handleReturnHome = () => {
    setCurrentView('customer');
    setSelectedCategoryId(null);
    setLatestOrder(null);
    setPendingView(null);
  };

  const handleSelectCategory = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
  };
  
  const handleSetCurrentView = (view: View) => {
    setSelectedCategoryId(null);
    setPendingView(null); // Clear pending intent if user manually navigates elsewhere
    setCurrentView(view);
  };

  const handleLoginSuccess = () => {
    if (pendingView) {
        setCurrentView(pendingView);
        setPendingView(null);
    } else {
        setCurrentView('customer');
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedCategoryId]);

  const renderContent = () => {
    switch(currentView) {
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'account':
        return <AccountPage onReturnHome={handleReturnHome} />;
      case 'checkout':
        return <CheckoutPage onPlaceOrder={handlePlaceOrder} onCancel={handleReturnHome} />;
      case 'orderConfirmation':
        return <OrderConfirmationPage order={latestOrder} onReturnHome={handleReturnHome} />;
      case 'customer':
      default:
        if (selectedCategoryId) {
          return <ProductListPage categoryId={selectedCategoryId} onReturnToHome={() => setSelectedCategoryId(null)} />;
        }
        return <HomePage onSelectCategory={handleSelectCategory} />;
    }
  }

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {currentView !== 'orderConfirmation' && (
        <Header currentView={currentView} setCurrentView={handleSetCurrentView} setShowCart={setShowCart} />
      )}
      <div className="flex-grow">
        {renderContent()}
      </div>
      {currentView !== 'orderConfirmation' && <Footer />}
      <Cart showCart={showCart} setShowCart={setShowCart} onProceedToCheckout={handleProceedToCheckout} />
    </div>
  );
};


const AdminApp: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <AdminHeader />
      <main className="flex-grow">
        <AdminPage />
      </main>
      <Footer />
    </div>
  );
};


const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange, false);

    return () => {
      window.removeEventListener('hashchange', handleHashChange, false);
    };
  }, []);

  return (
    <AuthProvider>
      <ShopProvider>
        {route === '#/admin' ? <AdminApp /> : <CustomerApp />}
      </ShopProvider>
    </AuthProvider>
  )
};

export default App;
