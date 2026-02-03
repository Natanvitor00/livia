import { Link } from "wouter";
import { useState } from 'react';
import { Search, AlertCircle, Package, Calendar, MapPin, Truck, Clock, CheckCircle2, ArrowLeft, Crown } from 'lucide-react';

interface TrackingEvent {
  id: string;
  status: string;
  date: string;
  time: string;
  location: string;
  description: string;
  completed: boolean;
}

export default function Rastreamento() {
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [trackingCode, setTrackingCode] = useState('');
  const [trackingData, setTrackingData] = useState<{
    trackingCode: string;
    sender: string;
    recipient: string;
    estimatedDelivery: string;
    currentStatus: string;
    progressPercentage: number;
    events: TrackingEvent[];
  } | null>(null);

  const mockTrackingData = {
    'AA123456789BR': {
      trackingCode: 'AA123456789BR',
      sender: 'Livia Moda Feminina - São Paulo, SP',
      recipient: 'João Silva - Rio de Janeiro, RJ',
      estimatedDelivery: '05 de Fevereiro, 2026',
      currentStatus: 'Saiu para Entrega',
      progressPercentage: 85,
      events: [
        {
          id: '1',
          status: 'Postado',
          date: '01/02/2026',
          time: '10:30',
          location: 'São Paulo, SP',
          description: 'Seu pedido foi postado nos Correios',
          completed: true,
        },
        {
          id: '2',
          status: 'Em Trânsito',
          date: '02/02/2026',
          time: '14:15',
          location: 'Centro de Distribuição - Campinas, SP',
          description: 'Seu pedido está em trânsito para o destino',
          completed: true,
        },
        {
          id: '3',
          status: 'Em Trânsito',
          date: '03/02/2026',
          time: '08:45',
          location: 'Centro de Distribuição - Rio de Janeiro, RJ',
          description: 'Seu pedido chegou ao centro de distribuição local',
          completed: true,
        },
        {
          id: '4',
          status: 'Saiu para Entrega',
          date: '04/02/2026',
          time: '09:20',
          location: 'Rio de Janeiro, RJ',
          description: 'Seu pedido saiu para entrega hoje',
          completed: true,
        },
        {
          id: '5',
          status: 'Entregue',
          date: '05/02/2026',
          time: '--:--',
          location: 'Rio de Janeiro, RJ',
          description: 'Aguardando entrega',
          completed: false,
        },
      ],
    },
    'BB987654321BR': {
      trackingCode: 'BB987654321BR',
      sender: 'Livia Moda Feminina - São Paulo, SP',
      recipient: 'Maria Santos - Belo Horizonte, MG',
      estimatedDelivery: '08 de Fevereiro, 2026',
      currentStatus: 'Em Trânsito',
      progressPercentage: 50,
      events: [
        {
          id: '1',
          status: 'Postado',
          date: '02/02/2026',
          time: '11:00',
          location: 'São Paulo, SP',
          description: 'Seu pedido foi postado nos Correios',
          completed: true,
        },
        {
          id: '2',
          status: 'Em Trânsito',
          date: '03/02/2026',
          time: '16:30',
          location: 'Centro de Distribuição - Ribeirão Preto, SP',
          description: 'Seu pedido está em trânsito',
          completed: true,
        },
        {
          id: '3',
          status: 'Em Trânsito',
          date: '04/02/2026',
          time: '--:--',
          location: 'Em rota para Belo Horizonte',
          description: 'Seu pedido está em rota para o destino',
          completed: false,
        },
        {
          id: '4',
          status: 'Saiu para Entrega',
          date: '--/--/----',
          time: '--:--',
          location: '--',
          description: 'Aguardando chegada ao centro de distribuição local',
          completed: false,
        },
        {
          id: '5',
          status: 'Entregue',
          date: '--/--/----',
          time: '--:--',
          location: '--',
          description: 'Aguardando entrega',
          completed: false,
        },
      ],
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;

    setIsSearching(true);
    setSearchError('');

    setTimeout(() => {
      const data = mockTrackingData[trackingCode as keyof typeof mockTrackingData];
      if (data) {
        setTrackingData(data);
        setSearchError('');
      } else {
        setTrackingData(null);
        setSearchError('Código de rastreamento não encontrado. Verifique e tente novamente.');
      }
      setIsSearching(false);
    }, 800);
  };

  const handleNewSearch = () => {
    setTrackingData(null);
    setSearchError('');
    setTrackingCode('');
  };

  const statusIcons: Record<string, React.ReactNode> = {
    'Postado': <Package className="w-5 h-5" />,
    'Em Trânsito': <Truck className="w-5 h-5" />,
    'Saiu para Entrega': <MapPin className="w-5 h-5" />,
    'Entregue': <CheckCircle2 className="w-5 h-5" />,
    'Pendente': <Clock className="w-5 h-5" />,
  };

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
              <span className="text-pink-300">|</span>
              <Link href="/ajuda">
                <a className="hover:text-pink-600 transition">Ajuda</a>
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
                  <Crown className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                    Livia Moda Feminina
                  </h1>
                  <p className="text-xs text-pink-600 font-medium">Rastreamento de Pedidos</p>
                </div>
              </a>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        {!trackingData ? (
          // Search View
          <div className="max-w-2xl mx-auto">
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Rastreie seu Pedido
                </h2>
                <p className="text-gray-600">
                  Digite o código de rastreamento dos Correios para acompanhar sua entrega
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                    placeholder="Ex: AA123456789BR"
                    className="w-full px-4 py-3 pl-12 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500 transition-colors bg-white text-gray-900 placeholder-gray-400"
                    disabled={isSearching}
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <button
                  type="submit"
                  disabled={isSearching || !trackingCode.trim()}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSearching ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Rastreando...
                    </>
                  ) : (
                    <>
                      <Search size={20} />
                      Rastrear Pedido
                    </>
                  )}
                </button>
              </form>

              {searchError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-900">Erro ao rastrear</p>
                    <p className="text-sm text-red-700">{searchError}</p>
                  </div>
                </div>
              )}

              <div className="bg-pink-100 border border-pink-300 rounded-lg p-4">
                <p className="text-sm text-pink-900">
                  💡 <strong>Dica:</strong> Você encontra o código de rastreamento na sua nota fiscal ou no e-mail de confirmação do pedido.
                </p>
              </div>
            </div>

            {/* Example codes */}
            <div className="mt-8 p-4 bg-pink-100 rounded-lg border border-pink-300">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Códigos de exemplo para teste:</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setTrackingCode('AA123456789BR');
                    setTimeout(() => handleSubmit({ preventDefault: () => {} } as any), 0);
                  }}
                  className="text-xs bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600 transition-colors"
                >
                  AA123456789BR
                </button>
                <button
                  onClick={() => {
                    setTrackingCode('BB987654321BR');
                    setTimeout(() => handleSubmit({ preventDefault: () => {} } as any), 0);
                  }}
                  className="text-xs bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600 transition-colors"
                >
                  BB987654321BR
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Tracking Results View
          <div className="space-y-8">
            <button
              onClick={handleNewSearch}
              className="bg-transparent border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white rounded-lg font-semibold transition-all duration-300 px-4 py-2 text-sm"
            >
              ← Novo Rastreamento
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Order Info */}
              <div className="lg:col-span-1 space-y-6">
                {/* Tracking Code */}
                <div className="bg-gradient-to-r from-pink-100 to-pink-50 rounded-lg p-4 border border-pink-300">
                  <p className="text-sm text-pink-800 mb-1">Código de Rastreamento</p>
                  <p className="text-2xl font-bold text-pink-600 font-mono">{trackingData.trackingCode}</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">Progresso da Entrega</p>
                    <p className="text-sm font-bold text-pink-600">{trackingData.progressPercentage}%</p>
                  </div>
                  <div className="w-full h-2 bg-pink-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-500 to-pink-600 rounded-full transition-all duration-500"
                      style={{ width: `${trackingData.progressPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Status Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Current Status */}
                  <div className="bg-white rounded-lg shadow-md border border-pink-200 hover:shadow-lg transition-all duration-300 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Truck className="w-5 h-5 text-pink-500" />
                      <p className="text-sm text-gray-600">Status Atual</p>
                    </div>
                    <p className="text-lg font-semibold text-gray-900">{trackingData.currentStatus}</p>
                  </div>

                  {/* Estimated Delivery */}
                  <div className="bg-white rounded-lg shadow-md border border-pink-200 hover:shadow-lg transition-all duration-300 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="w-5 h-5 text-pink-500" />
                      <p className="text-sm text-gray-600">Entrega Estimada</p>
                    </div>
                    <p className="text-lg font-semibold text-gray-900">{trackingData.estimatedDelivery}</p>
                  </div>

                  {/* Sender */}
                  <div className="bg-white rounded-lg shadow-md border border-pink-200 hover:shadow-lg transition-all duration-300 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <MapPin className="w-5 h-5 text-pink-500" />
                      <p className="text-sm text-gray-600">Remetente</p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{trackingData.sender}</p>
                  </div>

                  {/* Recipient */}
                  <div className="bg-white rounded-lg shadow-md border border-pink-200 hover:shadow-lg transition-all duration-300 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-5 h-5 text-pink-500" />
                      <p className="text-sm text-gray-600">Destinatário</p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{trackingData.recipient}</p>
                  </div>
                </div>
              </div>

              {/* Right Column - Timeline */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg p-6 border border-pink-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Histórico de Rastreamento
                  </h2>
                  <div className="space-y-6">
                    {trackingData.events.map((event, index) => (
                      <div key={event.id} className="relative">
                        {/* Timeline connector */}
                        {index < trackingData.events.length - 1 && (
                          <div
                            className={`absolute left-6 top-12 w-1 h-16 ${
                              event.completed ? 'bg-pink-500' : 'bg-pink-200'
                            }`}
                          />
                        )}

                        {/* Timeline item */}
                        <div className="flex gap-4">
                          {/* Timeline dot */}
                          <div className="flex-shrink-0">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                                event.completed
                                  ? 'bg-pink-500 text-white'
                                  : 'bg-pink-200 text-pink-600'
                              }`}
                            >
                              {statusIcons[event.status] || <Package className="w-5 h-5" />}
                            </div>
                          </div>

                          {/* Timeline content */}
                          <div className="flex-1 pt-1">
                            <div className="bg-pink-50 rounded-lg p-4 border border-pink-200 hover:shadow-md transition-all duration-300">
                              <div className="flex items-start justify-between mb-2">
                                <h3
                                  className={`font-semibold text-base ${
                                    event.completed ? 'text-pink-600' : 'text-gray-900'
                                  }`}
                                >
                                  {event.status}
                                </h3>
                                <span className="text-xs font-medium text-pink-700 bg-pink-100 px-2 py-1 rounded">
                                  {event.date}
                                </span>
                              </div>

                              <p className="text-sm text-gray-600 mb-2">{event.time}</p>
                              <p className="text-sm font-medium text-gray-900 mb-1">
                                📍 {event.location}
                              </p>
                              <p className="text-sm text-gray-600">{event.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="bg-pink-100 border border-pink-300 rounded-lg p-4 text-center">
              <p className="text-sm text-pink-900">
                ℹ️ Informações atualizadas em tempo real. Para mais detalhes, visite o site dos Correios.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-pink-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>© 2026 Livia Moda Feminina. Todos os direitos reservados.</p>
          <p className="mt-2">Rastreamento de Pedidos via Correios</p>
        </div>
      </footer>
    </div>
  );
}
