import React, { useState } from 'react';
import { Activity, ActivityCategory } from '../types';
import { BookOpen, Plus, Search, Calendar, MapPin, Trash2, Image as ImageIcon, Video, Filter, Sparkles } from 'lucide-react';

interface ActivitiesListViewProps {
  activities: Activity[];
  onOpenNewActivity: () => void;
  onDeleteActivity: (id: string) => void;
}

export const ActivitiesListView: React.FC<ActivitiesListViewProps> = ({
  activities,
  onOpenNewActivity,
  onDeleteActivity,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredActivities = activities.filter((act) => {
    const matchesSearch =
      act.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      act.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      act.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || act.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#1A1A1A]">Registro de Atividades de Campo</h1>
          <p className="text-xs text-[#7E7469]">
            Acontecimentos, fotos e diário de missões que irão alimentar os relatórios automáticos
          </p>
        </div>

        <button
          onClick={onOpenNewActivity}
          className="flex items-center justify-center space-x-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#C18C5D]" />
          <span>Nova Atividade</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-[#FCFAF7] p-3 rounded-2xl border border-[#E5DDD0] shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#7E7469]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por título, depoimento ou cidade..."
            className="w-full pl-9 pr-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl text-xs text-[#1A1A1A] placeholder-[#7E7469] focus:outline-none focus:border-[#C18C5D]"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#7E7469] hidden sm:block" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
          >
            <option value="all">Todas as Categorias</option>
            <option value="evangelismo">Evangelismo</option>
            <option value="assistencia_social">Ação Social</option>
            <option value="criancas">Crianças / EBF</option>
            <option value="ensino_treinamento">Treinamento / Ensino</option>
            <option value="saude_medico">Saúde / Atendimento</option>
            <option value="construcao">Construção</option>
            <option value="igreja_local">Igreja Local</option>
          </select>
        </div>
      </div>

      {/* Activities Grid */}
      {filteredActivities.length === 0 ? (
        <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-12 text-center space-y-3 shadow-sm">
          <BookOpen className="w-12 h-12 text-[#C18C5D]/50 mx-auto" />
          <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Nenhuma atividade encontrada</h3>
          <p className="text-xs text-[#7E7469] max-w-sm mx-auto">
            Tente ajustar os termos da busca ou cadastre uma nova atividade de campo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredActivities.map((act) => (
            <div
              key={act.id}
              className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl overflow-hidden hover:border-[#D4C6B5] transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                {/* Photo Carousel or Hero Image */}
                {act.photos && act.photos.length > 0 ? (
                  <div className="relative h-48 bg-[#F5F2ED] overflow-hidden border-b border-[#E5DDD0]">
                    <img
                      src={act.photos[0].url}
                      alt={act.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent"></div>
                    <span className="absolute bottom-3 left-3 bg-[#FCFAF7]/90 backdrop-blur-md text-[#A26E41] text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#E5DDD0] uppercase tracking-wider">
                      {act.category.replace('_', ' ')}
                    </span>
                    {act.photos.length > 1 && (
                      <span className="absolute bottom-3 right-3 bg-[#1A1A1A]/80 backdrop-blur-md text-[#F5F2ED] text-xs font-semibold px-2 py-0.5 rounded-md flex items-center space-x-1">
                        <ImageIcon className="w-3.5 h-3.5 text-[#C18C5D]" />
                        <span>{act.photos.length} fotos</span>
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="h-24 bg-[#F5F2ED] border-b border-[#E5DDD0] flex items-center justify-between px-4">
                    <span className="bg-[#C18C5D]/15 text-[#A26E41] text-[10px] font-bold px-2 py-1 rounded-md border border-[#C18C5D]/30 uppercase">
                      {act.category.replace('_', ' ')}
                    </span>
                    <BookOpen className="w-5 h-5 text-[#C18C5D]/60" />
                  </div>
                )}

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center space-x-3 text-xs text-[#7E7469]">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#A26E41]" />
                      <span>{new Date(act.date).toLocaleDateString('pt-BR')}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#A26E41]" />
                      <span>{act.location}</span>
                    </span>
                  </div>

                  <h2 className="font-serif text-lg font-bold text-[#1A1A1A] group-hover:text-[#A26E41] transition-colors">
                    {act.title}
                  </h2>

                  <p className="text-xs text-[#524B43] leading-relaxed line-clamp-4 whitespace-pre-line">
                    {act.description}
                  </p>

                  {act.impactDetails && (
                    <div className="p-2.5 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl text-xs text-emerald-800 font-medium">
                      <strong className="text-[#1A1A1A]">Impacto:</strong> {act.impactDetails}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-3 bg-[#F5F2ED]/60 border-t border-[#E5DDD0] flex items-center justify-between">
                <span className="text-[10px] text-[#7E7469]">
                  ID: {act.id.slice(0, 10)}
                </span>

                <button
                  onClick={() => onDeleteActivity(act.id)}
                  className="p-1.5 text-[#7E7469] hover:text-rose-600 hover:bg-[#EAE2D5] rounded-lg transition-colors"
                  title="Excluir Atividade"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
