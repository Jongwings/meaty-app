import React from 'react';
import ReactDOM from 'react-dom/client';
import { ShopProvider } from './context/ShopContext';
import { AdminPage } from './components/AdminPage';
import { AdminHeader } from './components/AdminHeader';
import { Footer } from './components/Footer';

const AdminApp: React.FC = () => {
  return (
    <ShopProvider>
      <div className="flex flex-col min-h-screen font-sans">
        <AdminHeader />
        <main className="flex-grow">
          <AdminPage />
        </main>
        <Footer />
      </div>
    </ShopProvider>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AdminApp />
  </React.StrictMode>
);