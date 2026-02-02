import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { exp } from "firebase/firestore/pipelines";

const firebaseConfig = {
  apiKey: "AIzaSyABE7_-OIu0JzqJQLJ4Ez3y0bY6ztTpp1A",
  authDomain: "react-proyecto-b8527.firebaseapp.com",
  projectId: "react-proyecto-b8527",
  storageBucket: "react-proyecto-b8527.firebasestorage.app",
  messagingSenderId: "800718015594",
  appId: "1:800718015594:web:5cf1c3ac4b2fac22ed8e13",
  measurementId: "G-YN02GDL09S"
};


const app = initializeApp(firebaseConfig);
// Inicializar Auth
export const db = getFirestore(app);
export const auth = getAuth(app);

setPersistence(auth, browserLocalPersistence)
  .then(() => {
    console.log("Persistencia configurada");
  })
  .catch((error) => {
    console.error("Error de persistencia", error);
  });
