import React, { useState, useEffect, useRef } from 'react';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string) => void;
  isLoginView: boolean;
}

const GoogleIcon = () => (
    <svg className="w-6 h-6" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.012 35.84 44 30.228 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    </svg>
);

const UserIcon = () => (
  <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const DUMMY_ACCOUNTS = [
  { name: 'Big Daddy', email: 'bigdaddyjeba@gmail.com', initial: 'B', color: 'bg-blue-500' },
  { name: 'Little Giggles Hub', email: 'infolittlegiggleshub@gmail.com', initial: 'L', color: 'bg-green-500' },
  { name: 'Robin John', email: 'd.robinjohn@gmail.com', initial: 'R', color: 'bg-pink-500' },
  { name: 'Jong Wings', email: 'jongwingsstudios@gmail.com', initial: 'J', color: 'bg-yellow-500' },
];

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [showInput, setShowInput] = useState(false);
  const [email, setEmail] = useState('');
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setShowInput(false);
      setEmail('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (showInput) {
      setTimeout(() => emailInputRef.current?.focus(), 100);
    }
  }, [showInput]);


  const handleAccountSelect = (selectedEmail: string) => {
    onSubmit(selectedEmail);
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onSubmit(email);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 font-sans"
      onClick={onClose}
    >
      <div 
        className="bg-white border border-gray-200 rounded-lg shadow-xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        {!showInput ? (
          <>
            <div className="p-6 sm:p-8">
              <div className="flex items-center space-x-2">
                <GoogleIcon />
                <span className="text-lg font-medium text-gray-700">Sign in with Google</span>
              </div>
              
              <div className="mt-6">
                <h1 className="text-2xl text-gray-900">Choose an account</h1>
                <p className="mt-2 text-sm text-gray-600">to continue to <span className="font-semibold">Meaty</span></p>
              </div>

              <div className="mt-6 border-t border-gray-200 -mx-6 sm:-mx-8">
                <ul className="py-2">
                  {DUMMY_ACCOUNTS.map(account => (
                    <li key={account.email}>
                      <button 
                        onClick={() => handleAccountSelect(account.email)}
                        className="w-full flex items-center px-6 sm:px-8 py-3 text-left hover:bg-gray-100 transition-colors duration-150"
                      >
                        <div className={`w-10 h-10 rounded-full ${account.color} flex items-center justify-center text-white font-semibold text-lg`}>
                          {account.initial}
                        </div>
                        <div className="ml-4 flex-grow">
                          <p className="font-semibold text-gray-800">{account.name}</p>
                          <p className="text-sm text-gray-600">{account.email}</p>
                        </div>
                      </button>
                    </li>
                  ))}
                  <li>
                    <button 
                      onClick={() => setShowInput(true)}
                      className="w-full flex items-center px-6 sm:px-8 py-3 text-left hover:bg-gray-100 transition-colors duration-150"
                    >
                      <div className="w-10 h-10 rounded-full border flex items-center justify-center">
                        <UserIcon />
                      </div>
                      <div className="ml-4">
                        <p className="font-semibold text-gray-800">Use another account</p>
                      </div>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </>
        ) : (
            <div className="p-6 sm:p-8">
                <button onClick={() => setShowInput(false)} className="text-sm text-red-600 hover:text-red-800 mb-4">&larr; Back to account list</button>
                <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>
                <p className="mt-1 text-sm text-gray-600">Use your Google Account</p>
                 <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="google-email-input" className="sr-only">Email address</label>
                        <input
                        ref={emailInputRef}
                        id="google-email-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email or phone"
                        required
                        className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                    <div className="flex justify-end pt-2">
                        <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">Next</button>
                    </div>
                </form>
            </div>
        )}
        
        <div className="bg-gray-50 p-4 rounded-b-lg border-t text-xs text-gray-600 flex justify-between items-center">
            <span>English (United States)</span>
            <div className="space-x-4">
                <a href="#" className="hover:underline">Help</a>
                <a href="#" className="hover:underline">Privacy</a>
                <a href="#" className="hover:underline">Terms</a>
            </div>
        </div>
      </div>
    </div>
  );
};
