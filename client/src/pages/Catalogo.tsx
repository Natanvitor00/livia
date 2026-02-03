import { Link } from "wouter";
import { Store, Search, Star, Filter, Lock } from "lucide-react";
import { useState } from "react";

const produtos = [
  { 
    id: 1, 
    nome: "Camiseta Básica Premium", 
    preco: 25.90, 
    categoria: "Camisetas",
    avaliacao: 4.8,
    estoque: 150,
    imagem: "https://placehold.co/300x400/fce7f3/be185d?text=Camiseta+Premium",
    descricao: "Camiseta de algodão 100% com acabamento premium"
  },
  { 
    id: 2, 
    nome: "Calça Jeans Slim", 
    preco: 89.90, 
    categoria: "Calças",
    avaliacao: 4.9,
    estoque: 87,
    imagem: "https://placehold.co/300x400/fce7f3/be185d?text=Calça+Slim",
    descricao: "Calça jeans slim fit com design moderno"
  },
  { 
    id: 3, 
    nome: "Jaqueta de Couro Genuíno", 
    preco: 199.90, 
    categoria: "Jaquetas",
    avaliacao: 5.0,
    estoque: 32,
    imagem: "https://placehold.co/300x400/fce7f3/be185d?text=Jaqueta+Couro",
    descricao: "Jaqueta de couro genuíno com forro de seda"
  },
  { 
    id: 4, 
    nome: "Vestido Floral Elegante", 
    preco: 119.90, 
    categoria: "Vestidos",
    avaliacao: 4.7,
    estoque: 56,
    imagem: "https://placehold.co/300x400/fce7f3/be185d?text=Vestido+Floral",
    descricao: "Vestido floral com tecido premium e acabamento refinado"
  },
  { 
    id: 5, 
    nome: "Short Jeans Casual", 
    preco: 59.90, 
    categoria: "Shorts",
    avaliacao: 4.6,
    estoque: 124,
    imagem: "https://placehold.co/300x400/fce7f3/be185d?text=Short+Jeans",
    descricao: "Short jeans casual perfeito para o verão"
  },
  { 
    id: 6, 
    nome: "Blusa Social Executiva", 
    preco: 79.90, 
    categoria: "Blusas",
    avaliacao: 4.9,
    estoque: 98,
    imagem: "https://placehold.co/300x400/fce7f3/be185d?text=Blusa+Social",
    descricao: "Blusa social com tecido premium para ambiente corporativo"
  },
];

const categorias = ["Todas", "Camisetas", "Calças", "Jaquetas", "Vestidos", "Shorts", "Blusas"];

