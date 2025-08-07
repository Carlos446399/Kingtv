// Admin Panel JavaScript
let currentFilter = 'all';

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateStatistics();
    loadLocalContent();
});

// Setup event listeners
function setupEventListeners() {
    // Form submission
    document.getElementById('form-adicionar-conteudo').addEventListener('submit', handleFormSubmit);
    
    // Import file input
    document.getElementById('import-file').addEventListener('change', handleFileImport);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    const titulo = document.getElementById('titulo').value.trim();
    const categoria = document.getElementById('categoria').value;
    const imagem = document.getElementById('imagem').value.trim();
    const link = document.getElementById('link').value.trim();
    const descricao = document.getElementById('descricao').value.trim();

    // Validate inputs
    if (!titulo || !imagem || !link) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }

    // Validate URLs
    if (!isValidURL(imagem) || !isValidURL(link)) {
        showNotification('Por favor, insira URLs válidas.', 'error');
        return;
    }

    const novoConteudo = { 
        titulo, 
        imagem, 
        link, 
        descricao: descricao || 'Sem descrição disponível.',
        id: generateId(),
        dateAdded: new Date().toISOString()
    };

    // Get existing content
    const conteudos = JSON.parse(localStorage.getItem(categoria)) || [];
    conteudos.push(novoConteudo);

    // Save to localStorage
    localStorage.setItem(categoria, JSON.stringify(conteudos));

    // Reset form
    document.getElementById('form-adicionar-conteudo').reset();
    
    // Update UI
    updateStatistics();
    loadLocalContent();
    
    showNotification('Conteúdo adicionado com sucesso!', 'success');
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Validate URL
function isValidURL(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Update statistics
function updateStatistics() {
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const series = JSON.parse(localStorage.getItem('series')) || [];
    const tv = JSON.parse(localStorage.getItem('tv-ao-vivo')) || [];
    
    const stats = {
        movies: filmes.length,
        series: series.length,
        tv: tv.length,
        total: filmes.length + series.length + tv.length
    };

    // Update DOM
    document.getElementById('stat-movies').textContent = stats.movies;
    document.getElementById('stat-series').textContent = stats.series;
    document.getElementById('stat-tv').textContent = stats.tv;
    document.getElementById('stat-total').textContent = stats.total;

    // Animate numbers
    animateNumbers();
}

// Animate statistics numbers
function animateNumbers() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 20;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 50);
    });
}

