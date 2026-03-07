// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDR-XAOjX-JwoxYrXHEmalVmksn57P8o1o",
  authDomain: "taller1efraindm.firebaseapp.com",
  projectId: "taller1efraindm",
  storageBucket: "taller1efraindm.firebasestorage.app",
  messagingSenderId: "831009624693",
  appId: "1:831009624693:web:b52587b41c5aca06211e3c",
  measurementId: "G-0TNYPDEL8X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);