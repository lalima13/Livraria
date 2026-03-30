/**
 * Animações de Scroll
 * Módulo responsável pelas animações de elementos ao fazer scroll
 */

export function initScrollAnimations() {
    const catalogItems = document.querySelectorAll('.img_livraria, .img_curso');
    
    if (catalogItems.length === 0) return;
    
    // Aplica estilos iniciais para animação
    catalogItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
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
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Verifica ao carregar
    
    // Efeito hover nos cards
    catalogItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });
}
