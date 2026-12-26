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
    // SALUDO NAVIDEÑO FLOTANTE 5s (LLUVIA DE GLOBITOS)
    // =====================================================

    const christmasIntro = document.getElementById('christmas-intro');
    const christmasEffects = document.getElementById('christmas-effects');
    const christmasToggle = document.getElementById('christmas-toggle');
    const christmasClose = document.getElementById('christmas-close');

    if (christmasIntro && christmasEffects) {

        const emojis = ['🎈', '🎄', '🎅', '🎁', '✨', '❄️', '🔔'];

        for (let i = 0; i < 36; i++) {
            const balloon = document.createElement('span');
            balloon.classList.add('christmas-floating');
            balloon.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.fontSize = (20 + Math.random() * 16).toFixed(0) + 'px';
            balloon.style.animationDelay = (Math.random() * 3.5).toFixed(2) + 's';
            balloon.style.animationDuration = (4.2 + Math.random() * 3.5).toFixed(2) + 's';
            christmasEffects.appendChild(balloon);
        }

        let hideTimer = null;
        let removeTimer = null;

        const scheduleHideAfter5s = () => {
            clearTimeout(hideTimer);
            clearTimeout(removeTimer);

            hideTimer = setTimeout(() => {
                if (document.body.contains(christmasIntro)) {
                    christmasIntro.classList.add('christmas-hide');
                }
            }, 5000);

            removeTimer = setTimeout(() => {
                if (document.body.contains(christmasIntro)) christmasIntro.remove();
                if (document.body.contains(christmasEffects)) christmasEffects.remove();
            }, 5800);
        };

        // Empieza pequeño (píldora) y se expande tras 0.9s para mostrarse 5 segundos
        const autoExpand = setTimeout(() => {
            if (!christmasIntro.classList.contains('christmas-hide')) {
                christmasIntro.classList.remove('is-mini');
                christmasIntro.classList.add('is-open');
                scheduleHideAfter5s();
            }
        }, 900);

        if (christmasToggle) {
            christmasToggle.addEventListener('click', () => {
                clearTimeout(autoExpand);
                christmasIntro.classList.remove('is-mini');
                christmasIntro.classList.add('is-open');
                scheduleHideAfter5s();
            });
        }

        if (christmasClose) {
            christmasClose.addEventListener('click', () => {
                clearTimeout(autoExpand);
                clearTimeout(hideTimer);
                clearTimeout(removeTimer);
                christmasIntro.classList.add('christmas-hide');
                setTimeout(() => {
                    if (document.body.contains(christmasIntro)) christmasIntro.remove();
                    if (document.body.contains(christmasEffects)) christmasEffects.remove();
                }, 500);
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
