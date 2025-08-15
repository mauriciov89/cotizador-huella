// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC_6BPADMOmnGInDokttBkWYNPQd26l58g",
  authDomain: "cotizador-auto-pwa.firebaseapp.com",
  projectId: "cotizador-auto-pwa",
  storageBucket: "cotizador-auto-pwa.firebasestorage.app",
  messagingSenderId: "934647275096",
  appId: "1:934647275096:web:055e30415fd671f92a742d",
  measurementId: "G-LSMNQJRCKZ"
};

// Inicializa Firebase
firebase.initializeApp(firebaseConfig);

// Exporta el servicio de autenticación
const auth = firebase.auth();

// Habilita persistencia local (el usuario se mantiene logueado)
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);