import { Link, useParams } from "wouter";
import { ShoppingCart, ArrowLeft, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function DetalheProduto() {
  const params = useParams();
  const [quantidade, setQuantidade] = useState(1);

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
          <Link href="/carrinho">
            <a className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </a>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <Link href="/catalogo">
          <a className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao catálogo
          </a>
        </Link>

        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-lg shadow-lg p-8">
          {/* Image */}
          <div>
            <img
              src="https://placehold.co/600x800/e2e8f0/475569?text=Produto"
              alt="Produto"
              className="w-full rounded-lg"
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Camiseta Básica Premium
            </h1>
            <p className="text-gray-600 text-lg mb-6">
              Camiseta de alta qualidade, 100% algodão, confortável e durável. Perfeita
              para revenda.
            </p>

            <div className="mb-6">
              <span className="text-5xl font-bold text-blue-600">R$ 25,90</span>
              <span className="text-gray-500 ml-2">por unidade</span>
            </div>

            <div className="border-t border-b py-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Tamanhos disponíveis:</h3>
              <div className="flex gap-2">
                {["P", "M", "G", "GG"].map((tam) => (
                  <button
                    key={tam}
                    className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition"
                  >
                    {tam}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Quantidade:</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
                  className="p-2 border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-2xl font-bold w-16 text-center">{quantidade}</span>
                <button
                  onClick={() => setQuantidade(quantidade + 1)}
                  className="p-2 border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
