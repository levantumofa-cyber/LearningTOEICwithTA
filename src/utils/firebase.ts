import { initializeApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAwmS793NB1x8UxOCxdvjfwnUVJAH7HnOU',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'toeic-sprint-14-lvt.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'toeic-sprint-14-lvt',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'toeic-sprint-14-lvt.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '378918930514',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:378918930514:web:99672644ac9a416f65b78b',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });
