import { Link, useLocation } from "wouter";
import { 
  ShoppingCart, Shield, CheckCircle2, Eye, EyeOff, Building2, Mail, Lock, User, 
  ArrowRight, AlertCircle, Phone, MapPin, CreditCard, ArrowLeft, Store
} from "lucide-react";
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Cadastro() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    // Dados Pessoais e Acesso
    nomeCompleto: "",
    email: "",
    telefone: "",
    senha: "",
    confirmarSenha: "",
    
    // Dados da Empresa
    nomeFantasia: "",
    cnpj: "",
    cep: "",
    cidade: "",
    estado: ""
  });

  const [validations, setValidations] = useState({
    cnpjValid: null as boolean | null,
    cepValid: null as boolean | null,
    passwordMatch: true,
    passwordStrength: 0
  });

  // Formatação de CNPJ
  const formatCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .slice(0, 18);
  };

  // Formatação de Telefone
  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 10) {
      return numbers
        .replace(/^(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    }
    return numbers
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15);
  };

  // Formatação de CEP
  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
  };

  // Validações
  const validateCNPJ = (cnpj: string) => {
    const numbers = cnpj.replace(/\D/g, '');
    if (numbers.length === 14) {
      // Validação básica de CNPJ (pode adicionar lógica de dígitos verificadores)
      setValidations(prev => ({ ...prev, cnpjValid: true }));
    } else if (numbers.length > 0) {
      setValidations(prev => ({ ...prev, cnpjValid: false }));
    } else {
      setValidations(prev => ({ ...prev, cnpjValid: null }));
    }
  };

  const fetchCEP = async (cep: string) => {
    const numbers = cep.replace(/\D/g, '');
    if (numbers.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${numbers}/json/`);
        const data = await response.json();
        
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            cidade: data.localidade,
            estado: data.uf
          }));
          setValidations(prev => ({ ...prev, cepValid: true }));
        } else {
          setValidations(prev => ({ ...prev, cepValid: false }));
        }
      } catch (err) {
        setValidations(prev => ({ ...prev, cepValid: false }));
      }
    } else if (numbers.length > 0) {
      setValidations(prev => ({ ...prev, cepValid: false }));
    } else {
      setValidations(prev => ({ ...prev, cepValid: null }));
    }
  };

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    setValidations(prev => ({ ...prev, passwordStrength: strength }));
  };

  const checkPasswordMatch = (password: string, confirm: string) => {
    setValidations(prev => ({ 
      ...prev, 
      passwordMatch: !confirm || password === confirm 
    }));
  };

  const getPasswordStrengthColor = () => {
    const { passwordStrength } = validations;
    if (passwordStrength === 0) return "bg-gray-200";
    if (passwordStrength === 1) return "bg-red-500";
    if (passwordStrength === 2) return "bg-orange-500";
    if (passwordStrength === 3) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = () => {
    const { passwordStrength } = validations;
    if (passwordStrength === 0) return "";
    if (passwordStrength === 1) return "Fraca";
    if (passwordStrength === 2) return "Média";
    if (passwordStrength === 3) return "Boa";
    return "Forte";
  };

  const nextStep = () => {
    // Validar campos do Step 1 antes de prosseguir
    if (!formData.nomeCompleto || !formData.email || !formData.telefone || !formData.senha || !formData.confirmarSenha) {
      setError("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    if (!validations.passwordMatch) {
      setError("As senhas não coincidem");
      return;
    }

    if (validations.passwordStrength < 2) {
      setError("Use uma senha mais forte (mínimo: 8 caracteres, 1 maiúscula, 1 número)");
      return;
    }

    setError("");
    if (step < 2) setStep(step + 1);
  };

  const prevStep = () => {
    setError("");
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validações finais
    if (!formData.nomeFantasia || !formData.cnpj || !formData.cep || !formData.cidade || !formData.estado) {
      setError("Por favor, preencha todos os campos obrigatórios da empresa");
      setLoading(false);
      return;
    }

    if (validations.cnpjValid !== true) {
      setError("CNPJ inválido");
      setLoading(false);
      return;
    }

    try {
      // Criar usuário no Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.senha
      );

      // Atualizar perfil com nome
      await updateProfile(userCredential.user, {
        displayName: formData.nomeCompleto
      });

      // Aqui você pode salvar os dados da empresa no Firestore
      // Exemplo:
      // await setDoc(doc(db, "empresas", userCredential.user.uid), {
      //   nomeFantasia: formData.nomeFantasia,
      //   cnpj: formData.cnpj,
      //   telefone: formData.telefone,
      //   endereco: {
      //     cep: formData.cep,
      //     cidade: formData.cidade,
      //     estado: formData.estado
      //   },
      //   criadoEm: new Date()
      // });

      console.log("Cadastro bem-sucedido:", {
        usuario: userCredential.user,
        empresa: {
          nomeFantasia: formData.nomeFantasia,
          cnpj: formData.cnpj,
          telefone: formData.telefone,
          cep: formData.cep,
          cidade: formData.cidade,
          estado: formData.estado
        }
      });

      // Redirecionar para dashboard
      setLocation("/dashboard");
      
    } catch (err: any) {
      console.error("Erro no cadastro:", err);
      
      // Mensagens de erro em português
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("Este email já está cadastrado");
          break;
        case "auth/invalid-email":
          setError("Email inválido");
          break;
        case "auth/operation-not-allowed":
          setError("Operação não permitida");
          break;
        case "auth/weak-password":
          setError("Senha muito fraca. Use no mínimo 6 caracteres");
          break;
        default:
          setError("Erro ao criar conta. Tente novamente.");
      }
      
      // Voltar para o step 1 se o erro for relacionado ao email/senha
      if (["auth/email-already-in-use", "auth/invalid-email", "auth/weak-password"].includes(err.code)) {
        setStep(1);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      
      console.log("Cadastro com Google bem-sucedido:", userCredential.user);
      
      // Redirecionar para dashboard
      setLocation("/dashboard");
      
    } catch (err: any) {
      console.error("Erro no cadastro com Google:", err);
      setError("Erro ao fazer cadastro com Google. Tente novamente.");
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
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">Fábrica de Roupas</h1>
                <p className="text-xs text-pink-600 hidden sm:block">Atacado B2B</p>
              </div>
            </a>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 px-4 py-6 sm:py-12">
        <div className="max-w-2xl mx-auto">
          
          {/* Progress Bar */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center justify-between mb-3">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div className={`
                    w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-base sm:text-lg transition-all
                    ${step >= s 
                      ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-lg' 
                      : 'bg-gray-200 text-gray-400'
                    }
                  `}>
                    {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
                  </div>
                  {s < 2 && (
                    <div className={`
                      flex-1 h-1.5 mx-2 sm:mx-3 rounded transition-all
                      ${step > s ? 'bg-gradient-to-r from-pink-500 to-rose-600' : 'bg-gray-200'}
                    `} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm sm:text-base text-gray-600 px-2">
              <span className={step === 1 ? 'font-semibold text-pink-600' : ''}>Dados Pessoais</span>
              <span className={step === 2 ? 'font-semibold text-pink-600' : ''}>Dados da Empresa</span>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-2xl border border-pink-200/50 overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-pink-500 to-rose-600 px-6 sm:px-8 py-5 sm:py-6 text-white">
              <h1 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">
                {step === 1 && "Criar sua Conta"}
                {step === 2 && "Dados da Empresa"}
              </h1>
              <p className="text-sm sm:text-base text-pink-100">
                {step === 1 && "Preencha seus dados para começar"}
                {step === 2 && "Informações da sua empresa"}
              </p>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-8">
              
              {/* Error Message */}
              {error && (
                <div className="mb-6 flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl animate-fadeIn">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Step 1: Dados Pessoais */}
              {step === 1 && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Nome Completo *</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.nomeCompleto}
                        onChange={(e) => setFormData({ ...formData, nomeCompleto: e.target.value })}
                        placeholder="João Silva Santos"
                        disabled={loading}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="seu@email.com"
                        disabled={loading}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Telefone/Celular *</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: formatPhone(e.target.value) })}
                        placeholder="(11) 99999-9999"
                        maxLength={15}
                        disabled={loading}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Senha *</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.senha}
                        onChange={(e) => {
                          setFormData({ ...formData, senha: e.target.value });
                          calculatePasswordStrength(e.target.value);
                          checkPasswordMatch(e.target.value, formData.confirmarSenha);
                        }}
                        placeholder="••••••••"
                        disabled={loading}
                        className="w-full pl-12 pr-12 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={loading}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {formData.senha && (
                      <div className="space-y-2">
                        <div className="flex gap-1">
                          {[...Array(4)].map((_, i) => (
                            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${
                              i < validations.passwordStrength ? getPasswordStrengthColor() : "bg-gray-200"
                            }`} />
                          ))}
                        </div>
                        <p className="text-xs text-gray-600">
                          Força: <span className="font-semibold">{getPasswordStrengthText()}</span>
                          {validations.passwordStrength < 4 && (
                            <span className="text-gray-500"> (use maiúsculas, números e símbolos)</span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Confirmar Senha *</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        required
                        value={formData.confirmarSenha}
                        onChange={(e) => {
                          setFormData({ ...formData, confirmarSenha: e.target.value });
                          checkPasswordMatch(formData.senha, e.target.value);
                        }}
                        placeholder="••••••••"
                        disabled={loading}
                        className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                          !validations.passwordMatch ? "border-red-500 focus:ring-red-500" :
                          "border-gray-200 focus:ring-pink-500 focus:border-pink-500"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={loading}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {!validations.passwordMatch && formData.confirmarSenha && (
                      <p className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        As senhas não coincidem
                      </p>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="relative pt-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">Ou cadastre-se com</span>
                    </div>
                  </div>

                  {/* Google Signup */}
                  <button
                    type="button"
                    onClick={handleGoogleSignup}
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
              )}

              {/* Step 2: Dados da Empresa */}
              {step === 2 && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Nome da Empresa *</label>
                    <div className="relative">
                      <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.nomeFantasia}
                        onChange={(e) => setFormData({ ...formData, nomeFantasia: e.target.value })}
                        placeholder="Loja da Moda Ltda"
                        disabled={loading}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">CNPJ *</label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.cnpj}
                        onChange={(e) => {
                          const formatted = formatCNPJ(e.target.value);
                          setFormData({ ...formData, cnpj: formatted });
                          validateCNPJ(formatted);
                        }}
                        placeholder="00.000.000/0000-00"
                        maxLength={18}
                        disabled={loading}
                        className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                          validations.cnpjValid === true ? "border-green-500 focus:ring-green-500" :
                          validations.cnpjValid === false ? "border-red-500 focus:ring-red-500" :
                          "border-gray-200 focus:ring-pink-500 focus:border-pink-500"
                        }`}
                      />
                      {validations.cnpjValid === true && (
                        <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                      )}
                      {validations.cnpjValid === false && (
                        <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                      )}
                    </div>
                    {validations.cnpjValid === false && (
                      <p className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        CNPJ deve ter 14 dígitos
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2 sm:col-span-1">
                      <label className="block text-sm font-semibold text-gray-700">CEP *</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={formData.cep}
                          onChange={(e) => {
                            const formatted = formatCEP(e.target.value);
                            setFormData({ ...formData, cep: formatted });
                            fetchCEP(formatted);
                          }}
                          placeholder="00000-000"
                          maxLength={9}
                          disabled={loading}
                          className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                            validations.cepValid === true ? "border-green-500 focus:ring-green-500" :
                            validations.cepValid === false ? "border-red-500 focus:ring-red-500" :
                            "border-gray-200 focus:ring-pink-500 focus:border-pink-500"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 sm:col-span-1">
                      <label className="block text-sm font-semibold text-gray-700">Cidade *</label>
                      <input
                        type="text"
                        required
                        value={formData.cidade}
                        onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                        placeholder="São Paulo"
                        disabled={loading}
                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </div>
                    
                    <div className="space-y-2 sm:col-span-1">
                      <label className="block text-sm font-semibold text-gray-700">Estado *</label>
                      <select
                        required
                        value={formData.estado}
                        onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                        disabled={loading}
                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition outline-none text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="">Selecione</option>
                        {["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"].map(uf => (
                          <option key={uf} value={uf}>{uf}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="flex items-start gap-3 p-4 bg-pink-50 border border-pink-200 rounded-xl">
                      <input 
                        type="checkbox" 
                        required 
                        id="terms" 
                        disabled={loading}
                        className="mt-1 w-4 h-4 text-pink-600 rounded focus:ring-pink-500 disabled:cursor-not-allowed" 
                      />
                      <label htmlFor="terms" className="text-sm text-gray-700">
                        Concordo com os <a href="#" className="text-pink-600 font-semibold hover:underline">Termos de Uso</a> e <a href="#" className="text-pink-600 font-semibold hover:underline">Política de Privacidade</a>
                      </label>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                      <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-green-800">
                        <span className="font-semibold">Seus dados estão seguros.</span> Utilizamos criptografia SSL e estamos em conformidade com a LGPD.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-4 pt-6 border-t border-gray-200 mt-8">
                {step > 1 && (
                  <button 
                    type="button" 
                    onClick={prevStep} 
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Voltar
                  </button>
                )}
                
                {step < 2 ? (
                  <button 
                    type="button" 
                    onClick={nextStep} 
                    disabled={loading}
                    className="flex-1 group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-xl hover:from-pink-600 hover:to-rose-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continuar
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="flex-1 group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Criando conta...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        Criar Conta
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="text-center pt-6 border-t border-gray-200 mt-6">
                <p className="text-sm text-gray-600">
                  Já tem uma conta?{" "}
                  <Link href="/login">
                    <a className="text-pink-600 font-semibold hover:underline">Fazer Login</a>
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Trust Indicators */}
          <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm text-gray-600">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-pink-600" />
              </div>
              <span className="text-xs">Dados Protegidos</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-xs">Processo Rápido</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs">Conta B2B</span>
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
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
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
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}