// Load and display local content
function loadLocalContent() {
    const container = document.getElementById('local-content-list');
    container.innerHTML = '';

    const categories = ['filmes', 'series', 'tv-ao-vivo'];
    let allContent = [];

    // Collect all content
    categories.forEach(category => {
        const content = JSON.parse(localStorage.getItem(category)) || [];
        content.forEach(item => {
            allContent.push({
                ...item,
                category: category,
                categoryLabel: getCategoryLabel(category)
            });
        });
    });

    // Sort by date added (newest first)
    allContent.sort((a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0));

    // Filter content
    const filteredContent = currentFilter === 'all' 
        ? allContent 
        : allContent.filter(item => item.category === currentFilter);

    if (filteredContent.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; opacity: 0.7;">
                <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; color: #4ecdc4;"></i>
                <p>Nenhum conteúdo encontrado.</p>
            </div>
        `;
        return;
    }

    // Display content
    filteredContent.forEach(item => {
        const itemElement = createLocalItemElement(item);
        container.appendChild(itemElement);
    });

    // Update filter button states
    updateFilterButtons();
}

// Create local item element
function createLocalItemElement(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'local-item';
    itemDiv.dataset.id = item.id;
    itemDiv.dataset.category = item.category;

    const dateAdded = item.dateAdded ? new Date(item.dateAdded).toLocaleDateString('pt-BR') : 'Data desconhecida';

    itemDiv.innerHTML = `
        <img src="${item.imagem}" alt="${item.titulo}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iOTAiIHZpZXdCb3g9IjAgMCA2MCA5MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjkwIiBmaWxsPSIjMzMzIi8+CjxwYXRoIGQ9Ik0yMCAzMEgzMFYzNUgyMFYzMFpNMzAgMzBINDBWMzVIMzBWMzBaTTIwIDM1SDMwVjQwSDIwVjM1Wk0zMCAzNUg0MFY0MEgzMFYzNVpNMjAgNDBIMzBWNDVIMjBWNDBaTTMwIDQwSDQwVjQ1SDMwVjQwWiIgZmlsbD0iIzU1NSIvPgo8L3N2Zz4K'">
        <div class="local-item-info">
            <div class="local-item-title">${item.titulo}</div>
            <div class="local-item-category">${item.categoryLabel}</div>
            <div style="font-size: 0.8rem; opacity: 0.7; margin-top: 0.5rem;">
                <i class="fas fa-calendar"></i> Adicionado em: ${dateAdded}
            </div>
            ${item.descricao && item.descricao !== 'Sem descrição disponível.' ? `
                <div style="font-size: 0.9rem; opacity: 0.8; margin-top: 0.5rem;">
                    ${item.descricao.length > 100 ? item.descricao.substring(0, 100) + '...' : item.descricao}
                </div>
            ` : ''}
        </div>
        <div class="local-item-actions">
            <a href="${item.link}" target="_blank" class="btn btn-small btn-secondary" title="Abrir Link">
                <i class="fas fa-external-link-alt"></i>
            </a>
            <button onclick="editLocalItem('${item.id}', '${item.category}')" class="btn btn-small" title="Editar">
                <i class="fas fa-edit"></i>
            </button>
            <button onclick="deleteLocalItem('${item.id}', '${item.category}')" class="btn btn-small btn-danger" title="Excluir">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;

    return itemDiv;
}

// Get category label
function getCategoryLabel(category) {
    const labels = {
        'filmes': 'Filme',
        'series': 'Série',
        'tv-ao-vivo': 'TV ao Vivo'
    };
    return labels[category] || category;
}

// Filter local content
function filterLocalContent(filter) {
    currentFilter = filter;
    loadLocalContent();
}

// Update filter button states
function updateFilterButtons() {
    const buttons = document.querySelectorAll('[id^="filter-"]');
    buttons.forEach(btn => {
        const btnFilter = btn.id.replace('filter-', '');
        if (btnFilter === currentFilter) {
            btn.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';
        } else {
            btn.style.background = 'rgba(255, 255, 255, 0.1)';
        }
    });
}

// Edit local item
function editLocalItem(id, category) {
    const content = JSON.parse(localStorage.getItem(category)) || [];
    const item = content.find(item => item.id === id);
    
    if (!item) {
        showNotification('Item não encontrado.', 'error');
        return;
    }

    // Fill form with item data
    document.getElementById('titulo').value = item.titulo;
    document.getElementById('categoria').value = category;
    document.getElementById('imagem').value = item.imagem;
    document.getElementById('link').value = item.link;
    document.getElementById('descricao').value = item.descricao || '';

    // Delete the item (it will be re-added when form is submitted)
    deleteLocalItem(id, category, false);

    // Scroll to form
    document.querySelector('.admin-card').scrollIntoView({ behavior: 'smooth' });
    
    showNotification('Item carregado para edição. Modifique os campos e clique em "Adicionar Conteúdo".', 'info');
}

// Delete local item
function deleteLocalItem(id, category, showConfirm = true) {
    if (showConfirm && !confirm('Tem certeza que deseja excluir este item?')) {
        return;
    }

    const content = JSON.parse(localStorage.getItem(category)) || [];
    const filteredContent = content.filter(item => item.id !== id);
    
    localStorage.setItem(category, JSON.stringify(filteredContent));
    
    updateStatistics();
    loadLocalContent();
    
    if (showConfirm) {
        showNotification('Item excluído com sucesso!', 'success');
    }
}

// Export data
function exportData() {
    const data = {
        filmes: JSON.parse(localStorage.getItem('filmes')) || [],
        series: JSON.parse(localStorage.getItem('series')) || [],
        'tv-ao-vivo': JSON.parse(localStorage.getItem('tv-ao-vivo')) || [],
        exportDate: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `kingtv-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification('Dados exportados com sucesso!', 'success');
}

// Import data
function importData() {
    document.getElementById('import-file').click();
}

// Handle file import
function handleFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const data = JSON.parse(event.target.result);
            
            // Validate data structure
            if (!data.filmes && !data.series && !data['tv-ao-vivo']) {
                throw new Error('Formato de arquivo inválido');
            }

            // Confirm import
            if (!confirm('Isso substituirá todos os dados existentes. Deseja continuar?')) {
                return;
            }

            // Import data
            if (data.filmes) localStorage.setItem('filmes', JSON.stringify(data.filmes));
            if (data.series) localStorage.setItem('series', JSON.stringify(data.series));
            if (data['tv-ao-vivo']) localStorage.setItem('tv-ao-vivo', JSON.stringify(data['tv-ao-vivo']));

            // Update UI
            updateStatistics();
            loadLocalContent();
            
            showNotification('Dados importados com sucesso!', 'success');
            
        } catch (error) {
            showNotification('Erro ao importar dados: ' + error.message, 'error');
        }
    };
    
    reader.readAsText(file);
    
    // Reset file input
    e.target.value = '';
}

// Clear all data
function clearAllData() {
    if (!confirm('ATENÇÃO: Isso excluirá TODOS os dados permanentemente. Esta ação não pode ser desfeita. Deseja continuar?')) {
        return;
    }

    if (!confirm('Última confirmação: Tem CERTEZA ABSOLUTA que deseja excluir todos os dados?')) {
        return;
    }

    localStorage.removeItem('filmes');
    localStorage.removeItem('series');
    localStorage.removeItem('tv-ao-vivo');

    updateStatistics();
    loadLocalContent();
    
    showNotification('Todos os dados foram excluídos.', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '10px',
        color: 'white',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
    });

    // Type-specific styles
    const typeStyles = {
        success: 'linear-gradient(45deg, #4ecdc4, #45b7d1)',
        error: 'linear-gradient(45deg, #ff6b6b, #ff5252)',
        warning: 'linear-gradient(45deg, #ff9a56, #ffd93d)',
        info: 'linear-gradient(45deg, #45b7d1, #4ecdc4)'
    };
    
    notification.style.background = typeStyles[type] || typeStyles.info;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.remove();
    });
}

// Get notification icon
function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

// Make functions globally available
window.filterLocalContent = filterLocalContent;
window.editLocalItem = editLocalItem;
window.deleteLocalItem = deleteLocalItem;
window.exportData = exportData;
window.importData = importData;
window.clearAllData = clearAllData;
