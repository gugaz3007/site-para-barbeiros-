
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (success: boolean) => void;
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'barbeiro' && password === '3007') {
      onLogin(true);
    } else {
      setError('Credenciais inválidas. Tente novamente.');
    }
  };

  return (
    <div className="max-w-md mx-auto py-24 px-6">
      <div className="bg-[#121212] border-2 border-gold/20 p-8 rounded-lg shadow-2xl relative">
        <div className="absolute inset-1 border border-gold/10 pointer-events-none rounded-sm"></div>
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-serif text-gold uppercase tracking-widest mb-2">Acesso Restrito</h2>
          <p className="text-[10px] text-white/40 uppercase tracking-[0.3em]">Identifique-se para prosseguir</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div>
            <label className="text-[10px] text-gold uppercase tracking-widest mb-2 block">Login</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black border border-gold/30 text-white p-3 text-sm focus:border-gold outline-none transition-all placeholder:text-white/10"
              placeholder="Digite seu usuário"
              required
            />
          </div>
          <div>
            <label className="text-[10px] text-gold uppercase tracking-widest mb-2 block">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-gold/30 text-white p-3 text-sm focus:border-gold outline-none transition-all placeholder:text-white/10"
              placeholder="••••"
              required
            />
          </div>

          {error && <p className="text-red-500 text-[10px] uppercase tracking-wider text-center">{error}</p>}

          <div className="flex flex-col gap-3 pt-4">
            <button 
              type="submit" 
              className="w-full bg-gold py-3 text-black font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all shadow-lg shadow-gold/10"
            >
              Entrar no Painel
            </button>
            <button 
              type="button"
              onClick={onCancel}
              className="w-full py-3 text-white/40 font-medium uppercase tracking-widest text-[10px] hover:text-gold transition-all"
            >
              Voltar ao Início
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
