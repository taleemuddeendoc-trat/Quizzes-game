// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: process.env.GOOGLE_API_KEY,
  authDomain: "quizzes-game-83181.firebaseapp.com",
  databaseURL: "https://quizzes-game-83181-default-rtdb.firebaseio.com",
  projectId: "quizzes-game-83181",
  storageBucket: "quizzes-game-83181.firebasestorage.app",
  messagingSenderId: "1084235978199",
  appId: "1:1084235978199:web:d163528a7f85350028e792",
  measurementId: "G-E0XH1EDCYT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { app, database };