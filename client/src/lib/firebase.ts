
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";  // 👈 ADICIONE ESTA LINHA

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCz0FprFTbYF5uWAnOOBywMZsoxDkyL9Z0",
  authDomain: "livinhakids-51f71.firebaseapp.com",
  projectId: "livinhakids-51f71",
  storageBucket: "livinhakids-51f71.firebasestorage.app",
  messagingSenderId: "1057129531413",
  appId: "1:1057129531413:web:5d89fcd523f0437fdf661c",
  measurementId: "G-Z9ET5CH57N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 👇 ADICIONE ESTAS LINHAS
export const auth = getAuth(app);
export { analytics };
