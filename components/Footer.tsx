
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Meaty</h2>
          <p className="mt-2 text-gray-400">Freshness delivered, from our store to your door.</p>
          <div className="mt-6 flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-white">About Us</a>
            <a href="#" className="text-gray-400 hover:text-white">Contact</a>
            <a href="#" className="text-gray-400 hover:text-white">FAQ</a>
            <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
            <a href="#/admin" className="text-gray-400 hover:text-red-400 font-semibold">Admin Panel</a>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Meaty Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
