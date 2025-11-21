
import React from 'react';

export const AdminHeader: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <h1 className="text-3xl font-bold text-gray-800">Meaty - Admin Panel</h1>
          </div>
          <a
            href="#/"
            className="px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 bg-red-600 text-white hover:bg-red-700"
          >
            Go to Customer View
          </a>
        </div>
      </div>
    </header>
  );
};
