import React, { useState } from 'react';
import { PrayerRequest, PrayerStatus } from '../types';
import { Heart, Plus, CheckCircle2, Sparkles, Trash2, Calendar, MessageSquare, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PrayerRequestsViewProps {
  prayers: PrayerRequest[];
  onAddPrayer: (prayer: PrayerRequest) => void;
  onAnswerPrayer: (id: string, testimony: string) => void;
  onDeletePrayer: (id: string) => void;
}

export const PrayerRequestsView: React.FC<PrayerRequestsViewProps> = ({
  prayers,
  onAddPrayer,
  onAnswerPrayer,
  onDeletePrayer,
}) => {
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'ativo' | 'respondido'>('ativo');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<PrayerRequest['category']>('saude');

  // Answer Prayer Modal State
  const [answeringPrayerId, setAnsweringPrayerId] = useState<string | null>(null);
  const [testimony, setTestimony] = useState('');

  const filteredPrayers = prayers.filter((p) => {
    if (activeTabFilter === 'all') return true;
    return p.status === activeTabFilter;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newPrayer: PrayerRequest = {
      id: `pr-${Date.now()}`,
      title,
      description,
      category,
      status: 'ativo',
      dateAdded: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    onAddPrayer(newPrayer);
    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answeringPrayerId || !testimony.trim()) return;

    onAnswerPrayer(answeringPrayerId, testimony);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    setAnsweringPrayerId(null);
    setTestimony('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#1A1A1A] flex items-center space-x-2">
            <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
            <span>Mural de Oração & Testemunhos</span>
          </h1>
          <p className="text-xs text-[#7E7469]">
            Mobilize sua rede de intercessores e registre as respostas de oração no campo
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center space-x-2 bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Pedido de Oração</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-[#FCFAF7] p-1.5 rounded-2xl border border-[#E5DDD0] w-fit shadow-sm">
        <button
          onClick={() => setActiveTabFilter('ativo')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all ${
            activeTabFilter === 'ativo'
              ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm'
              : 'text-[#7E7469] hover:text-[#1A1A1A]'
          }`}
        >
          Ativos ({prayers.filter((p) => p.status === 'ativo').length})
        </button>
        <button
          onClick={() => setActiveTabFilter('respondido')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all ${
            activeTabFilter === 'respondido'
              ? 'bg-emerald-800 text-white shadow-sm font-bold'
              : 'text-[#7E7469] hover:text-[#1A1A1A]'
          }`}
        >
          Oração Respondida! ({prayers.filter((p) => p.status === 'respondido').length})
        </button>
        <button
          onClick={() => setActiveTabFilter('all')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all ${
            activeTabFilter === 'all'
              ? 'bg-[#EAE2D5] text-[#1A1A1A]'
              : 'text-[#7E7469] hover:text-[#1A1A1A]'
          }`}
        >
          Todos ({prayers.length})
        </button>
      </div>

      {/* Prayers Grid */}
      {filteredPrayers.length === 0 ? (
        <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-12 text-center space-y-3 shadow-sm">
          <Heart className="w-12 h-12 text-[#C18C5D]/40 mx-auto" />
          <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Nenhum pedido nesta categoria</h3>
          <p className="text-xs text-[#7E7469] max-w-sm mx-auto">
            Cadastre os motivos de intercessão da sua família e ministério no campo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPrayers.map((prayer) => {
            const isAnswered = prayer.status === 'respondido';
            return (
              <div
                key={prayer.id}
                className={`bg-[#FCFAF7] border rounded-2xl p-5 space-y-3 transition-all flex flex-col justify-between shadow-sm ${
                  isAnswered
                    ? 'border-emerald-600/40 bg-gradient-to-b from-[#FCFAF7] to-emerald-50/40'
                    : 'border-[#E5DDD0] hover:border-[#D4C6B5]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${
                        isAnswered
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-rose-100 text-rose-800 border-rose-200'
                      }`}
                    >
                      {isAnswered ? 'Respondida por Deus! 🎉' : prayer.category}
                    </span>

                    <span className="text-[11px] text-[#7E7469] flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-[#A26E41]" />
                      <span>{prayer.dateAdded}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-[#1A1A1A]">{prayer.title}</h3>
                  <p className="text-xs text-[#524B43] leading-relaxed">{prayer.description}</p>

                  {/* Testimony Block if Answered */}
                  {isAnswered && prayer.testimony && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-900">
                        <Sparkles className="w-4 h-4 text-emerald-600" />
                        <span>Testemunho do Milagre:</span>
                      </div>
                      <p className="text-xs text-emerald-800 leading-relaxed italic">
                        "{prayer.testimony}"
                      </p>
                      {prayer.dateAnswered && (
                        <p className="text-[10px] text-emerald-700 pt-1">
                          Respondido em: {prayer.dateAnswered}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-[#E5DDD0] flex items-center justify-between">
                  {!isAnswered ? (
                    <button
                      onClick={() => {
                        setAnsweringPrayerId(prayer.id);
                        setTestimony('');
                      }}
                      className="flex items-center space-x-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-900 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-lg border border-emerald-300 transition-all"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Marcar como Respondida!</span>
                    </button>
                  ) : (
                    <span className="text-xs text-emerald-800 font-medium flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Oração Atendida</span>
                    </span>
                  )}

                  <button
                    onClick={() => onDeletePrayer(prayer.id)}
                    className="p-1.5 text-[#7E7469] hover:text-rose-600 hover:bg-[#EAE2D5] rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New Prayer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl shadow-xl p-6 text-[#1A1A1A]">
            <h2 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4">Novo Motivo de Oração</h2>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">Título do Pedido *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Saúde da família durante a estação de chuvas"
                  className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PrayerRequest['category'])}
                  className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                >
                  <option value="saude">Saúde & Proteção</option>
                  <option value="recursos">Recursos / Finanças</option>
                  <option value="frutos_espirituais">Frutos Espirituais / Conversões</option>
                  <option value="família">Família / Filhos</option>
                  <option value="protecao">Burocracia & Licenças</option>
                  <option value="outros">Outros</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">Descrição / Detalhes *</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explique os detalhes do motivo para intercessão dos irmãos..."
                  className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-[#7E7469] hover:text-[#1A1A1A]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] rounded-xl shadow-sm"
                >
                  Adicionar Motivo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Answer Prayer Testimony Modal */}
      {answeringPrayerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#FCFAF7] border border-emerald-300 rounded-2xl shadow-xl p-6 text-[#1A1A1A]">
            <div className="flex items-center space-x-2 text-emerald-800 mb-3">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <h2 className="font-serif text-lg font-bold text-[#1A1A1A]">Glória a Deus! Registrar Resposta</h2>
            </div>

            <form onSubmit={handleAnswerSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">
                  Relate como Deus respondeu este pedido *
                </label>
                <textarea
                  rows={4}
                  required
                  value={testimony}
                  onChange={(e) => setTestimony(e.target.value)}
                  placeholder="Compartilhe a bênção e o milagre vivenciado para edificação dos mantenedores..."
                  className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAnsweringPrayerId(null)}
                  className="px-4 py-2 text-xs font-medium text-[#7E7469] hover:text-[#1A1A1A]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl shadow-sm"
                >
                  Salvar Resposta de Oração
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
