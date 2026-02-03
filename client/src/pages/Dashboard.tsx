import { Link, useLocation } from "wouter";
import { 
  ShoppingCart, Package, TrendingUp, Users, DollarSign, 
  Bell, Search, Menu, LogOut, User, Settings, Heart, 
  ShoppingBag, ChevronRight, AlertCircle, CheckCircle2,
  Clock, Star, Box, CreditCard, MapPin, Phone
} from "lucide-react";
import { useState, useEffect } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        // Usuário não logado, redirecionar para login
        setLocation("/login");
      }
    });

    return () => unsubscribe();
  }, [setLocation]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setLocation("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50/30 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Carregando seu dashboard...</p>
        </div>
      </div>
    );
  }

  // Mock data - substitua com dados reais do Firestore
  const stats = {
    pedidosMes: 48,
    totalGasto: 125840.50,
    produtosFavoritos: 23,
    pedidosPendentes: 3
  };

  const pedidosRecentes = [
    { id: "#12847", data: "2 dias atrás", valor: 2450.00, status: "Em transporte", items: 150 },
    { id: "#12846", data: "5 dias atrás", valor: 3200.00, status: "Entregue", items: 200 },
    { id: "#12845", data: "1 semana atrás", valor: 1850.00, status: "Entregue", items: 120 }
  ];

  const produtosPopulares = [
    { nome: "Camiseta Básica", vendas: 450, preco: 12.90, imagem: "👕" },
    { nome: "Calça Jeans", vendas: 320, preco: 45.00, imagem: "👖" },
    { nome: "Vestido Floral", vendas: 280, preco: 38.50, imagem: "👗" },
    { nome: "Blusa Manga Longa", vendas: 210, preco: 22.00, imagem: "👚" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50/30 to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/dashboard">
              <a className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition">
                <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-1.5 sm:p-2 rounded-lg">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900">Fábrica de Roupas</h1>
                  <p className="text-xs text-pink-600 hidden sm:block">Atacado B2B</p>
                </div>
              </a>
            </Link>

            {/* Navigation - Desktop */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/dashboard">
                <a className="text-sm font-semibold text-pink-600 hover:text-pink-700 transition">
                  Dashboard
                </a>
              </Link>
              <Link href="/produtos">
                <a className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">
                  Produtos
                </a>
              </Link>
              <Link href="/pedidos">
                <a className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">
                  Meus Pedidos
                </a>
              </Link>
              <Link href="/favoritos">
                <a className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">
                  Favoritos
                </a>
              </Link>
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-3 sm:gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
              </button>

              <Link href="/carrinho">
                <a className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    3
                  </span>
                </a>
              </Link>

              <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {user?.displayName || "Usuário"}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-white font-bold hover:shadow-lg transition"
                  >
                    {user?.displayName?.charAt(0).toUpperCase() || "U"}
                  </button>
                  
                  {/* Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-200 animate-fadeIn">
                      <div className="p-2">
                        <Link href="/perfil">
                          <a className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition">
                            <User className="w-4 h-4 text-gray-600" />
                            <span className="text-sm text-gray-700">Meu Perfil</span>
                          </a>
                        </Link>
                        <Link href="/configuracoes">
                          <a className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition">
                            <Settings className="w-4 h-4 text-gray-600" />
                            <span className="text-sm text-gray-700">Configurações</span>
                          </a>
                        </Link>
                        <div className="border-t border-gray-200 my-2"></div>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2 hover:bg-red-50 rounded-lg transition text-left"
                        >
                          <LogOut className="w-4 h-4 text-red-600" />
                          <span className="text-sm text-red-600 font-medium">Sair</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl p-6 sm:p-8 text-white mb-6 sm:mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Bem-vindo, {user?.displayName?.split(' ')[0] || "Parceiro"}! 👋
            </h2>
            <p className="text-pink-100 text-sm sm:text-base mb-4">
              Aqui está um resumo da sua atividade e pedidos recentes
            </p>
            <Link href="/produtos">
              <a className="inline-flex items-center gap-2 bg-white text-pink-600 px-6 py-2.5 rounded-lg font-semibold hover:bg-pink-50 transition">
                Ver Catálogo
                <ChevronRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Pedidos do Mês */}
          <div className="bg-white rounded-xl p-6 border border-gray-200/50 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                +12%
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stats.pedidosMes}</h3>
            <p className="text-sm text-gray-600">Pedidos este mês</p>
          </div>

          {/* Total Gasto */}
          <div className="bg-white rounded-xl p-6 border border-gray-200/50 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                +8%
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
              R$ {stats.totalGasto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h3>
            <p className="text-sm text-gray-600">Total gasto</p>
          </div>

          {/* Favoritos */}
          <div className="bg-white rounded-xl p-6 border border-gray-200/50 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stats.produtosFavoritos}</h3>
            <p className="text-sm text-gray-600">Produtos favoritos</p>
          </div>

          {/* Pendentes */}
          <div className="bg-white rounded-xl p-6 border border-gray-200/50 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              {stats.pedidosPendentes > 0 && (
                <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                  Atenção
                </span>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stats.pedidosPendentes}</h3>
            <p className="text-sm text-gray-600">Pedidos pendentes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Pedidos Recentes */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200/50 overflow-hidden">
              <div className="p-6 border-b border-gray-200/50 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Pedidos Recentes</h3>
                  <p className="text-sm text-gray-500 mt-1">Acompanhe seus últimos pedidos</p>
                </div>
                <Link href="/pedidos">
                  <a className="text-sm font-semibold text-pink-600 hover:text-pink-700 flex items-center gap-1">
                    Ver todos
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>
              <div className="divide-y divide-gray-200/50">
                {pedidosRecentes.map((pedido) => (
                  <div key={pedido.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-pink-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{pedido.id}</p>
                          <p className="text-xs text-gray-500">{pedido.data}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        pedido.status === "Entregue" 
                          ? "bg-green-50 text-green-700" 
                          : "bg-blue-50 text-blue-700"
                      }`}>
                        {pedido.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{pedido.items} itens</span>
                        <span className="font-semibold text-gray-900">
                          R$ {pedido.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <button className="text-sm font-medium text-pink-600 hover:text-pink-700">
                        Detalhes →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Produtos Populares */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200/50 overflow-hidden mb-6">
              <div className="p-6 border-b border-gray-200/50">
                <h3 className="text-lg font-bold text-gray-900">Mais Vendidos</h3>
                <p className="text-sm text-gray-500 mt-1">Produtos em destaque</p>
              </div>
              <div className="divide-y divide-gray-200/50">
                {produtosPopulares.map((produto, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-lg flex items-center justify-center text-2xl">
                        {produto.imagem}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">{produto.nome}</p>
                        <p className="text-xs text-gray-500">{produto.vendas} vendas</p>
                      </div>
                      <p className="text-sm font-bold text-pink-600">
                        R$ {produto.preco.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-gray-200/50">
                <Link href="/produtos">
                  <a className="block text-center text-sm font-semibold text-pink-600 hover:text-pink-700">
                    Ver catálogo completo →
                  </a>
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Ações Rápidas</h3>
              <div className="space-y-3">
                <Link href="/produtos">
                  <a className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition backdrop-blur-sm">
                    <ShoppingBag className="w-5 h-5" />
                    <span className="text-sm font-medium">Novo Pedido</span>
                  </a>
                </Link>
                <Link href="/pedidos">
                  <a className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition backdrop-blur-sm">
                    <Package className="w-5 h-5" />
                    <span className="text-sm font-medium">Rastrear Pedido</span>
                  </a>
                </Link>
                <Link href="/suporte">
                  <a className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition backdrop-blur-sm">
                    <Phone className="w-5 h-5" />
                    <span className="text-sm font-medium">Falar com Suporte</span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}