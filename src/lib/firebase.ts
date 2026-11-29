import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyCd2jWf-79kP8ExvSBiGbHZ2p243yvYt6U',
  authDomain: 'iwamad-chat-55056.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-55056-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-55056',
  storageBucket: 'iwamad-chat-55056.firebasestorage.app',
  messagingSenderId: '1072368667647',
  appId: '1:1072368667647:web:a4fb22ed8a2b77f1ffb5ca',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
