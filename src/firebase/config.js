import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBENbZyoKl8AO_3XonasdPCND71_A0aPbM",
  authDomain: "login-auth-2d62b.firebaseapp.com",
  projectId: "login-auth-2d62b",
  storageBucket: "login-auth-2d62b.firebasestorage.app",
  messagingSenderId: "324800749143",
  appId: "1:324800749143:web:8ad8f6d786e97e114b4d12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
