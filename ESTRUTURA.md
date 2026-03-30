# Main Library - Estrutura do Projeto

## 📁 Organização de Diretórios

```
/workspace/
├── index.html              # Página inicial
├── educacao.html           # Página de livros educacionais
├── ebook.html              # Página de ebooks
├── aprender.html           # Página de cursos gratuitos
├── contatos.html           # Página de contato
│
├── css/                    # Folhas de estilo
│   ├── estilo_home.css
│   ├── estilo_educacao.css
│   ├── estilo_ebook.css
│   ├── estilo_aprender.css
│   └── estilo_contatos.css
│
├── js/                     # Código JavaScript
│   ├── main.js             # Módulo principal (ES6)
│   ├── script.js           # Versão legada (para compatibilidade)
│   └── modules/            # Módulos ES6
│       ├── slider.js       # Slider automático de banners
│       ├── menu.js         # Menu mobile responsivo
│       ├── animations.js   # Animações de scroll
│       └── utils.js        # Funções utilitárias
│
├── components/             # Componentes HTML reutilizáveis
│   ├── header.html         # Cabeçalho padrão
│   └── footer.html         # Rodapé padrão
│
├── imagens/                # Assets de imagem
│   ├── banner-topo.jpg
│   ├── banner1.jpg, banner2.jpg
│   ├── card*.jpg
│   └── logos de redes sociais
│
└── doc/                    # Documentação
    ├── briefing.txt
    └── wireframe.jpeg
```

## 🔄 Melhorias Implementadas

### 1. **Modularização do JavaScript**
O código JavaScript foi reestruturado em módulos ES6:
- `slider.js`: Controle do slider de banners
- `menu.js`: Menu responsivo para mobile
- `animations.js`: Animações de scroll e hover
- `utils.js`: Funções utilitárias (contador de visitas, fade-in, etc.)
- `main.js`: Módulo principal que integra tudo

### 2. **Componentização HTML**
Header e footer foram extraídos para componentes reutilizáveis em `/components/`

### 3. **Como Usar a Nova Estrutura**

#### Opção A: Usando módulos ES6 (recomendado para projetos modernos)
```html
<script type="module" src="js/main.js"></script>
```

#### Opção B: Usando versão legada (compatibilidade com navegadores antigos)
```html
<script src="js/script.js" defer></script>
```

## 📝 Próximos Passos Sugeridos

1. **Implementar build system**: Usar Webpack, Vite ou Rollup para bundling dos módulos ES6
2. **Adicionar CSS modular**: Organizar estilos em componentes
3. **Implementar search real**: Conectar a função `searchBooks()` a uma API
4. **Melhorar acessibilidade**: Adicionar ARIA labels e navegação por teclado
5. **Otimizar imagens**: Comprimir assets para melhor performance

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- LocalStorage (para contador de visitas)

## 📄 Licença

Desenvolvido para curso Técnico de Informática - Somente para fins educativos.
