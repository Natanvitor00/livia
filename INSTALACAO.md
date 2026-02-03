# 🎯 INSTRUÇÕES DE INSTALAÇÃO

## ⚠️ IMPORTANTE - LEIA ANTES DE COMEÇAR

Este projeto foi criado com a estrutura correta para o Tailwind funcionar perfeitamente!

## 📥 Passo a Passo

### 1. Baixe o projeto

Baixe a pasta `fabrica-b2b` completa para o seu computador.

### 2. Abra o terminal na pasta do projeto

```bash
cd fabrica-b2b
```

### 3. Instale as dependências

```bash
npm install
```

**Aguarde a instalação terminar!** Isso pode levar alguns minutos.

### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

### 5. Abra o navegador

O Vite vai abrir automaticamente o navegador em `http://localhost:5173`

Se não abrir automaticamente, acesse manualmente essa URL.

## ✅ Verificando se funcionou

Se tudo deu certo, você verá:

- ✅ A página inicial com design colorido e estilizado
- ✅ Botões azuis com hover
- ✅ Layout responsivo
- ✅ Todas as cores e estilos do Tailwind funcionando

## ❌ Se não funcionar

1. **Certifique-se de estar na pasta correta** (`fabrica-b2b/`)
2. **Delete as pastas de cache e reinstale:**

```bash
rm -rf node_modules .vite
npm install
npm run dev
```

No Windows:
```bash
rmdir /s /q node_modules
rmdir /s /q .vite
npm install
npm run dev
```

3. **Force refresh no navegador:** `Ctrl + Shift + R` (ou `Ctrl + F5`)

## 📂 Estrutura Importante

```
fabrica-b2b/
├── client/                          ← Aqui está o frontend
│   ├── src/
│   ├── index.html
│   ├── tailwind.config.js          ← Configuração do Tailwind
│   └── postcss.config.js           ← Configuração do PostCSS
├── vite.config.ts                   ← Configuração do Vite (raiz)
└── package.json                     ← Dependências (raiz)
```

**NÃO MOVA** os arquivos `tailwind.config.js` e `postcss.config.js` de dentro da pasta `client/`!

## 🚀 Comandos Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria versão de produção
npm run preview  # Visualiza versão de produção
```

## 💡 Dicas

- Sempre rode `npm run dev` da pasta **raiz** (`fabrica-b2b/`)
- O Vite irá automaticamente injetar o CSS do Tailwind
- Não é necessário adicionar `<link>` para CSS no HTML
- O hot reload está ativado (salve e veja as mudanças automaticamente)

## 📞 Problemas?

Se ainda tiver problemas, verifique:

1. Node.js está instalado? (`node -v` deve mostrar v16+)
2. npm está instalado? (`npm -v`)
3. Você está na pasta correta?
4. Todas as dependências foram instaladas?

---

**Pronto! Agora é só desenvolver! 🎉**
