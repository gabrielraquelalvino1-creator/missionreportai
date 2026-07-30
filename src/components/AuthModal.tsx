import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { MissionaryProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: MissionaryProfile;
  onLoginSuccess: (updatedProfile: MissionaryProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  profile,
  onLoginSuccess,
}) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState(profile.email || 'marcos.priscila@missaoafrica.org');
  const [password, setPassword] = useState('123456');
  const [name, setName] = useState(profile.name || 'Pr. Marcos & Priscila Silva');
  const [agency, setAgency] = useState(profile.agency || 'JOCUM');
  const [fieldLocation, setFieldLocation] = useState(profile.fieldLocation || 'Moçambique');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: MissionaryProfile = {
      ...profile,
      email,
      name,
      agency,
      fieldLocation,
      isLoggedIn: true,
    };
    onLoginSuccess(updated);
    onClose();
  };

  const handleDemoLogin = () => {
    onLoginSuccess({
      ...profile,
      isLoggedIn: true,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl shadow-xl overflow-hidden text-[#1A1A1A]">
        {/* Header banner */}
        <div className="bg-[#1A1A1A] p-6 text-[#F5F2ED] text-center relative border-b border-[#E5DDD0]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-[#FCFAF7]/10 hover:bg-[#FCFAF7]/20 text-[#F5F2ED] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 bg-[#FCFAF7]/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner border border-[#FCFAF7]/20">
            <Sparkles className="w-6 h-6 text-[#C18C5D]" />
          </div>
          <h2 className="font-serif text-2xl font-bold">Mission Report AI</h2>
          <p className="text-xs text-[#EAE2D5] mt-1 font-sans">
            Plataforma de Comunicação & Diagramação Automática
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex bg-[#F5F2ED] p-1 rounded-xl mb-6 border border-[#E5DDD0]">
            <button
              onClick={() => setIsRegistering(false)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                !isRegistering ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm' : 'text-[#7E7469] hover:text-[#1A1A1A]'
              }`}
            >
              Entrar na Conta
            </button>
            <button
              onClick={() => setIsRegistering(true)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                isRegistering ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm' : 'text-[#7E7469] hover:text-[#1A1A1A]'
              }`}
            >
              Cadastrar Missionário
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegistering && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#524B43] mb-1">
                    Nome Completo ou Família
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-[#7E7469]" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Pr. Marcos & Priscila Silva"
                      className="w-full pl-9 pr-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#524B43] mb-1">
                      Agência Missionária
                    </label>
                    <input
                      type="text"
                      value={agency}
                      onChange={(e) => setAgency(e.target.value)}
                      placeholder="Ex: JOCUM, JMM"
                      className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#524B43] mb-1">
                      Campo / País
                    </label>
                    <input
                      type="text"
                      value={fieldLocation}
                      onChange={(e) => setFieldLocation(e.target.value)}
                      placeholder="Ex: Moçambique"
                      className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-[#7E7469]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="missionario@missao.org"
                  className="w-full pl-9 pr-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-[#7E7469]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-bold text-xs rounded-xl shadow-sm transition-all mt-2"
            >
              {isRegistering ? 'Criar Conta e Começar' : 'Entrar no Painel'}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5DDD0]"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
              <span className="bg-[#FCFAF7] px-2 text-[#7E7469]">ou explore demonstrativo</span>
            </div>
          </div>

          <button
            onClick={handleDemoLogin}
            className="w-full py-2 bg-[#F5F2ED] hover:bg-[#EAE2D5] text-[#1A1A1A] border border-[#E5DDD0] rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4 text-[#A26E41]" />
            <span>Acessar com Perfil Missionário Exemplo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
