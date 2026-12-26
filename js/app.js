/* ==========================================================================
   IDROGOTECH - Lógica Principal Frontend (Navegación Móvil y Acciones)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');

    if (navbarToggle && navbarMenu) {
        navbarToggle.addEventListener('click', () => {
            navbarMenu.classList.toggle('active');
        });
    }

    // Comprobar estado de sesión en localStorage (demostración frontend segura)
    const currentUser = localStorage.getItem('idrogotech_user');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const navbarAuth = document.getElementById('navbarAuth');

    if (currentUser && userNameDisplay) {
        const userObj = JSON.parse(currentUser);
        userNameDisplay.textContent = userObj.name;
    }

    // =====================================================
    // NUEVA INCORPORACIÓN: SALUDO NAVIDEÑO 2026-2027
    // =====================================================

    const christmasIntro = document.getElementById('christmas-intro');
    const christmasEffects = document.getElementById('christmas-effects');

    if (christmasIntro && christmasEffects) {

        const emojis = ['🎈', '🎄', '🎅', '🎁', '✨', '❄️', '🔔'];

        for (let i = 0; i < 24; i++) {

            const balloon = document.createElement('span');

            balloon.classList.add('christmas-floating');

            balloon.textContent = emojis[
                Math.floor(Math.random() * emojis.length)
            ];

            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.animationDelay = Math.random() * 2 + 's';
            balloon.style.animationDuration = (3 + Math.random() * 3) + 's';

            christmasEffects.appendChild(balloon);
        }

        // Mostrar el saludo durante 5 segundos
        setTimeout(() => {
            christmasIntro.classList.add('christmas-hide');
        }, 5000);

        // Retirar los elementos al finalizar
        setTimeout(() => {
            christmasIntro.remove();
            christmasEffects.remove();
        }, 6000);
    }

});


// =====================================================
// CERRAR SESIÓN (CÓDIGO ORIGINAL SIN MODIFICACIONES)
// =====================================================

function logout() {
    localStorage.removeItem('idrogotech_user');
    alert('Sesión cerrada correctamente.');
    window.location.href = 'index.html';
}


// =====================================================
// DESCARGAS SEGURAS (CÓDIGO ORIGINAL SIN MODIFICACIONES)
// =====================================================

function secureDownload(productName) {
    const currentUser = localStorage.getItem('idrogotech_user');
    if (!currentUser) {
        alert('Acceso denegado. Debe iniciar sesión para descargar recursos.');
        window.location.href = 'login.html';
        return;
    }
    alert(`Verificando permisos en el servidor para: "${productName}"... Descarga iniciada.`);
}
