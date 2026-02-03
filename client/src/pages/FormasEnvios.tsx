import { Link } from "wouter";
import { Truck, Package, Clock, MapPin, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

export default function FormasEnvios() {
  return (
    <div className="min-h-screen bg-pink-50">
      {/* Top Bar */}
      <div className="bg-pink-100 border-b border-pink-200">
        <div className="container mx-auto px-4 sm:px-6 py-2">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <div className="flex items-center gap-4 text-pink-800">
              <span className="flex items-center gap-1">
                <Truck className="w-3 h-3" />
                (81) 3000-0000
              </span>
              <span className="hidden sm:block">Seg-Sex: 8h às 18h</span>
            </div>
            <div className="flex items-center gap-3 text-pink-800">
              <Link href="/">
                <a className="hover:text-pink-600 transition flex items-center gap-1">
                  <ArrowLeft className="w-3 h-3" />
                  Voltar
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-pink-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-2 sm:gap-3 hover:opacity-90 transition group">
                <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-2 sm:p-2.5 rounded-xl shadow-md group-hover:shadow-lg transition">
                  <Package className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                    Livia Moda Feminina
                  </h1>
                  <p className="text-xs text-pink-600 font-medium">Formas de Envios</p>
                </div>
              </a>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            📦 Formas de Envios
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conheça as modalidades de entrega disponíveis na Livia Moda Feminina
          </p>
        </div>

        {/* Intro Card */}
        <div className="bg-gradient-to-r from-pink-100 to-pink-50 border-2 border-pink-300 rounded-lg p-6 md:p-8 mb-12">
          <div className="flex items-start gap-4">
            <Truck className="w-8 h-8 text-pink-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Entrega – Correios</h3>
              <p className="text-gray-700 leading-relaxed">
                As entregas são realizadas <strong>exclusivamente pelos Correios</strong>, garantindo segurança, 
                rastreabilidade e confiabilidade em todo o processo. Oferecemos as principais modalidades para 
                atender às suas necessidades de entrega.
              </p>
            </div>
          </div>
        </div>

        {/* Modalidades Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* PAC Card */}
          <div className="bg-white rounded-lg shadow-lg border-2 border-pink-200 hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="bg-gradient-to-r from-pink-400 to-pink-500 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <Package className="w-8 h-8" />
                <h3 className="text-2xl font-bold">PAC</h3>
              </div>
              <p className="text-pink-100 font-semibold">Entrega Econômica</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Prazo Variável</p>
                  <p className="text-sm text-gray-600">O prazo de entrega varia conforme o CEP de destino</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Melhor Custo</p>
                  <p className="text-sm text-gray-600">Opção mais econômica para suas compras</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rastreamento</p>
                  <p className="text-sm text-gray-600">Código de rastreamento disponível após envio</p>
                </div>
              </div>

              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-pink-900">
                  <strong>Ideal para:</strong> Compras sem pressa, com melhor aproveitamento de frete
                </p>
              </div>
            </div>
          </div>

          {/* SEDEX Card */}
          <div className="bg-white rounded-lg shadow-lg border-2 border-pink-300 hover:shadow-xl transition-all duration-300 overflow-hidden ring-2 ring-pink-200">
            <div className="bg-gradient-to-r from-pink-600 to-pink-700 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <Truck className="w-8 h-8" />
                <h3 className="text-2xl font-bold">SEDEX</h3>
              </div>
              <p className="text-pink-100 font-semibold">Entrega Expressa</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Entrega Rápida</p>
                  <p className="text-sm text-gray-600">Prazo reduzido conforme o CEP de destino</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Prioridade</p>
                  <p className="text-sm text-gray-600">Processamento prioritário na entrega</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rastreamento em Tempo Real</p>
                  <p className="text-sm text-gray-600">Acompanhe sua encomenda a todo momento</p>
                </div>
              </div>

              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-pink-900">
                  <strong>Ideal para:</strong> Compras urgentes que precisam chegar rápido
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Process Timeline */}
        <div className="bg-white rounded-lg shadow-lg border-2 border-pink-200 p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Como Funciona o Envio</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                  1
                </div>
                <h4 className="font-semibold text-gray-900 text-center mb-2">Confirmação</h4>
                <p className="text-sm text-gray-600 text-center">
                  Pagamento confirmado
                </p>
              </div>
              {/* Connector */}
              <div className="hidden md:block absolute top-6 left-full w-full h-1 bg-pink-300 transform -translate-y-1/2"></div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                  2
                </div>
                <h4 className="font-semibold text-gray-900 text-center mb-2">Preparação</h4>
                <p className="text-sm text-gray-600 text-center">
                  Até X dias úteis
                </p>
              </div>
              {/* Connector */}
              <div className="hidden md:block absolute top-6 left-full w-full h-1 bg-pink-300 transform -translate-y-1/2"></div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                  3
                </div>
                <h4 className="font-semibold text-gray-900 text-center mb-2">Postagem</h4>
                <p className="text-sm text-gray-600 text-center">
                  Código de rastreamento
                </p>
              </div>
              {/* Connector */}
              <div className="hidden md:block absolute top-6 left-full w-full h-1 bg-pink-300 transform -translate-y-1/2"></div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                  4
                </div>
                <h4 className="font-semibold text-gray-900 text-center mb-2">Entrega</h4>
                <p className="text-sm text-gray-600 text-center">
                  Conforme prazo
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Postagem Info */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Prazo de Postagem</h4>
                <p className="text-gray-700">
                  A postagem ocorre em até <strong>2 dias úteis</strong> após a confirmação do pagamento. 
                  Este prazo é contado a partir do dia útil seguinte à confirmação.
                </p>
              </div>
            </div>
          </div>

          {/* Rastreamento Info */}
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Código de Rastreamento</h4>
                <p className="text-gray-700">
                  Após o envio, será disponibilizado um <strong>código de rastreamento</strong> via e-mail. 
                  Você poderá acompanhar sua encomenda em tempo real.
                </p>
              </div>
            </div>
          </div>

          {/* CEP Info */}
          <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Prazo Conforme CEP</h4>
                <p className="text-gray-700">
                  O prazo de entrega varia conforme o <strong>CEP de destino</strong> e a 
                  <strong> modalidade escolhida</strong> (PAC ou SEDEX).
                </p>
              </div>
            </div>
          </div>

          {/* Responsabilidade Info */}
          <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Responsabilidade</h4>
                <p className="text-gray-700">
                  Possíveis atrasos são de <strong>responsabilidade dos Correios</strong>. 
                  Recomendamos acompanhar seu rastreamento regularmente.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-8 text-center text-white mb-12">
          <h3 className="text-3xl font-bold mb-4">Pronto para Fazer sua Compra?</h3>
          <p className="text-pink-100 mb-6 text-lg">
            Escolha a modalidade que melhor se adequa às suas necessidades
          </p>
          <Link href="/catalogo">
            <a className="inline-block bg-white text-pink-600 hover:bg-pink-50 rounded-lg font-bold py-3 px-8 transition-all duration-300 shadow-lg hover:shadow-xl">
              Ir para o Catálogo
            </a>
          </Link>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-lg border-2 border-pink-200 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Dúvidas Frequentes</h3>

          <div className="space-y-6">
            {/* FAQ Item 1 */}
            <div className="border-b border-pink-200 pb-6">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Qual é a diferença entre PAC e SEDEX?</h4>
              <p className="text-gray-700">
                O <strong>PAC</strong> é a modalidade econômica com prazo maior, ideal para quem não tem pressa. 
                O <strong>SEDEX</strong> é a modalidade expressa com prazo reduzido, perfeita para compras urgentes. 
                Ambas incluem rastreamento.
              </p>
            </div>

            {/* FAQ Item 2 */}
            <div className="border-b border-pink-200 pb-6">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Como rastrear meu pedido?</h4>
              <p className="text-gray-700">
                Após a postagem, você receberá um código de rastreamento por e-mail. Acesse nossa página de 
                <Link href="/rastreamento">
                  <a className="text-pink-600 font-bold hover:text-pink-700"> rastreamento</a>
                </Link> e digite o código para acompanhar sua encomenda em tempo real.
              </p>
            </div>

            {/* FAQ Item 3 */}
            <div className="border-b border-pink-200 pb-6">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Quanto tempo leva para postar meu pedido?</h4>
              <p className="text-gray-700">
                A postagem ocorre em até <strong>2 dias úteis</strong> após a confirmação do pagamento. 
                Este prazo é contado a partir do dia útil seguinte à confirmação do seu pedido.
              </p>
            </div>

            {/* FAQ Item 4 */}
            <div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">E se meu pedido atrasar?</h4>
              <p className="text-gray-700">
                Possíveis atrasos são de responsabilidade dos Correios. Recomendamos acompanhar seu rastreamento. 
                Se houver problemas, entre em contato conosco pelo telefone <strong>(81) 3000-0000</strong>.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-pink-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>© 2026 Livia Moda Feminina. Todos os direitos reservados.</p>
          <p className="mt-2">Formas de Envios - Correios</p>
        </div>
      </footer>
    </div>
  );
}
