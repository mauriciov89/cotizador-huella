// Escucha cambios en el estado de autenticación
auth.onAuthStateChanged((user) => {
  const isLoginPage = window.location.pathname.includes('login.html');
  
  if (user) {
    // Usuario autenticado
    if (isLoginPage) {
      // Si está en login.html, redirigir al cotizador
      window.location.href = 'index.html';
    } else {
      // En index.html: mostrar contenido
      document.body.style.display = 'block';
    }
  } else {
    // No hay usuario
    if (!isLoginPage) {
      // Si está en index.html, redirigir al login
      window.location.href = 'login.html';
    }
  }
});

// Función para cerrar sesión
function logout() {
  auth.signOut().then(() => {
    window.location.href = 'login.html';
  }).catch((error) => {
    console.error("Error al cerrar sesión:", error);
  });
}