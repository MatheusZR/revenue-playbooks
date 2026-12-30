// Estado da aplicação
let currentPage = 'index';
let searchResults = [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    showPage('index');
    setupSearch();
    setupKeyboardShortcuts();
    setupBackToTop();
});

// Navegação entre páginas
function showPage(pageId) {
    // Cada playbook é um arquivo separado: se a página não está aqui, mantém a atual
    const targetPage = document.getElementById(pageId);
    if (!targetPage) return;

    // Esconder todas as páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Mostrar página selecionada
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        
        // Atualizar sidebar
        updateSidebar(pageId);
        
        // Scroll para o topo
        window.scrollTo(0, 0);
        
        // Fechar sidebar no mobile
        if (window.innerWidth <= 768) {
            document.querySelector('.sidebar').classList.remove('active');
        }
    }
}

// Atualizar sidebar ativa
function updateSidebar(pageId) {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('onclick') && item.getAttribute('onclick').includes(pageId)) {
            item.classList.add('active');
        }
    });
}

// Toggle sidebar no mobile
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Configurar busca
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    let searchTimeout;

    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const query = this.value.toLowerCase().trim();
            
            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }

            performSearch(query);
        }, 300);
    });

    // Fechar resultados ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-container')) {
            if (searchResults) {
                searchResults.style.display = 'none';
            }
        }
    });
}

// Realizar busca
function performSearch(query) {
    const results = [];
    const pages = document.querySelectorAll('.page');
    
    pages.forEach(page => {
        const pageId = page.id;
        const pageTitle = page.querySelector('.page-title')?.textContent || '';
        const content = page.textContent.toLowerCase();
        
        if (content.includes(query)) {
            // Encontrar contexto
            const sentences = content.split('.');
            const matchingSentence = sentences.find(sentence => 
                sentence.toLowerCase().includes(query)
            );
            
            results.push({
                pageId: pageId,
                title: pageTitle,
                context: matchingSentence ? matchingSentence.trim().substring(0, 100) + '...' : ''
            });
        }
    });

    displaySearchResults(results, query);
}

// Exibir resultados da busca
function displaySearchResults(results, query) {
    const searchResults = document.getElementById('searchResults');
    
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item">Nenhum resultado encontrado</div>';
    } else {
        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" onclick="showPage('${result.pageId}')">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-context">${highlightQuery(result.context, query)}</div>
            </div>
        `).join('');
    }
    
    searchResults.style.display = 'block';
}

// Destacar termo da busca
function highlightQuery(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// Atalhos de teclado
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl+K para busca
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Ctrl+← para página anterior
        if (e.ctrlKey && e.key === 'ArrowLeft') {
            e.preventDefault();
            navigatePrevious();
        }
        
        // Ctrl+→ para próxima página
        if (e.ctrlKey && e.key === 'ArrowRight') {
            e.preventDefault();
            navigateNext();
        }
    });
}

// Navegação anterior
function navigatePrevious() {
    const pages = ['index', 'branding', 'closing', 'fast-cash', 'goated-ads', 'hooks', 'lead-nurture', 'lifetime-value', 'marketing-machine', 'pricing', 'price-raise', 'proof-checklist', 'retention'];
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex > 0) {
        showPage(pages[currentIndex - 1]);
    }
}

// Navegação próxima
function navigateNext() {
    const pages = ['index', 'branding', 'closing', 'fast-cash', 'goated-ads', 'hooks', 'lead-nurture', 'lifetime-value', 'marketing-machine', 'pricing', 'price-raise', 'proof-checklist', 'retention'];
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex < pages.length - 1) {
        showPage(pages[currentIndex + 1]);
    }
}

// Configurar botão voltar ao topo
function setupBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (!backToTopButton) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
}

// Scroll para o topo
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Responsividade
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.remove('active');
        }
    }
});

// Funções utilitárias
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Animações suaves
function smoothScrollTo(element) {
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Gerenciamento de estado
const AppState = {
    currentPage: 'index',
    searchQuery: '',
    sidebarOpen: false,
    
    setCurrentPage(pageId) {
        this.currentPage = pageId;
    },
    
    setSearchQuery(query) {
        this.searchQuery = query;
    },
    
    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.toggle('active', this.sidebarOpen);
        }
    }
};

// Exportar funções globais
window.showPage = showPage;
window.toggleSidebar = toggleSidebar;
window.scrollToTop = scrollToTop;
window.AppState = AppState;

