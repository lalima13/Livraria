/**
 * Utilitários
 * Módulo com funções utilitárias diversas
 */

// Mensagem de boas-vindas no console
export function logWelcomeMessage() {
    console.log('%c📚 Bem-vindo à Main Library!', 'color: #0FA3B1; font-size: 20px; font-weight: bold;');
    console.log('%cExplore nossos livros de domínio público gratuitamente!', 'color: #fff; font-size: 14px;');
}

// Contador de visitas usando localStorage
export function initVisitCounter() {
    let visitCount = localStorage.getItem('libraryVisits') || 0;
    visitCount++;
    localStorage.setItem('libraryVisits', visitCount);
    console.log(`%cNúmero de visitas: ${visitCount}`, 'color: #0FA3B1; font-size: 14px;');
    return visitCount;
}

// Efeito de fade-in ao carregar a página
export function initPageFadeIn(elementId = 'interface') {
    const element = document.getElementById(elementId);
    
    if (!element) return;
    
    element.style.opacity = '0';
    element.style.transition = 'opacity 1s ease-in-out';
    
    setTimeout(() => {
        element.style.opacity = '1';
    }, 100);
}

// Interação com links de redes sociais
export function initSocialLinksConfirmation() {
    const socialLinks = document.querySelectorAll('.rodape a[target="_blank"]');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const confirmVisit = confirm('Você está prestes a sair do nosso site. Deseja continuar?');
            if (!confirmVisit) {
                e.preventDefault();
            }
        });
    });
}

// Função de busca de livros
export function searchBooks(query) {
    if (!query || query.trim() === '') {
        alert('Por favor, digite um termo para busca.');
        return;
    }
    
    console.log(`Buscando por: ${query}`);
    alert(`Buscando livros relacionados a "${query}"...\n\nEsta funcionalidade será implementada em breve!`);
    
    // Aqui você pode implementar uma busca real no futuro
    // Ex: fetch(`/api/search?q=${encodeURIComponent(query)}`)
}
