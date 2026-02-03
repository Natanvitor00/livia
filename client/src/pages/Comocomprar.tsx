import React from 'react';
import { Link } from "wouter";
import { ArrowLeft, ShoppingBag, MessageCircle, ClipboardList, Truck, CreditCard, Package } from 'lucide-react';

interface StepCardProps {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  badge: string;
  isWhatsApp?: boolean;
}

const StepCard: React.FC<StepCardProps> = ({ number, icon, title, description, badge, isWhatsApp = false }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-pink-500">
      {/* Número do passo */}
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 text-white text-xl font-bold mb-6 shadow-md">
        {number}
      </div>

      {/* Ícone */}
      <div className="text-4xl mb-4 opacity-90">
        {icon}
      </div>

      {/* Título */}
      <h3 className="text-xl font-semibold text-pink-600 mb-3">
        {title}
      </h3>

      {/* Descrição */}
      <p className="text-gray-600 text-base leading-relaxed mb-4">
        {description}
      </p>

      {/* Badge */}
      <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
        isWhatsApp 
          ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700 border border-green-300' 
          : 'bg-gradient-to-r from-pink-100 to-pink-50 text-pink-600 border border-pink-300'
      }`}>
        {badge}
      </span>
    </div>
  );
};

export default function Comocomprar() {
  const steps: StepCardProps[] = [
    {
      number: 1,
      icon: '🛍️',
      title: 'Escolha o Produto',
      description: 'Navegue pelos nossos produtos e selecione aquele que melhor atende às suas necessidades.',
      badge: 'Explore nosso catálogo',
      isWhatsApp: false,
    },
    {
      number: 2,
      icon: '💬',
      title: 'Fale com um Atendente',
      description: 'Clique no botão de WhatsApp e você será direcionado para um atendimento 1x1 personalizado com nosso time.',
      badge: '📱 Atendimento via WhatsApp',
      isWhatsApp: true,
    },
    {
      number: 3,
      icon: '📋',
      title: 'Informe seus Dados',
      description: 'Compartilhe seu endereço e informações necessárias para a entrega do seu pedido com nosso atendente.',
      badge: 'Dados seguros',
      isWhatsApp: false,
    },
    {
      number: 4,
      icon: '🚚',
      title: 'Escolha a Forma de Envio',
      description: 'Selecione entre as opções PAC ou SEDEX (Correios) conforme sua preferência com o atendente.',
      badge: 'Entrega confiável',
      isWhatsApp: false,
    },
    {
      number: 5,
      icon: '💳',
      title: 'Finalize o Pagamento',
      description: 'Escolha sua forma de pagamento preferida e finalize a compra diretamente com o atendente no WhatsApp.',
      badge: '✓ Pagamento seguro',
      isWhatsApp: true,
    },
    {
      number: 6,
      icon: '📦',
      title: 'Acompanhe seu Pedido',
      description: 'Após o envio, você receberá o código de rastreamento para acompanhar sua entrega em tempo real.',
      badge: 'Rastreamento completo',
      isWhatsApp: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Botão Voltar */}
        <div className="mb-8">
          <Link href="/">
            <a className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold transition-colors group">
              <div className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md transition-all">
                <ArrowLeft className="w-5 h-5" />
              </div>
              Voltar para o Início
            </a>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-pink-600 mb-4">
            Como Comprar
          </h1>
          <p className="text-lg sm:text-xl text-pink-700 font-light max-w-2xl mx-auto">
            Siga estes simples passos para realizar sua compra com segurança e praticidade
          </p>
        </div>

        {/* Grid de Passos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: `fadeInUp 0.6s ease-out forwards`,
              }}
            >
              <StepCard {...step} />
            </div>
          ))}
        </div>
      </div>

      {/* Animação CSS */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
