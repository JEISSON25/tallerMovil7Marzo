// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDO5GQnqKwSrdQ6IiEa86yS4v8u30MbEho",
  authDomain: "myappmovil-821b8.firebaseapp.com",
  projectId: "myappmovil-821b8",
  storageBucket: "myappmovil-821b8.firebasestorage.app",
  messagingSenderId: "187233038289",
  appId: "1:187233038289:web:7ef7183d567a7ee3137af0",
  measurementId: "G-VZH8XPVLHG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);