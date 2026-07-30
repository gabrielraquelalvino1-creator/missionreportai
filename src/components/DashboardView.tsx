import React from 'react';
import { Activity, MissionaryProfile, PrayerRequest, Report, Supporter, ActiveTab } from '../types';
import {
  Sparkles,
  Plus,
  BookOpen,
  Heart,
  HeartHandshake,
  FileText,
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Image as ImageIcon,
  Share2,
} from 'lucide-react';

interface DashboardViewProps {
  profile: MissionaryProfile;
  activities: Activity[];
  prayers: PrayerRequest[];
  supporters: Supporter[];
  reports: Report[];
  setActiveTab: (tab: ActiveTab) => void;
  onOpenNewActivity: () => void;
  onOpenProfile: () => void;
  onViewReport: (reportId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  activities,
  prayers,
  supporters,
  reports,
  setActiveTab,
  onOpenNewActivity,
  onOpenProfile,
  onViewReport,
}) => {
  const activePrayers = prayers.filter((p) => p.status === 'ativo');
  const answeredPrayers = prayers.filter((p) => p.status === 'respondido');

  const totalMonthlySupport = supporters
    .filter((s) => s.status === 'ativo')
    .reduce((sum, s) => sum + s.monthlyAmount, 0);

  const totalImpactPeople = activities.reduce(
    (sum, a) => sum + (a.impactPeopleCount || 0),
    0
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Header Banner */}
      <div className="relative rounded-2xl bg-[#1A1A1A] text-[#F5F2ED] border border-[#2D2621] p-6 sm:p-8 shadow-md overflow-hidden">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-[#C18C5D]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 -mb-12 w-48 h-48 bg-[#C18C5D]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start space-x-4">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400'}
              alt={profile.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-[#C18C5D]/60 shadow-md flex-shrink-0"
            />
            <div>
              <div className="flex items-center space-x-2 flex-wrap gap-1">
                <span className="bg-[#C18C5D]/20 text-[#E5C1A3] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#C18C5D]/40">
                  {profile.agency || 'Agência Missionária'}
                </span>
                <span className="bg-[#2D2621] text-[#D4C6B5] text-xs font-medium px-2.5 py-0.5 rounded-full border border-[#423831] flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-[#C18C5D]" />
                  <span>{profile.fieldLocation || 'Campo Missionário'}</span>
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F2ED] mt-2 tracking-tight">
                Graça e paz, {profile.name}!
              </h1>
              <p className="text-xs sm:text-sm text-[#D4C6B5] mt-1 max-w-2xl leading-relaxed italic font-serif">
                {profile.keyVerse || '"Pede-me, e te darei as nações por herança." — Salmos 2:8'}
              </p>
            </div>
          </div>

          {/* Quick Primary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-shrink-0">
            <button
              onClick={() => setActiveTab('report_builder')}
              className="flex items-center justify-center space-x-2 bg-[#C18C5D] hover:bg-[#A87346] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Gerar Relatório Revista IA</span>
            </button>

            <button
              onClick={onOpenNewActivity}
              className="flex items-center justify-center space-x-2 bg-[#2D2621] hover:bg-[#3D332D] text-[#F5F2ED] font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl border border-[#423831] transition-all"
            >
              <Plus className="w-4 h-4 text-[#C18C5D]" />
              <span>Nova Atividade</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div
          onClick={() => setActiveTab('activities')}
          className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 hover:border-[#D4C6B5] hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#7E7469] uppercase tracking-wider">
              Atividades Registradas
            </span>
            <div className="p-2 bg-[#C18C5D]/10 text-[#C18C5D] rounded-xl group-hover:bg-[#C18C5D]/20 transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-[#1A1A1A]">{activities.length}</span>
            <span className="text-xs text-[#A26E41] font-medium flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{totalImpactPeople} impactados</span>
            </span>
          </div>
          <p className="text-[11px] text-[#7E7469] mt-2">Registros de campo prontos para relatório</p>
        </div>

        {/* Metric 2 */}
        <div
          onClick={() => setActiveTab('reports_list')}
          className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 hover:border-[#D4C6B5] hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#7E7469] uppercase tracking-wider">
              Relatórios Diagramados
            </span>
            <div className="p-2 bg-[#C18C5D]/10 text-[#C18C5D] rounded-xl group-hover:bg-[#C18C5D]/20 transition-colors">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-[#1A1A1A]">{reports.length}</span>
            <span className="text-[10px] bg-[#C18C5D]/15 text-[#A26E41] font-semibold px-2 py-0.5 rounded-full border border-[#C18C5D]/30">
              Estilo Revista
            </span>
          </div>
          <p className="text-[11px] text-[#7E7469] mt-2">Exportação em PDF e links para mantenedores</p>
        </div>

        {/* Metric 3 */}
        <div
          onClick={() => setActiveTab('prayers')}
          className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 hover:border-[#D4C6B5] hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#7E7469] uppercase tracking-wider">
              Mural de Oração
            </span>
            <div className="p-2 bg-rose-500/10 text-rose-600 rounded-xl group-hover:bg-rose-500/20 transition-colors">
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-[#1A1A1A]">{activePrayers.length}</span>
            <span className="text-xs text-emerald-700 font-medium flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{answeredPrayers.length} respondidos!</span>
            </span>
          </div>
          <p className="text-[11px] text-[#7E7469] mt-2">Pedidos ativos para intercessão da igreja</p>
        </div>

        {/* Metric 4 */}
        <div
          onClick={() => setActiveTab('supporters')}
          className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 hover:border-[#D4C6B5] hover:shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#7E7469] uppercase tracking-wider">
              Sustento Mensal
            </span>
            <div className="p-2 bg-emerald-500/10 text-emerald-700 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
              <HeartHandshake className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-serif text-2xl font-bold text-emerald-800">
              R$ {totalMonthlySupport.toLocaleString('pt-BR')}
            </span>
            <span className="text-[10px] text-[#7E7469] font-medium">
              {supporters.filter((s) => s.status === 'ativo').length} mantenedores
            </span>
          </div>
          <p className="text-[11px] text-[#7E7469] mt-2">Parceiros e igrejas parceiras registradas</p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Field Activities */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1A1A1A]">Últimas Atividades no Campo</h2>
              <p className="text-xs text-[#7E7469]">Linha do tempo dos acontecimentos no ministério</p>
            </div>
            <button
              onClick={() => setActiveTab('activities')}
              className="text-xs text-[#A26E41] hover:text-[#1A1A1A] font-semibold flex items-center space-x-1"
            >
              <span>Ver todas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {activities.length === 0 ? (
            <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-8 text-center space-y-3">
              <BookOpen className="w-10 h-10 text-[#C18C5D]/60 mx-auto" />
              <p className="font-serif text-base text-[#1A1A1A] font-bold">Nenhuma atividade registrada ainda</p>
              <p className="text-xs text-[#7E7469] max-w-sm mx-auto">
                Comece cadastrando suas fotos, locais e histórias do campo missionário.
              </p>
              <button
                onClick={onOpenNewActivity}
                className="mt-2 inline-flex items-center space-x-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                <Plus className="w-4 h-4 text-[#C18C5D]" />
                <span>Cadastrar Primeira Atividade</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {activities.slice(0, 4).map((activity) => (
                <div
                  key={activity.id}
                  className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 sm:p-5 hover:border-[#D4C6B5] transition-all flex flex-col sm:flex-row gap-4 group shadow-sm"
                >
                  {/* Photo Thumbnail */}
                  {activity.photos && activity.photos.length > 0 ? (
                    <div className="w-full sm:w-36 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-[#F5F2ED] relative border border-[#E5DDD0]">
                      <img
                        src={activity.photos[0].url}
                        alt={activity.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {activity.photos.length > 1 && (
                        <span className="absolute bottom-1.5 right-1.5 bg-[#1A1A1A]/80 backdrop-blur-md text-[#F5F2ED] text-[10px] font-semibold px-1.5 py-0.5 rounded-md flex items-center space-x-1">
                          <ImageIcon className="w-3 h-3 text-[#C18C5D]" />
                          <span>+{activity.photos.length - 1}</span>
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="w-full sm:w-36 h-28 rounded-xl bg-[#F5F2ED] flex items-center justify-center text-[#7E7469] flex-shrink-0 border border-[#E5DDD0]">
                      <BookOpen className="w-8 h-8 text-[#C18C5D]/50" />
                    </div>
                  )}

                  {/* Activity Details */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center space-x-2 text-[11px]">
                      <span className="bg-[#C18C5D]/15 text-[#A26E41] font-semibold px-2 py-0.5 rounded-md border border-[#C18C5D]/30 uppercase tracking-wider">
                        {activity.category.replace('_', ' ')}
                      </span>
                      <span className="text-[#D4C6B5]">•</span>
                      <span className="text-[#7E7469] flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-[#A26E41]" />
                        <span>{new Date(activity.date).toLocaleDateString('pt-BR')}</span>
                      </span>
                      <span className="text-[#D4C6B5]">•</span>
                      <span className="text-[#7E7469] flex items-center space-x-1 truncate">
                        <MapPin className="w-3 h-3 text-[#A26E41]" />
                        <span>{activity.location}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A] group-hover:text-[#A26E41] transition-colors line-clamp-1">
                      {activity.title}
                    </h3>

                    <p className="text-xs text-[#524B43] line-clamp-2 leading-relaxed">
                      {activity.description}
                    </p>

                    {activity.impactDetails && (
                      <div className="pt-1 flex items-center space-x-1.5 text-[11px] text-emerald-800 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Impacto: {activity.impactDetails}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right 1 Col: Active Prayers & Financial Overview */}
        <div className="space-y-6">
          {/* Active Prayer Requests Card */}
          <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5DDD0]">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-rose-500/10 text-rose-600 rounded-lg">
                  <Heart className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Pedidos de Oração Ativos</h3>
              </div>

              <button
                onClick={() => setActiveTab('prayers')}
                className="text-xs text-rose-700 hover:text-rose-900 font-medium"
              >
                Gerenciar
              </button>
            </div>

            {activePrayers.length === 0 ? (
              <p className="text-xs text-[#7E7469] text-center py-4">Nenhum pedido pendente no momento.</p>
            ) : (
              <div className="space-y-3">
                {activePrayers.slice(0, 3).map((prayer) => (
                  <div
                    key={prayer.id}
                    className="p-3 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm font-semibold text-[#1A1A1A] line-clamp-1">
                        {prayer.title}
                      </span>
                      <span className="text-[10px] text-[#7E7469]">{prayer.dateAdded}</span>
                    </div>
                    <p className="text-[11px] text-[#524B43] line-clamp-2 leading-relaxed italic">
                      "{prayer.description}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Support & Pix Card */}
          <div className="bg-[#FAF6F0] border border-[#C18C5D]/40 rounded-2xl p-5 space-y-3 relative overflow-hidden shadow-sm">
            <div className="flex items-center space-x-2 text-[#A26E41]">
              <HeartHandshake className="w-5 h-5" />
              <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Apoio & Sustento Missionário</h3>
            </div>

            <p className="text-xs text-[#524B43] leading-relaxed">
              Sua chave Pix configurada será exibida automaticamente no rodapé e na contracapa dos relatórios de revista.
            </p>

            <div className="p-3 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl space-y-1">
              <span className="text-[10px] text-[#7E7469] font-bold uppercase tracking-wider">Chave Pix Oficial</span>
              <p className="text-xs font-mono text-[#A26E41] font-bold truncate">
                {profile.pixKey || 'Não configurada'}
              </p>
            </div>

            <button
              onClick={onOpenProfile}
              className="w-full py-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] rounded-xl text-xs font-semibold transition-colors shadow-sm"
            >
              Editar Informações Fixas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
