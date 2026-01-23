// src/firebase.js

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// (Analytics optional hai, chaho to use bhi kar sakte ho)
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAIWAkRrflMpwHiB1SDUg5mUZcoZ_OGcBs",
  authDomain: "privateordersystem.firebaseapp.com",
  databaseURL: "https://privateordersystem-default-rtdb.firebaseio.com",
  projectId: "privateordersystem",
  storageBucket: "privateordersystem.firebasestorage.app",
  messagingSenderId: "508772292739",
  appId: "1:508772292739:web:006a2f5ae6caf77fe263b6",
  measurementId: "G-TWS6MQ9EE4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Realtime Database instance
export const db = getDatabase(app);

// (optional) Analytics agar chahiye ho to:
// export const analytics = getAnalytics(app);
