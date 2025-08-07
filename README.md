# 🎬 KingTV - Plataforma de Filmes e Séries

Uma plataforma moderna e responsiva para descobrir filmes e séries, integrada com a API do The Movie Database (TMDb).

![KingTV](https://img.shields.io/badge/KingTV-Movie%20Platform-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![TMDb](https://img.shields.io/badge/TMDb-API-green)

## ✨ Características

### 🎯 Funcionalidades Principais
- **Descoberta de Conteúdo**: Explore filmes e séries populares, em alta e mais bem avaliados
- **Busca Avançada**: Pesquise por títulos, atores ou qualquer termo relacionado
- **Detalhes Completos**: Visualize informações detalhadas, elenco, trailers e títulos similares
- **Categorização por Gêneros**: Navegue por diferentes gêneros de filmes e séries
- **Interface Responsiva**: Design adaptável para todos os dispositivos

### 🔧 Funcionalidades Técnicas
- **Integração com TMDb API**: Dados atualizados em tempo real
- **Gerenciamento Local**: Adicione e gerencie conteúdo personalizado
- **Painel Administrativo**: Interface completa para administração
- **Design Moderno**: UI/UX contemporâneo com gradientes e animações
- **Performance Otimizada**: Carregamento rápido e eficiente

## 🚀 Como Usar

### Instalação
1. Clone ou baixe o projeto
2. Abra o arquivo `index.html` em um navegador web
3. Pronto! A aplicação está funcionando

### Configuração da API (Opcional)
Para usar sua própria chave da API TMDb:
1. Registre-se em [themoviedb.org](https://www.themoviedb.org/)
2. Obtenha sua chave da API
3. Substitua a chave no arquivo `api-config.js`:
```javascript
API_KEY: 'sua_chave_api_aqui'
```

## 📱 Páginas e Funcionalidades

### Página Principal (`index.html`)
- **Início**: Conteúdo em alta, filmes e séries populares
- **Filmes**: Catálogo completo com filtros (populares, bem avaliados, em cartaz, em breve)
- **Séries**: Catálogo de séries com filtros (populares, bem avaliadas, no ar hoje, em exibição)
- **Gêneros**: Navegação por categorias específicas
- **Busca**: Sistema de pesquisa em tempo real

### Painel Administrativo (`admin.html`)
- **Estatísticas**: Visão geral do conteúdo local
- **Adicionar Conteúdo**: Formulário para adicionar filmes/séries personalizados
- **Gerenciar Conteúdo**: Lista e edição do conteúdo local
- **Importar/Exportar**: Backup e restauração de dados
- **Limpeza de Dados**: Remoção completa de dados locais

## 🎨 Design e Interface

### Paleta de Cores
- **Primária**: Gradientes de azul e verde (`#4ecdc4`, `#45b7d1`)
- **Secundária**: Gradientes de vermelho e coral (`#ff6b6b`, `#ff9a56`)
- **Fundo**: Gradientes escuros (`#0f0f23`, `#1a1a2e`, `#16213e`)
- **Acentos**: Dourado para avaliações (`#ffd700`)

### Características Visuais
- **Glassmorphism**: Efeitos de vidro com backdrop-filter
- **Animações Suaves**: Transições e hover effects
- **Cards Responsivos**: Layout adaptável em grade
- **Modal Interativo**: Detalhes completos em overlay
- **Loading States**: Indicadores de carregamento elegantes

## 🛠️ Estrutura de Arquivos

```
kingtv/
├── index.html              # Página principal
├── admin.html              # Painel administrativo
├── styles.css              # Estilos principais
├── script.js               # JavaScript principal
├── admin.js                # JavaScript do admin
├── api-config.js           # Configuração da API
├── placeholder-image.jpg   # Imagem placeholder
└── README.md               # Documentação
```

## 📡 API Integration

### The Movie Database (TMDb)
- **Base URL**: `https://api.themoviedb.org/3`
- **Imagens**: `https://image.tmdb.org/t/p/`
- **Idioma**: Português brasileiro (`pt-BR`)
- **Endpoints Utilizados**:
  - `/movie/popular` - Filmes populares
  - `/tv/popular` - Séries populares
  - `/trending/all/day` - Conteúdo em alta
  - `/search/multi` - Busca universal
  - `/movie/{id}` - Detalhes do filme
  - `/tv/{id}` - Detalhes da série
  - `/genre/movie/list` - Gêneros de filmes
  - `/genre/tv/list` - Gêneros de séries

## 💾 Armazenamento Local

### LocalStorage
O sistema utiliza localStorage para:
- **Conteúdo Personalizado**: Filmes e séries adicionados localmente
- **Configurações**: Preferências do usuário
- **Cache Temporário**: Otimização de performance

### Estrutura de Dados
```javascript
{
  "filmes": [
    {
      "id": "unique_id",
      "titulo": "Nome do Filme",
      "imagem": "url_da_imagem",
      "link": "url_do_conteudo",
      "descricao": "Descrição opcional",
      "dateAdded": "2025-01-XX"
    }
  ],
  "series": [...],
  "tv-ao-vivo": [...]
}
```

## 🎯 Funcionalidades Avançadas

### Sistema de Busca
- Busca em tempo real
- Resultados unificados (filmes + séries)
- Filtros por tipo de conteúdo
- Sugestões visuais

### Modal de Detalhes
- Informações completas
- Trailer integrado (YouTube)
- Elenco principal
- Títulos similares
- Avaliações e metadados

### Sistema de Filtros
- Por popularidade
- Por avaliação
- Por data de lançamento
- Por gênero
- Por status (em cartaz, em breve, etc.)

## 📱 Responsividade

### Breakpoints
- **Desktop**: > 768px
- **Tablet**: 768px - 480px
- **Mobile**: < 480px

### Adaptações
- Header colapsável em mobile
- Grid responsivo para cards
- Modal adaptável
- Navegação touch-friendly

## 🔧 Personalização

### Cores
Modifique as variáveis CSS no início do arquivo `styles.css`:
```css
:root {
  --primary-color: #4ecdc4;
  --secondary-color: #ff6b6b;
  --accent-color: #45b7d1;
}
```

### API Key
Substitua no arquivo `api-config.js`:
```javascript
const API_CONFIG = {
  API_KEY: 'sua_chave_aqui'
};
```

## 🚀 Melhorias Futuras

### Funcionalidades Planejadas
- [ ] Sistema de favoritos
- [ ] Avaliações de usuários
- [ ] Recomendações personalizadas
- [ ] Modo offline
- [ ] PWA (Progressive Web App)
- [ ] Integração com outros provedores de streaming
- [ ] Sistema de usuários
- [ ] Comentários e reviews

### Melhorias Técnicas
- [ ] Service Workers para cache
- [ ] Lazy loading de imagens
- [ ] Otimização de bundle
- [ ] Testes automatizados
- [ ] CI/CD pipeline

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Créditos

- **TMDb API**: Dados de filmes e séries
- **Font Awesome**: Ícones
- **Design**: Interface inspirada em plataformas de streaming modernas

## 📞 Suporte

Para suporte ou dúvidas:
- Abra uma issue no GitHub
- Entre em contato através do email
- Consulte a documentação da API TMDb

---

**KingTV** - Sua plataforma definitiva para descobrir filmes e séries! 🎬👑