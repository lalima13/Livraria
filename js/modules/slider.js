/**
 * Slider Automático de Banners
 * Módulo responsável pela alternância automática de banners
 */

export function initBannerSlider() {
    const banner1 = document.getElementById('banner1');
    const banner2 = document.getElementById('banner2');
    
    if (!banner1 || !banner2) return;
    
    let currentBanner = 1;
    
    function toggleBanner() {
        if (currentBanner === 1) {
            banner1.style.opacity = '0';
            banner2.style.opacity = '1';
            currentBanner = 2;
        } else {
            banner1.style.opacity = '1';
            banner2.style.opacity = '0';
            currentBanner = 1;
        }
    }
    
    // Muda o banner a cada 5 segundos
    setInterval(toggleBanner, 5000);
}
