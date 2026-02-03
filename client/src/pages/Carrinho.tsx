import { Link } from "wouter";
import { ShoppingCart, Trash2, ArrowLeft } from "lucide-react";

export default function Carrinho() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <ShoppingCart className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Fábrica B2B</h1>
            </a>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <Link href="/catalogo">
          <a className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            Continuar comprando
          </a>
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">Carrinho de Compras</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Empty State */}
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Seu carrinho está vazio
              </h2>
              <p className="text-gray-600 mb-6">
                Adicione produtos ao carrinho para continuar
              </p>
              <Link href="/catalogo">
                <a className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                  Ver Catálogo
                </a>
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Resumo do Pedido</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">R$ 0,00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frete:</span>
                  <span className="font-semibold">R$ 0,00</span>
                </div>
                <div className="border-t pt-4 flex justify-between">
                  <span className="text-xl font-bold">Total:</span>
                  <span className="text-xl font-bold text-blue-600">R$ 0,00</span>
                </div>
              </div>

              <button
                disabled
                className="w-full bg-gray-300 text-gray-500 py-3 rounded-lg font-semibold cursor-not-allowed"
              >
                Finalizar Pedido
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
