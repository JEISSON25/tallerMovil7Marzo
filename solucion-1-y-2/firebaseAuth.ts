import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBcYaTYlG6VjJHcwZ3mSSULZ5nYjAUKRlQ",
  authDomain: "bibloteca-tdea.firebaseapp.com",
  projectId: "bibloteca-tdea",
  storageBucket: "bibloteca-tdea.firebasestorage.app",
  messagingSenderId: "626396455092",
  appId: "1:626396455092:web:0678c75bce1f4ad823f7e1"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { auth };