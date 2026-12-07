import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { initializeApp } from 'firebase/app';
import App from './App';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AuthProvider } from './context/AuthContext';
import './index.css';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDBucECPU00ZC2lmuLpaZibSexBWehlRuo',
  authDomain: 'device-streaming-573d9112.firebaseapp.com',
  projectId: 'device-streaming-573d9112',
  storageBucket: 'device-streaming-573d9112.firebasestorage.app',
  messagingSenderId: '112860212887',
  appId: '1:112860212887:web:b47ce67718c938779ac3d2',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <App />
            </FavoritesProvider>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>
);