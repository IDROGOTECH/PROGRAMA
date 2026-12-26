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
    // LLUVIA NAVIDEÑA + MENSAJE FLOTANTE 5s
    // =====================================================

    const rainLayer = document.getElementById('xmas-rain-layer');
    const toast = document.getElementById('xmas-toast-2027');
    const pillBtn = document.getElementById('xmas-pill');
    const closeBtn = document.getElementById('xmas-close');

    if (rainLayer && toast) {
        const items = ['🎈', '🎄', '🎅', '🎁', '❄️', '✨', '🔔'];

        for (let i = 0; i < 34; i++) {
            const drop = document.createElement('span');
            drop.className = 'xmas-drop';
            drop.textContent = items[Math.floor(Math.random() * items.length)];
            drop.style.left = (Math.random() * 98).toFixed(1) + '%';
            drop.style.fontSize = (18 + Math.random() * 14).toFixed(0) + 'px';
            drop.style.animationDuration = (4.5 + Math.random() * 3.5).toFixed(2) + 's';
            drop.style.animationDelay = (-Math.random() * 4).toFixed(2) + 's';
            rainLayer.appendChild(drop);
        }

        let autoHideTimer = null;
        let cleanupTimer = null;

        const openFor5Seconds = () => {
            clearTimeout(autoHideTimer);
            clearTimeout(cleanupTimer);

            toast.classList.remove('is-mini', 'is-gone');
            toast.classList.add('is-open');

            autoHideTimer = setTimeout(() => {
                toast.classList.add('is-gone');
            }, 5000);

            cleanupTimer = setTimeout(() => {
                toast.remove();
                rainLayer.remove();
            }, 5600);
        };

        const startTimer = setTimeout(openFor5Seconds, 900);

        if (pillBtn) {
            pillBtn.addEventListener('click', () => {
                clearTimeout(startTimer);
                openFor5Seconds();
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                clearTimeout(startTimer);
                clearTimeout(autoHideTimer);
                clearTimeout(cleanupTimer);
                toast.classList.add('is-gone');
                setTimeout(() => {
                    toast.remove();
                    rainLayer.remove();
                }, 400);
            });
        }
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
