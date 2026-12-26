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
    // SALUDO CENTRAL QUE CRECE 5s Y EXPLOTA EN GLOBITOS
    // =====================================================

    const rainLayer = document.getElementById('xmas-rain-layer');
    const toast = document.getElementById('xmas-toast-2027');
    const pillBtn = document.getElementById('xmas-pill');
    const closeBtn = document.getElementById('xmas-close');

    if (rainLayer && toast) {
        const items = ['🎈', '🎄', '🎅', '🎁', '❄️', '✨', '🔔'];

        // Lluvia suave de fondo
        rainLayer.innerHTML = '';
        for (let i = 0; i < 28; i++) {
            const drop = document.createElement('span');
            drop.className = 'xmas-drop';
            drop.textContent = items[Math.floor(Math.random() * items.length)];
            drop.style.left = (Math.random() * 98).toFixed(1) + '%';
            drop.style.fontSize = (18 + Math.random() * 14).toFixed(0) + 'px';
            drop.style.animationDuration = (4.5 + Math.random() * 3.5).toFixed(2) + 's';
            drop.style.animationDelay = (-Math.random() * 4).toFixed(2) + 's';
            rainLayer.appendChild(drop);
        }

        // Explosión de globitos desde el centro
        const explodeBalloons = () => {
            const burstLayer = document.createElement('div');
            burstLayer.className = 'xmas-burst-layer';
            document.body.appendChild(burstLayer);

            const total = 38;
            for (let i = 0; i < total; i++) {
                const b = document.createElement('span');
                b.className = 'xmas-burst-balloon';
                b.textContent = items[Math.floor(Math.random() * items.length)];

                const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.35;
                const distance = 140 + Math.random() * 280;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance - 40;
                const rot = (Math.random() * 120 - 60).toFixed(0) + 'deg';

                b.style.setProperty('--tx', tx.toFixed(0) + 'px');
                b.style.setProperty('--ty', ty.toFixed(0) + 'px');
                b.style.setProperty('--rot', rot);
                b.style.fontSize = (22 + Math.random() * 18).toFixed(0) + 'px';
                b.style.animationDuration = (0.9 + Math.random() * 0.65).toFixed(2) + 's';

                burstLayer.appendChild(b);
            }

            setTimeout(() => burstLayer.remove(), 1700);
        };

        let growTimer = null;
        let cleanupTimer = null;

        const runCenterIntro = () => {
            clearTimeout(growTimer);
            clearTimeout(cleanupTimer);

            toast.classList.remove('is-mini', 'is-gone', 'is-bursting');
            toast.classList.add('is-center', 'is-open');

            // A los 5s explota en globitos y desaparece
            growTimer = setTimeout(() => {
                toast.classList.add('is-bursting');
                explodeBalloons();
            }, 5000);

            cleanupTimer = setTimeout(() => {
                toast.remove();
                rainLayer.remove();
            }, 5650);
        };

        const startTimer = setTimeout(runCenterIntro, 600);

        if (pillBtn) {
            pillBtn.addEventListener('click', () => {
                clearTimeout(startTimer);
                runCenterIntro();
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                clearTimeout(startTimer);
                clearTimeout(growTimer);
                clearTimeout(cleanupTimer);
                explodeBalloons();
                toast.classList.add('is-bursting');
                setTimeout(() => {
                    toast.remove();
                    rainLayer.remove();
                }, 600);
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
