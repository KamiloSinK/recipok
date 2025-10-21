/**
 * RecipOK - Script principal
 * Funcionalidades para la aplicación RecipOK
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar la navegación por tabs
  initTabNavigation();
});

/**
 * Inicializa la navegación por tabs
 */
function initTabNavigation() {
  const tabLinks = document.querySelectorAll('.tab-link');
  const contentSections = document.querySelectorAll('.content-section');
  
  // Añadir event listeners a cada tab
  tabLinks.forEach(tabLink => {
    tabLink.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Obtener el ID del tab seleccionado
      const targetId = tabLink.getAttribute('href').substring(1);
      
      // Desactivar todos los tabs y secciones
      tabLinks.forEach(link => link.classList.remove('active'));
      contentSections.forEach(section => section.classList.remove('active'));
      
      // Activar el tab seleccionado y su sección correspondiente
      tabLink.classList.add('active');
      document.getElementById(targetId).classList.add('active');
      
      // Guardar el tab activo en localStorage para persistencia
      localStorage.setItem('activeTab', targetId);
    });
  });
  
  // Restaurar el tab activo desde localStorage si existe
  const activeTab = localStorage.getItem('activeTab');
  if (activeTab) {
    const savedTabLink = document.querySelector(`.tab-link[href="#${activeTab}"]`);
    if (savedTabLink) {
      // Simular un clic en el tab guardado
      savedTabLink.click();
    }
  }
}

/**
 * Maneja la navegación entre tabs mediante URL hash
 */
window.addEventListener('hashchange', () => {
  const hash = window.location.hash;
  if (hash) {
    const tabLink = document.querySelector(`.tab-link[href="${hash}"]`);
    if (tabLink) {
      tabLink.click();
    }
  }
});