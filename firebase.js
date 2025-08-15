import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Tu configuración de Firebase (reemplaza con tus datos)
const firebaseConfig = {
  apiKey: "AIzaSyCIne6heZFgdcr7W66j4mXEEYQQe3Il2ug",
  authDomain: "cot-pwa-mvc.firebaseapp.com",
  projectId: "cot-pwa-mvc",
  storageBucket: "cot-pwa-mvc.firebasestorage.app",
  messagingSenderId: "702128954131",
  appId: "1:702128954131:web:b2c62b7ae76d60949818e6",
  measurementId: "G-TCFMD1R6LG"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa el servicio de autenticación
const auth = getAuth(app);

export { auth };