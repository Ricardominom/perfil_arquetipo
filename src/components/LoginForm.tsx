import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

interface LoginFormProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onLogin(email, password);
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 animate-gradient-x relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating circles */}
        <div className="floating-shape absolute w-[800px] h-[800px] bg-navy-800/20 rounded-full -top-1/2 -left-1/4 animate-float-slow blur-3xl"></div>
        <div className="floating-shape absolute w-[600px] h-[600px] bg-navy-700/20 rounded-full -bottom-1/4 -right-1/4 animate-float-medium blur-2xl"></div>
        
        {/* Medium floating shapes */}
        <div className="floating-shape absolute w-96 h-96 bg-navy-600/20 rounded-full top-1/4 left-1/4 animate-float-fast blur-xl"></div>
        <div className="floating-shape absolute w-80 h-80 bg-navy-500/20 rounded-full bottom-1/3 right-1/3 animate-float-medium blur-xl"></div>
        
        {/* Small accent shapes */}
        <div className="floating-shape absolute w-64 h-64 bg-navy-400/20 rounded-full top-1/3 right-1/4 animate-float-faster blur-lg"></div>
        <div className="floating-shape absolute w-48 h-48 bg-navy-300/20 rounded-full bottom-1/4 left-1/3 animate-float-fastest blur-lg"></div>
      </div>

      <div className="max-w-md w-full mx-4 relative">
        <div className="bg-white/20 backdrop-blur-xl rounded-[10px] p-8 shadow-xl">
          <div className="text-center mb-8">
            <span className="text-2xl font-medium text-white">esporadix</span>
            <h2 className="text-3xl font-light text-white mb-2 mt-4">Bienvenido de nuevo</h2>
            <p className="text-navy-200">Inicia sesión para continuar</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-navy-100" htmlFor="email">
                Correo electrónico
              </label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-300 group-hover:text-navy-100 transition-colors" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-10 py-3 
                    focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                    transition-all duration-300 ease-in-out placeholder-white/40
                    hover:border-white/30"
                  placeholder="Ingresa tu correo electrónico"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-navy-100" htmlFor="password">
                Contraseña
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-300 group-hover:text-navy-100 transition-colors" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-10 py-3
                    focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                    transition-all duration-300 ease-in-out placeholder-white/40
                    hover:border-white/30"
                  placeholder="Ingresa tu contraseña"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-300 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-white/20 bg-white/10 text-navy-400 
                    focus:ring-white/20 focus:ring-offset-0 
                    transition-colors group-hover:border-white/30"
                />
                <span className="text-sm text-navy-300 group-hover:text-navy-200 transition-colors">Recordarme</span>
              </label>
              <button 
                type="button" 
                className="text-sm text-navy-300 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white/40 after:transition-all hover:after:w-full"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white/20 hover:bg-white/30 text-white rounded-lg py-3 font-medium
                transition-all duration-300 ease-in-out
                disabled:opacity-50 disabled:cursor-not-allowed
                shadow-lg shadow-navy-950/30 hover:shadow-navy-950/40
                transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>Iniciando sesión...</span>
                </div>
              ) : (
                'Iniciar sesión'
              )}
            </button>

            <p className="text-center text-navy-300">
              ¿No tienes una cuenta?{' '}
              <button 
                type="button" 
                className="text-white hover:text-navy-200 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white/40 after:transition-all hover:after:w-full"
              >
                Regístrate
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}