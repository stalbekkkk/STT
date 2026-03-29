import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBf4efnalbj7nRK_0ozuRj-gfifwRaynlw",
  authDomain: "stts-6e9e2.firebaseapp.com",
  projectId: "stts-6e9e2",
  storageBucket: "stts-6e9e2.firebasestorage.app",
  messagingSenderId: "563695177151",
  appId: "1:563695177151:web:4fdd84ae22fb5c97f7a50a",
  measurementId: "G-JX8H09RX1T",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);