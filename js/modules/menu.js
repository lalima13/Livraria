/**
 * Menu Mobile Responsivo
 * Módulo responsável pelo menu responsivo em dispositivos móveis
 */

export function initMobileMenu() {
    const menu = document.querySelector('.menu');
    
    if (!menu) return;
    
    const menuToggle = document.createElement('button');
    menuToggle.innerHTML = '☰ Menu';
    menuToggle.className = 'menu-toggle';
    menuToggle.style.cssText = `
        position: absolute;
        top: 100px;
        right: 20px;
        background: #000;
        color: #fff;
        border: none;
        padding: 10px 15px;
        cursor: pointer;
        font-size: 16px;
        z-index: 101;
        border-radius: 5px;
        display: none;
    `;
    
    // Adiciona botão mobile após o menu
    menu.parentNode.insertBefore(menuToggle, menu.nextSibling);
    
    let isMenuOpen = false;
    
    menuToggle.addEventListener('click', function() {
        const ul = menu.querySelector('ul');
        if (isMenuOpen) {
            ul.style.display = '';
            ul.style.position = '';
            ul.style.background = '';
            ul.style.width = '';
            isMenuOpen = false;
        } else {
            ul.style.display = 'block';
            ul.style.position = 'absolute';
            ul.style.background = '#000';
            ul.style.width = '200px';
            isMenuOpen = true;
        }
    });
    
    // Mostra/esconde botão mobile baseado no tamanho da tela
    function checkMobile() {
        if (window.innerWidth <= 768) {
            menuToggle.style.display = 'block';
            menu.querySelector('ul').style.display = 'none';
            isMenuOpen = false;
        } else {
            menuToggle.style.display = 'none';
            menu.querySelector('ul').style.display = '';
            isMenuOpen = false;
        }
    }
    
    window.addEventListener('resize', checkMobile);
    checkMobile(); // Verifica ao carregar
}
