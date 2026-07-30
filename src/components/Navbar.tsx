import React from 'react';
import { ActiveTab, MissionaryProfile } from '../types';
import {
  BookOpen,
  LayoutDashboard,
  Sparkles,
  HeartHandshake,
  Heart,
  FileText,
  User,
  LogOut,
  LogIn,
  Globe,
  Share2,
} from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  profile: MissionaryProfile;
  onOpenProfile: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  profile,
  onOpenProfile,
  onOpenLogin,
  onLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E5DDD0] text-[#1A1A1A] shadow-sm print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-[#C18C5D] p-0.5 shadow-sm">
              <div className="w-full h-full bg-[#1A1A1A] rounded-[10px] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#C18C5D]" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-serif font-bold text-xl tracking-tight text-[#1A1A1A]">
                  Mission Report
                </span>
                <span className="bg-[#C18C5D]/15 text-[#A26E41] text-[10px] font-semibold px-1.5 py-0.5 rounded border border-[#C18C5D]/30">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-[#7E7469] font-medium hidden sm:block tracking-wide">
                Comunicação & Diagramação Editorial
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#F5F2ED] p-1 rounded-xl border border-[#E5DDD0]">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-semibold'
                  : 'text-[#524B43] hover:text-[#1A1A1A] hover:bg-[#EAE2D5]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Painel</span>
            </button>

            <button
              onClick={() => setActiveTab('activities')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'activities'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-semibold'
                  : 'text-[#524B43] hover:text-[#1A1A1A] hover:bg-[#EAE2D5]'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Atividades</span>
            </button>

            <button
              onClick={() => setActiveTab('prayers')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'prayers'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-semibold'
                  : 'text-[#524B43] hover:text-[#1A1A1A] hover:bg-[#EAE2D5]'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Oração</span>
            </button>

            <button
              onClick={() => setActiveTab('supporters')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'supporters'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-semibold'
                  : 'text-[#524B43] hover:text-[#1A1A1A] hover:bg-[#EAE2D5]'
              }`}
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Mantenedores</span>
            </button>

            <button
              onClick={() => setActiveTab('report_builder')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'report_builder'
                  ? 'bg-[#C18C5D] text-white shadow-sm font-semibold'
                  : 'text-[#A26E41] hover:text-[#1A1A1A] hover:bg-[#C18C5D]/15'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Gerar Revista IA</span>
            </button>

            <button
              onClick={() => setActiveTab('reports_list')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'reports_list'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-semibold'
                  : 'text-[#524B43] hover:text-[#1A1A1A] hover:bg-[#EAE2D5]'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Relatórios</span>
            </button>
          </nav>

          {/* User & Actions */}
          <div className="flex items-center space-x-3">
            {profile.isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={onOpenProfile}
                  className="flex items-center space-x-2 text-left bg-[#F5F2ED] hover:bg-[#EAE2D5] p-1.5 pr-3 rounded-xl border border-[#E5DDD0] transition-colors"
                  title="Editar Perfil Missionário Fixos"
                >
                  <img
                    src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={profile.name}
                    className="w-8 h-8 rounded-lg object-cover ring-1 ring-[#C18C5D]/40"
                  />
                  <div className="hidden lg:block text-xs">
                    <p className="font-semibold text-[#1A1A1A] truncate max-w-[120px]">{profile.name}</p>
                    <p className="text-[10px] text-[#A26E41] font-medium truncate max-w-[120px]">{profile.agency}</p>
                  </div>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 text-[#7E7469] hover:text-rose-600 hover:bg-[#F5F2ED] rounded-lg transition-colors"
                  title="Sair da Conta"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center space-x-1.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all"
              >
                <LogIn className="w-4 h-4" />
                <span>Entrar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Subnav Bar */}
      <div className="md:hidden flex overflow-x-auto items-center space-x-1 px-4 py-2 bg-[#F5F2ED] border-t border-[#E5DDD0] text-xs no-scrollbar">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-3 py-1 rounded-md whitespace-nowrap font-medium ${
            activeTab === 'dashboard' ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#524B43]'
          }`}
        >
          Painel
        </button>
        <button
          onClick={() => setActiveTab('activities')}
          className={`px-3 py-1 rounded-md whitespace-nowrap font-medium ${
            activeTab === 'activities' ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#524B43]'
          }`}
        >
          Atividades
        </button>
        <button
          onClick={() => setActiveTab('prayers')}
          className={`px-3 py-1 rounded-md whitespace-nowrap font-medium ${
            activeTab === 'prayers' ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#524B43]'
          }`}
        >
          Oração
        </button>
        <button
          onClick={() => setActiveTab('supporters')}
          className={`px-3 py-1 rounded-md whitespace-nowrap font-medium ${
            activeTab === 'supporters' ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#524B43]'
          }`}
        >
          Mantenedores
        </button>
        <button
          onClick={() => setActiveTab('report_builder')}
          className={`px-3 py-1 rounded-md whitespace-nowrap font-medium bg-[#C18C5D]/20 text-[#A26E41] border border-[#C18C5D]/30`}
        >
          ✨ Gerar IA
        </button>
        <button
          onClick={() => setActiveTab('reports_list')}
          className={`px-3 py-1 rounded-md whitespace-nowrap font-medium ${
            activeTab === 'reports_list' ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#524B43]'
          }`}
        >
          Relatórios
        </button>
      </div>
    </header>
  );
};
