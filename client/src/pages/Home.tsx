import { Link } from "wouter";
import { 
  ShoppingCart, Search, User, Heart, Crown, Package, Truck, Shield, 
  FileText, CreditCard, MapPin, HelpCircle, ArrowRight, CheckCircle, 
  Zap, Clock, TrendingUp, Store, Phone, Mail, Sparkles, Star
} from "lucide-react";

export default function Home() {
  const isLoggedIn = false; // Simulação - verificar estado real de login

  const handleProtectedAction = (e: React.MouseEvent, action: string) => {
    if (!isLoggedIn) {
      e.preventDefault();
      window.location.href = '/login';
    }
  };

  const announcementPhrases = [
    { icon: <Truck className="w-4 h-4" />, text: "ENTREGA GRÁTIS A PARTIR DE R$2000" },
    { icon: <Sparkles className="w-4 h-4" />, text: "PROMOÇÕES ESPECIAIS TODA SEMANA" },
    { icon: <Shield className="w-4 h-4" />, text: "COMPRA 100% SEGURA E GARANTIDA" },
    { icon: <Star className="w-4 h-4" />, text: "QUALIDADE PREMIUM DIRETO DA FÁBRICA" },
    { icon: <Clock className="w-4 h-4" />, text: "ENVIO IMEDIATO PARA TODO O BRASIL" },
    { icon: <Zap className="w-4 h-4" />, text: "ATENDIMENTO PERSONALIZADO VIA WHATSAPP" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Scrolling Announcement Bar - APERFEIÇOADA */}
      <div className="bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 text-white overflow-hidden border-b border-pink-400 shadow-sm">
        <div className="py-2.5">
          <div className="animate-scrollText whitespace-nowrap font-bold text-xs sm:text-sm tracking-wider flex items-center">
            {/* Duplicado para loop infinito suave */}
            {[...announcementPhrases, ...announcementPhrases].map((phrase, index) => (
              <span key={index} className="inline-flex items-center mx-12 uppercase">
                <span className="mr-2 text-pink-200">{phrase.icon}</span>
                {phrase.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/">
              <a className="flex items-center gap-2 sm:gap-3 hover:opacity-90 transition group">
                <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-2 sm:p-2.5 rounded-xl shadow-md group-hover:shadow-lg transition">
                  <Crown className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                    Livia Moda Feminina
                  </h1>
                  <p className="text-xs text-pink-600 font-medium">Atacado & B2B</p>
                </div>
              </a>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Busque por produtos, categorias..."
                  className="w-full pl-5 pr-12 py-3 border-2 border-pink-300 rounded-full focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition text-gray-700 placeholder-pink-400/70"
                />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-pink-600 text-white p-2.5 rounded-full hover:from-pink-600 hover:to-pink-700 transition shadow-md">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href="/login">
                <a className="flex flex-col items-center gap-1 px-2 sm:px-3 py-2 hover:bg-pink-50 rounded-lg transition group">
                  <User className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-pink-600 transition" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-pink-600 hidden sm:block">Login</span>
                </a>
              </Link>
              
              <Link href="/cadastro">
                <a className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold rounded-lg hover:from-pink-600 hover:to-pink-700 transition shadow-md hover:shadow-lg text-sm">
                  Cadastre-se
                </a>
              </Link>

              <button 
                onClick={(e) => handleProtectedAction(e, 'favoritos')}
                className="flex flex-col items-center gap-1 px-2 sm:px-3 py-2 hover:bg-pink-50 rounded-lg transition group relative"
              >
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-pink-600 transition" />
                <span className="text-xs font-medium text-gray-700 group-hover:text-pink-600 hidden sm:block">Favoritos</span>
              </button>

              <button 
                onClick={(e) => handleProtectedAction(e, 'carrinho')}
                className="flex flex-col items-center gap-1 px-2 sm:px-3 py-2 hover:bg-pink-50 rounded-lg transition group relative"
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-pink-600 transition" />
                  <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    0
                  </span>
                </div>
                <span className="text-xs font-medium text-gray-700 group-hover:text-pink-600 hidden sm:block">Carrinho</span>
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-3">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar produtos..."
                className="w-full pl-4 pr-11 py-2.5 border-2 border-pink-300 rounded-full focus:outline-none focus:border-pink-500 transition text-gray-700 text-sm placeholder-pink-400/70"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-pink-600 text-white p-2 rounded-full">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Menu - ATUALIZADO */}
      <nav className="bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 shadow-md">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto py-1 scrollbar-hide">
            <Link href="/catalogo">
              <a className="flex items-center gap-2 px-3 sm:px-4 py-3 text-white hover:bg-white/20 rounded-lg transition whitespace-nowrap text-sm sm:text-base font-medium">
                <Store className="w-4 h-4" />
                <span>Catálogo</span>
              </a>
            </Link>
            
            <Link href="/como-comprar">
              <a className="flex items-center gap-2 px-3 sm:px-4 py-3 text-white hover:bg-white/20 rounded-lg transition whitespace-nowrap text-sm sm:text-base font-medium">
                <HelpCircle className="w-4 h-4" />
                <span>Como Comprar</span>
              </a>
            </Link>

            <Link href="/formas-envios">
              <a className="flex items-center gap-2 px-3 sm:px-4 py-3 text-white hover:bg-white/20 rounded-lg transition whitespace-nowrap text-sm sm:text-base font-medium">
                <Truck className="w-4 h-4" />
                <span>Formas de Envio</span>
              </a>
            </Link>

            <Link href="/atendimento">
              <a className="flex items-center gap-2 px-3 sm:px-4 py-3 text-white hover:bg-white/20 rounded-lg transition whitespace-nowrap text-sm sm:text-base font-medium">
                <Phone className="w-4 h-4" />
                <span>Atendimento</span>
              </a>
            </Link>

            <Link href="/rastreamento">
              <a className="flex items-center gap-2 px-3 sm:px-4 py-3 text-white hover:bg-white/20 rounded-lg transition whitespace-nowrap text-sm sm:text-base font-medium">
                <Package className="w-4 h-4" />
                <span>Rastrear Pedido</span>
              </a>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-white to-pink-50/50 py-12 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 bg-pink-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 relative">
          <div className="max-w-5xl mx-auto text-center">
            {/* Banner Infantil e Juvenil - Design Compacto */}
            <div className="relative mb-8 sm:mb-10 overflow-hidden max-w-4xl mx-auto">
              <div className="relative bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-2xl p-0.5 shadow-xl">
                <div className="bg-white rounded-2xl px-6 py-4 relative overflow-hidden">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-pink-300/20 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-purple-300/20 to-transparent rounded-full translate-x-1/2 translate-y-1/2"></div>
                  
                  {/* Stars */}
                  <div className="absolute top-2 left-4 animate-pulse">
                    <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                  </div>
                  <div className="absolute top-3 right-6 animate-pulse" style={{animationDelay: '0.5s'}}>
                    <svg className="w-3 h-3 text-pink-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-2 left-8 animate-pulse" style={{animationDelay: '1s'}}>
                    <svg className="w-3 h-3 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-2 right-4 animate-pulse" style={{animationDelay: '1.5s'}}>
                    <svg className="w-4 h-4 text-yellow-300" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                    </svg>
                  </div>
                  
                  {/* Main Content - Horizontal Layout */}
                  <div className="flex items-center justify-center gap-3">
                    {/* Crown Icon */}
                    <Crown className="w-8 h-8 text-pink-500 flex-shrink-0" />
                    
                    {/* Text */}
                    <div className="flex items-center gap-2">
                      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic leading-none">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600">
                          infantil
                        </span>
                      </h2>
                      <span className="text-xl sm:text-2xl font-bold text-pink-500">&</span>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic leading-none">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600">
                          juvenil
                        </span>
                      </h2>
                    </div>
                    
                    {/* Crown Icon Right */}
                    <Crown className="w-8 h-8 text-purple-500 flex-shrink-0" />
                  </div>
                </div>
              </div>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Moda Feminina
              <span className="block text-pink-600 mt-2">Direto da Fábrica</span>
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
             Moda premium para lojistas que buscam margem e qualidade.
            Catálogo aberto para visualização. Cadastro necessário apenas para acessar preços de atacado.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/cadastro">
                <a className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-lg font-bold rounded-xl hover:from-pink-600 hover:to-pink-700 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  Cadastre-se Grátis
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </a>
              </Link>
              <Link href="/catalogo">
                <a className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-pink-300 text-pink-600 text-lg font-bold rounded-xl hover:bg-pink-50 transition shadow-sm hover:shadow-md">
                  Ver Catálogo
                </a>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-12 pt-8 border-t border-pink-200">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-pink-600" />
                <span className="text-sm text-gray-600 font-medium">CNPJ Verificado</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-pink-600" />
                <span className="text-sm text-gray-600 font-medium">Compra Segura</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-pink-600" />
                <span className="text-sm text-gray-600 font-medium">Entrega Rápida</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-pink-600" />
                <span className="text-sm text-gray-600 font-medium">Suporte 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center">
            <div className="space-y-2">
              <div className="text-5xl sm:text-6xl font-bold text-white">500+</div>
              <div className="text-pink-100 text-lg font-medium">Lojistas Ativos</div>
              <div className="text-pink-200 text-sm">Confiam em nós</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl sm:text-6xl font-bold text-white">2.000+</div>
              <div className="text-pink-100 text-lg font-medium">Produtos</div>
              <div className="text-pink-200 text-sm">No catálogo</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl sm:text-6xl font-bold text-white">24h</div>
              <div className="text-pink-100 text-lg font-medium">Entrega</div>
              <div className="text-pink-200 text-sm">Todo o Brasil</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Por Que Escolher a Livia?</h3>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Tudo o que sua loja precisa em um só lugar
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-pink-50 to-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-pink-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Cadastro Verificado</h4>
              <p className="text-gray-600 leading-relaxed">
                Validação completa de CNPJ para garantir transações seguras e profissionais.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-pink-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Preços de Fábrica</h4>
              <p className="text-gray-600 leading-relaxed">
                Sem intermediários. Melhores margens para você lucrar mais com suas vendas.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-pink-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                <Truck className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Entrega Expressa</h4>
              <p className="text-gray-600 leading-relaxed">
                Logística eficiente com entrega em até 24h para todo o Brasil.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-pink-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Pagamento Seguro</h4>
              <p className="text-gray-600 leading-relaxed">
                Diversas formas de pagamento com total segurança e proteção de dados.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-pink-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Qualidade Premium</h4>
              <p className="text-gray-600 leading-relaxed">
                Peças de alta qualidade que seus clientes vão amar e voltar a comprar.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-pink-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
                <HelpCircle className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Suporte Dedicado</h4>
              <p className="text-gray-600 leading-relaxed">
                Equipe especializada pronta para ajudar você a crescer seu negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-pink-600 via-pink-500 to-pink-600">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <Crown className="w-16 h-16 sm:w-20 sm:h-20 text-white mx-auto mb-6" />
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Comece a Vender Hoje Mesmo
            </h3>
            <p className="text-lg sm:text-xl text-pink-100 mb-10 leading-relaxed">
              Cadastre-se gratuitamente e tenha acesso imediato ao nosso catálogo completo 
              com centenas de produtos de moda infantil feminina.
            </p>
            <Link href="/cadastro">
              <a className="group inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-white text-pink-600 text-lg font-bold rounded-xl hover:bg-gray-50 transition shadow-2xl hover:shadow-3xl">
                Criar Minha Conta Grátis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </a>
            </Link>
            <p className="text-pink-200 text-sm mt-6">
              ✓ Sem taxas de adesão • ✓ Sem mensalidade • ✓ Cancele quando quiser
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <Crown className="w-5 h-5 text-pink-500" />
                Livia Moda Feminina
              </h4>
              <p className="text-sm leading-relaxed">
                Atacado de moda infantil feminina com qualidade e preços que cabem no seu bolso.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Institucional</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/sobre"><a className="hover:text-pink-400 transition">Sobre Nós</a></Link></li>
                <li><Link href="/como-comprar"><a className="hover:text-pink-400 transition">Como Comprar</a></Link></li>
                <li><Link href="/politicas"><a className="hover:text-pink-400 transition">Políticas</a></Link></li>
                <li><Link href="/termos"><a className="hover:text-pink-400 transition">Termos de Uso</a></Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Atendimento</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/formas-envio"><a className="hover:text-pink-400 transition">Formas de Envio</a></Link></li>
                <li><Link href="/formas-pagamento"><a className="hover:text-pink-400 transition">Formas de Pagamento</a></Link></li>
                <li><Link href="/rastreamento"><a className="hover:text-pink-400 transition">Rastrear Pedido</a></Link></li>
                <li><Link href="/faq"><a className="hover:text-pink-400 transition">FAQ</a></Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-pink-500" />
                  (81) 3000-0000
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 text-pink-500" />
                  contato@livinha.com.br
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-pink-500" />
                  Caruaru - PE
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2024 Livia Moda Feminina - Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes scrollText {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scrollText {
          display: inline-block;
          animation: scrollText 30s linear infinite;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
