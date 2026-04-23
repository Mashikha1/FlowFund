import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = { 
  apiKey: "AIzaSyBcBwN6CHvf2XG-ou8NKMq0He4IrEs-1kY", 
  authDomain: "flowfunds-d97d9.firebaseapp.com", 
  projectId: "flowfunds-d97d9", 
  storageBucket: "flowfunds-d97d9.firebasestorage.app", 
  messagingSenderId: "833066435474", 
  appId: "1:833066435474:web:5bde57448ee2c4d3eaf74b", 
  measurementId: "G-Z2KGY9S49W" 
}; 

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (optional, only works in browser environments)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
