import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyA4AB6OKHTicA0arr5MrES5dqq2VstXrgM",
  authDomain: "campus-cravings-c4327.firebaseapp.com",
  databaseURL: "https://campus-cravings-c4327-default-rtdb.firebaseio.com",
  projectId: "campus-cravings-c4327",
  storageBucket: "campus-cravings-c4327.appspot.com",
  messagingSenderId: "737267139561",
  appId: "1:737267139561:web:9101743d1917b0c86a0178",
  measurementId: "G-BD5KZZ2LD9"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, database };
