// Função para adicionar conteúdo ao localStorage
document.getElementById('form-adicionar-conteudo').addEventListener('submit', function(e) {
    e.preventDefault();

    const titulo = document.getElementById('titulo').value;
    const categoria = document.getElementById('categoria').value;
    const imagem = document.getElementById('imagem').value;
    const link = document.getElementById('link').value;

    const novoConteudo = { titulo, imagem, link };

    // Recupera os conteúdos já existentes na categoria
    const conteudos = JSON.parse(localStorage.getItem(categoria)) || [];
    conteudos.push(novoConteudo);

    // Atualiza o conteúdo no localStorage
    localStorage.setItem(categoria, JSON.stringify(conteudos));

    alert('Conteúdo adicionado com sucesso!');
    window.location.href = 'index.html'; // Redireciona para a página inicial
});
