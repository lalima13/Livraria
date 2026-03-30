/**
 * Main Library - JavaScript para Livraria de Domínio Público
 * Funcionalidades: Slider automático, Busca, Menu Mobile, Animações
 */

// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    
    // =====================
    // SLIDER AUTOMÁTICO DE BANNERS
    // =====================
    const banner1 = document.getElementById('banner1');
    const banner2 = document.getElementById('banner2');
    
    if (banner1 && banner2) {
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
    
    // =====================
    // MENU MOBILE RESPONSIVO
    // =====================
    const menu = document.querySelector('.menu');
    const menuToggle = document.createElement('button');
    menuToggle.innerHTML = '☰ Menu';
    menuToggle.className = 'menu-toggle';
    menuToggle.style.display = 'none';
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
    `;
    
    // Adiciona botão mobile após o menu
    if (menu) {
        menu.parentNode.insertBefore(menuToggle, menu.nextSibling);
        
        menuToggle.addEventListener('click', function() {
            const ul = menu.querySelector('ul');
            if (ul.style.display === 'none' || ul.style.display === '') {
                ul.style.display = 'block';
                ul.style.position = 'absolute';
                ul.style.background = '#000';
                ul.style.width = '200px';
            } else {
                ul.style.display = '';
                ul.style.position = '';
                ul.style.background = '';
                ul.style.width = '';
            }
        });
        
        // Mostra/esconde botão mobile baseado no tamanho da tela
        function checkMobile() {
            if (window.innerWidth <= 768) {
                menuToggle.style.display = 'block';
                menu.querySelector('ul').style.display = 'none';
            } else {
                menuToggle.style.display = 'none';
                menu.querySelector('ul').style.display = '';
            }
        }
        
        window.addEventListener('resize', checkMobile);
        checkMobile(); // Verifica ao carregar
    }
    
    // =====================
    // ANIMAÇÃO DE SCROLL PARA ELEMENTOS
    // =====================
    const catalogItems = document.querySelectorAll('.img_livraria');
    
    function checkScroll() {
        const triggerBottom = window.innerHeight / 5 * 4;
        
        catalogItems.forEach((item, index) => {
            const boxTop = item.getBoundingClientRect().top;
            
            if (boxTop < triggerBottom) {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }
    
    // Aplica estilos iniciais para animação
    catalogItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Verifica ao carregar
    
    // =====================
    // EFEITO HOVER NOS CARDS DO CATÁLOGO
    // =====================
    catalogItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
    
    // =====================
    // MENSAGEM DE BOAS-VINDAS NO CONSOLE
    // =====================
    console.log('%c📚 Bem-vindo à Main Library!', 'color: #0FA3B1; font-size: 20px; font-weight: bold;');
    console.log('%cExplore nossos livros de domínio público gratuitamente!', 'color: #fff; font-size: 14px;');
    
    // =====================
    // INTERAÇÃO COM LINKS DE REDES SOCIAIS
    // =====================
    const socialLinks = document.querySelectorAll('.rodape a[target="_blank"]');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const confirmVisit = confirm('Você está prestes a sair do nosso site. Deseja continuar?');
            if (!confirmVisit) {
                e.preventDefault();
            }
        });
    });
    
    // =====================
    // EFEITO DE FADE-IN AO CARREGAR A PÁGINA
    // =====================
    const interface = document.getElementById('interface');
    if (interface) {
        interface.style.opacity = '0';
        interface.style.transition = 'opacity 1s ease-in-out';
        
        setTimeout(() => {
            interface.style.opacity = '1';
        }, 100);
    }
    
    // =====================
    // CONTADOR DE VISITAS (usando localStorage)
    // =====================
    let visitCount = localStorage.getItem('libraryVisits') || 0;
    visitCount++;
    localStorage.setItem('libraryVisits', visitCount);
    
    console.log(`%cNúmero de visitas: ${visitCount}`, 'color: #0FA3B1; font-size: 14px;');
    
});

// =====================
// FUNÇÃO DE BUSCA (pode ser exposta globalmente se necessário)
// =====================
function searchBooks(query) {
    if (!query || query.trim() === '') {
        alert('Por favor, digite um termo para busca.');
        return;
    }
    
    console.log(`Buscando por: ${query}`);
    alert(`Buscando livros relacionados a "${query}"...\n\nEsta funcionalidade será implementada em breve!`);
    
    // Aqui você pode implementar uma busca real no futuro
    // Ex: fetch(`/api/search?q=${encodeURIComponent(query)}`)
}

// Exporta função globalmente
window.searchBooks = searchBooks;
