# Fábrica de Roupas B2B

Plataforma B2B para venda de roupas no atacado direto da fábrica.

## 🚀 Como Rodar o Projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

O projeto estará rodando em `http://localhost:5173`

### 3. Build para produção

```bash
npm run build
```

### 4. Preview do build

```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
fabrica-b2b/
├── client/                        # Frontend
│   ├── src/
│   │   ├── components/           # Componentes reutilizáveis
│   │   │   └── ui/              # Componentes de UI (shadcn/ui)
│   │   ├── pages/               # Páginas da aplicação
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Cadastro.tsx
│   │   │   ├── Catalogo.tsx
│   │   │   ├── DetalheProduto.tsx
│   │   │   ├── Carrinho.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/            # Context API
│   │   │   └── ThemeContext.tsx
│   │   ├── lib/                 # Utilitários
│   │   │   └── utils.ts
│   │   ├── App.tsx              # Componente principal
│   │   ├── main.tsx             # Ponto de entrada
│   │   └── index.css            # Estilos globais (Tailwind)
│   ├── public/                  # Assets estáticos
│   ├── index.html               # HTML principal
│   ├── tailwind.config.js       # Configuração do Tailwind
│   └── postcss.config.js        # Configuração do PostCSS
├── server/                       # Backend (futuro)
├── vite.config.ts               # Configuração do Vite
├── tsconfig.json                # Configuração do TypeScript
└── package.json                 # Dependências do projeto
```

## 🛠️ Tecnologias

- **React 18** - Biblioteca UI
- **TypeScript** - Superset do JavaScript
- **Vite** - Build tool
- **Tailwind CSS** - Framework CSS
- **Wouter** - Router leve para React
- **Lucide React** - Ícones

## 📄 Páginas

- `/` - Home com apresentação da plataforma
- `/login` - Login de usuários
- `/cadastro` - Cadastro de novos usuários
- `/catalogo` - Listagem de produtos
- `/produto/:id` - Detalhes do produto
- `/carrinho` - Carrinho de compras

## 🎨 Features

- ✅ Design responsivo
- ✅ Tema claro/escuro (via Context API)
- ✅ Roteamento com Wouter
- ✅ Tailwind CSS configurado
- ✅ TypeScript configurado
- ✅ Estrutura escalável

## 📝 Próximos Passos

- [ ] Integração com backend
- [ ] Autenticação de usuários
- [ ] Sistema de carrinho funcional
- [ ] Pagamento online
- [ ] Área do cliente
- [ ] Painel administrativo

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📞 Contato

Para dúvidas ou sugestões, entre em contato.
