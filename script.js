// Função para exibir o conteúdo nas categorias
function displayContent() {
    const categorias = ['filmes', 'series', 'tv-ao-vivo'];

    categorias.forEach(categoria => {
        const categoriaElement = document.getElementById(`categoria-${categoria}`);
        const conteudos = JSON.parse(localStorage.getItem(categoria)) || [];

        conteudos.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('item');
            itemElement.innerHTML = `
                <h3>${item.titulo}</h3>
                <img src="${item.imagem}" alt="${item.titulo}">
                <a href="${item.link}" target="_blank">Assistir</a>
            `;
            categoriaElement.appendChild(itemElement);
        });
    });
}

// Chama a função para exibir os conteúdos na página principal
window.onload = displayContent;
