// Importa Firebase Auth
import { auth } from './firebase-config.js';

// Escucha el estado de autenticación del usuario
auth.onAuthStateChanged((user) => {
  const authCheck = document.getElementById('auth-check');

  if (user) {
    // Usuario autenticado → mostrar el cotizador
    document.body.style.display = 'block'; // Asegura que todo se muestre
    if (authCheck) authCheck.style.display = 'none';
  } else {
    // No hay usuario → redirigir al login
    if (window.location.pathname !== '/login.html') {
      window.location.href = 'login.html';
    }
  }
});

// Función para salir (logout)
function logout() {
  auth.signOut().then(() => {
    window.location.href = 'login.html';
  }).catch((error) => {
    console.error("Error al cerrar sesión:", error);
  });
}