export default function Catalogo() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");
  const [busca, setBusca] = useState("");

  const produtosFiltrados = produtos.filter(produto => {
    const matchCategoria = categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;
    const matchBusca = produto.nome.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      {/* Header Premium */}
      <header className="bg-white shadow-md border-b-4 border-rose-400">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-80 transition">
              <div className="bg-gradient-to-br from-rose-400 to-rose-600 p-2 rounded-lg">
                <Store className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-rose-700 bg-clip-text text-transparent">
                  Fábrica B2B
                </h1>
                <p className="text-xs text-rose-600 font-semibold">Qualidade Premium</p>
              </div>
            </a>
          </Link>
          
          {/* Botão de Ajuda/Como Comprar no lugar do carrinho */}
          <Link href="/como-comprar">
            <a className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 font-bold rounded-full hover:bg-rose-100 transition border border-rose-200">
              <span className="text-sm">Como Comprar?</span>
            </a>
          </Link>
        </div>
      </header>

      {/* Banner Promocional */}
      <div className="bg-gradient-to-r from-rose-400 via-rose-500 to-rose-600 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-2">Catálogo Exclusivo B2B</h2>
          <p className="text-rose-100 text-lg">Produtos Premium com Qualidade Garantida</p>
        </div>
      </div>

      {/* Search e Filtros */}
      <div className="bg-white border-b border-rose-100 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          {/* Barra de Busca */}
          <div className="relative max-w-2xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-rose-400" />
            <input
              type="text"
              placeholder="Buscar produtos por nome..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition bg-rose-50 placeholder-rose-400"
            />
          </div>

          {/* Filtro por Categoria */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-rose-600 flex-shrink-0" />
            <div className="flex gap-2 flex-wrap">
              {categorias.map((categoria) => (
                <button
                  key={categoria}
                  onClick={() => setCategoriaSelecionada(categoria)}
                  className={`px-5 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                    categoriaSelecionada === categoria
                      ? "bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg"
                      : "bg-rose-100 text-rose-700 hover:bg-rose-200"
                  }`}
                >
                  {categoria}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Produtos */}
      <div className="container mx-auto px-4 py-12">
        {produtosFiltrados.length > 0 ? (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                {categoriaSelecionada === "Todas" ? "Todos os Produtos" : categoriaSelecionada}
              </h2>
              <p className="text-rose-600 font-semibold mt-2">
                {produtosFiltrados.length} produto{produtosFiltrados.length !== 1 ? "s" : ""} encontrado{produtosFiltrados.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {produtosFiltrados.map((produto) => (
                <Link key={produto.id} href="/login">
                  <a className="group">
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      {/* Imagem com Badge */}
                      <div className="relative overflow-hidden bg-rose-50 h-72">
                        <img
                          src={produto.imagem}
                          alt={produto.nome}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-rose-500 to-rose-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                          {produto.estoque > 0 ? `${produto.estoque} em estoque` : "Indisponível"}
                        </div>
                      </div>

                      {/* Conteúdo do Card */}
                      <div className="p-6">
                        {/* Categoria */}
                        <p className="text-rose-600 text-xs font-bold uppercase tracking-wider mb-2">
                          {produto.categoria}
                        </p>

                        {/* Nome */}
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-rose-600 transition">
                          {produto.nome}
                        </h3>

                        {/* Descrição */}
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {produto.descricao}
                        </p>

                        {/* Avaliação */}
                        <div className="flex items-center gap-2 mb-4">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(produto.avaliacao)
                                    ? "fill-rose-400 text-rose-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-semibold text-gray-700">
                            {produto.avaliacao}
                          </span>
                        </div>

                        {/* Preço Bloqueado e Botão */}
                        <div className="flex items-center justify-between pt-4 border-t border-rose-100">
                          <div className="flex items-center gap-2 bg-rose-50 px-4 py-2 rounded-lg">
                            <Lock className="w-5 h-5 text-rose-600" />
                            <div>
                              <p className="text-xs text-rose-600 font-bold uppercase tracking-wider">Preço</p>
                              <p className="text-sm text-rose-700 font-semibold">Faça login para ver</p>
                            </div>
                          </div>
                          <Link href="/login">
                            <a className="px-6 py-3 bg-gradient-to-r from-rose-500 to-rose-600 text-white font-bold rounded-lg hover:from-rose-600 hover:to-rose-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 inline-block">
                              Ver Detalhes
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-rose-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Nenhum produto encontrado</h3>
            <p className="text-gray-600">Tente ajustar seus filtros ou termos de busca</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-rose-900 to-rose-800 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Store className="w-6 h-6" />
                Fábrica B2B
              </h4>
              <p className="text-rose-100">Qualidade premium para seu negócio</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Informações</h4>
              <ul className="space-y-2 text-rose-100">
                <li><a href="#" className="hover:text-white transition">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
                <li><a href="#" className="hover:text-white transition">Política de Privacidade</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Suporte</h4>
              <ul className="space-y-2 text-rose-100">
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Envios</a></li>
                <li><a href="#" className="hover:text-white transition">Devoluções</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-rose-700 pt-8 text-center text-rose-100">
            <p>&copy; 2024 Fábrica B2B. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
