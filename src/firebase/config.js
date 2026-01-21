import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration using environment variables
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyBENbZyoKl8AO_3XonasdPCND71_A0aPbM",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "login-auth-2d62b.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "login-auth-2d62b",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "login-auth-2d62b.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "324800749143",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:324800749143:web:8ad8f6d786e97e114b4d12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
