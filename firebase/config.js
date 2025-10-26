import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
// Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDg-BHK8078vAW_BluKqU4dSIQnKcpqCSc",
  authDomain: "dtmtracker.firebaseapp.com",
  projectId: "dtmtracker",
  storageBucket: "dtmtracker.firebasestorage.app",
  messagingSenderId: "1044837519393",
  appId: "1:1044837519393:web:8061465202022152565360"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
