// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCDT6UKqwdaKww9uDI3WSRGjdlnX_C6f1Y",
  authDomain: "car-project-e9d95.firebaseapp.com",
  projectId: "car-project-e9d95",
  storageBucket: "car-project-e9d95.firebasestorage.app",
  messagingSenderId: "939741581876",
  appId: "1:939741581876:web:d6f141492fd238c334b061",
  measurementId: "G-57K67VYYZ3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);