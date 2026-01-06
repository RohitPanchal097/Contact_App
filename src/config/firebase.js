// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAy-9Y7opcu9OAccBZzC-chr-bLHdjLD-U",
  authDomain: "vite-contact-c29f9.firebaseapp.com",
  projectId: "vite-contact-c29f9",
  storageBucket: "vite-contact-c29f9.firebasestorage.app",
  messagingSenderId: "52806254592",
  appId: "1:52806254592:web:39996f6c052c1b2095d8e5",
  measurementId: "G-P0W2E6WSK2"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
const analytics = getAnalytics(app);