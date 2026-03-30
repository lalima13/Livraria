/**
 * Main Library - JavaScript para Livraria de Domínio Público
 * Módulo principal que integra todas as funcionalidades
 */

import { initBannerSlider } from './modules/slider.js';
import { initMobileMenu } from './modules/menu.js';
import { initScrollAnimations } from './modules/animations.js';
import { 
    logWelcomeMessage, 
    initVisitCounter, 
    initPageFadeIn, 
    initSocialLinksConfirmation,
    searchBooks 
} from './modules/utils.js';

// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializa todas as funcionalidades
    initBannerSlider();
    initMobileMenu();
    initScrollAnimations();
    initPageFadeIn();
    initSocialLinksConfirmation();
    
    // Utilitários
    logWelcomeMessage();
    initVisitCounter();
    
});

// Exporta função de busca globalmente para uso no HTML
window.searchBooks = searchBooks;
