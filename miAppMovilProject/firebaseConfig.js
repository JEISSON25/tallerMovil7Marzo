// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxsranqRcnrGQwCv3ltoKTSPVLQrJzGSU",
  authDomain: "miappmovilfb.firebaseapp.com",
  projectId: "miappmovilfb",
  storageBucket: "miappmovilfb.firebasestorage.app",
  messagingSenderId: "521577687982",
  appId: "1:521577687982:web:be64b1d8596f213623b63f",
  measurementId: "G-YY03ZMZRWR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);