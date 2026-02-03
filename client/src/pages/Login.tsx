import { Link, useLocation } from "wouter";
import { ShoppingCart, Mail, Lock, Eye, EyeOff, ArrowRight, Shield, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    senha: ""
  });
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.senha
      );
      
      console.log("Login bem-sucedido:", userCredential.user);
      
      // Redirecionar para dashboard
      setLocation("/dashboard");
      
    } catch (err: any) {
      console.error("Erro no login:", err);
      
      // Mensagens de erro em português
      switch (err.code) {
        case "auth/invalid-email":
          setError("Email inválido");
          break;
        case "auth/user-disabled":
          setError("Usuário desativado");
          break;
        case "auth/user-not-found":
          setError("Usuário não encontrado");
          break;
        case "auth/wrong-password":
          setError("Senha incorreta");
          break;
        case "auth/invalid-credential":
          setError("Email ou senha incorretos");
          break;
        default:
          setError("Erro ao fazer login. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      
      console.log("Login com Google bem-sucedido:", userCredential.user);
      
      // Redirecionar para dashboard
      setLocation("/dashboard");
      
    } catch (err: any) {
      console.error("Erro no login com Google:", err);
      setError("Erro ao fazer login com Google. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50/30 to-pink-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-rose-400/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-fuchsia-400/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-pink-200/50 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <Link href="/">
            <a className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition w-fit">
              <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-1.5 sm:p-2 rounded-lg">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">Livia Fábrica de Roupas</h1>
                <p className="text-xs text-pink-600 hidden sm:block">Atacado B2B</p>
              </div>
            </a>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center px-4 py-8 sm:py-12 min-h-[calc(100vh-80px)]">
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 items-center">
          
          {/* Left Side - Benefits */}
          <div className="hidden md:block space-y-8 animate-fadeIn">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Bem-vindo de volta!
              </h2>
              <p className="text-lg text-gray-600">
                Acesse sua conta e continue comprando no atacado com os melhores preços do mercado.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-pink-200/50 transform hover:scale-105 transition duration-300">
                <div className="bg-pink-100 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Acesso Seguro</h3>
                  <p className="text-sm text-gray-600">Login protegido com criptografia de ponta</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-pink-200/50 transform hover:scale-105 transition duration-300 animation-delay-200">
                <div className="bg-rose-100 p-3 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Pedidos Rápidos</h3>
                  <p className="text-sm text-gray-600">Histórico salvo e checkout facilitado</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-pink-200/50 transform hover:scale-105 transition duration-300 animation-delay-400">
                <div className="bg-fuchsia-100 p-3 rounded-lg">
                  <ShoppingCart className="w-6 h-6 text-fuchsia-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Preços Exclusivos</h3>
                  <p className="text-sm text-gray-600">Descontos especiais para clientes cadastrados</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-pink-200/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">500+</div>
                <div className="text-xs text-gray-600 mt-1">Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">24h</div>
                <div className="text-xs text-gray-600 mt-1">Entrega</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">40%</div>
                <div className="text-xs text-gray-600 mt-1">Margem</div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full animate-slideInRight">
            <div className="bg-white rounded-2xl shadow-2xl border border-pink-200/50 overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-pink-500 to-rose-600 px-6 sm:px-8 py-6 sm:py-8 text-white text-center">
                <h1 className="text-3xl sm:text-4xl font-bold mb-2">Entrar</h1>
                <p className="text-pink-100">Acesse sua conta B2B</p>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                {/* Error Message */}
                {error && (
                  <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seu@email.com"
                      disabled={loading}
                      className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 text-sm sm:text-base disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Senha */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-semibold text-gray-700">
                      Senha
                    </label>
                    <a href="#" className="text-sm text-pink-600 hover:text-pink-700 font-medium hover:underline">
                      Esqueceu?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={formData.senha}
                      onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                      placeholder="••••••••"
                      disabled={loading}
                      className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 text-sm sm:text-base disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition disabled:cursor-not-allowed"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    disabled={loading}
                    className="w-4 h-4 text-pink-600 rounded focus:ring-pink-500 border-gray-300 disabled:cursor-not-allowed"
                  />
                  <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer">
                    Manter conectado
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-gradient-to-r from-pink-500 to-rose-600 text-white py-3.5 sm:py-4 rounded-xl font-bold hover:from-pink-600 hover:to-rose-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Entrando...
                    </>
                  ) : (
                    <>
                      Entrar na Conta
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Ou</span>
                  </div>
                </div>

                {/* Google Login */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continuar com Google
                  </button>
                </div>

                {/* Security Note */}
                <div className="flex items-center gap-2 p-4 bg-pink-50 border border-pink-200 rounded-xl">
                  <Shield className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  <p className="text-xs text-pink-800">
                    <span className="font-semibold">Conexão segura.</span> Seus dados são protegidos com SSL 256 bits.
                  </p>
                </div>

                {/* Register Link */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-sm sm:text-base text-gray-600">
                    Não tem uma conta?{" "}
                    <Link href="/cadastro">
                      <a className="text-pink-600 font-semibold hover:text-pink-700 hover:underline transition">
                        Criar Conta Grátis
                      </a>
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verificado</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Criptografado</span>
              </div>
            </div>

            {/* Mobile Stats */}
            <div className="md:hidden mt-8 grid grid-cols-3 gap-4 bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-pink-200/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">500+</div>
                <div className="text-xs text-gray-600 mt-1">Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">24h</div>
                <div className="text-xs text-gray-600 mt-1">Entrega</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">40%</div>
                <div className="text-xs text-gray-600 mt-1">Margem</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}