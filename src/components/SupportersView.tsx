import React, { useState } from 'react';
import { Supporter } from '../types';
import { HeartHandshake, Plus, Church, User, Building2, DollarSign, Mail, Phone, Share2, Copy, Check, Trash2 } from 'lucide-react';

interface SupportersViewProps {
  supporters: Supporter[];
  onAddSupporter: (supporter: Supporter) => void;
  onDeleteSupporter: (id: string) => void;
}

export const SupportersView: React.FC<SupportersViewProps> = ({
  supporters,
  onAddSupporter,
  onDeleteSupporter,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState<Supporter['type']>('individual');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState<number>(100);
  const [frequency, setFrequency] = useState<Supporter['frequency']>('mensal');

  const [copiedLink, setCopiedLink] = useState(false);

  const activeSupporters = supporters.filter((s) => s.status === 'ativo');
  const totalMonthly = activeSupporters.reduce((sum, s) => sum + s.monthlyAmount, 0);

  // Target budget assumption
  const targetMonthlyGoal = 5000;
  const progressPercent = Math.min(100, Math.round((totalMonthly / targetMonthlyGoal) * 100));

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newSupporter: Supporter = {
      id: `sup-${Date.now()}`,
      name,
      type,
      email: email || 'contato@parceiro.org',
      phone: phone || undefined,
      monthlyAmount: Number(monthlyAmount),
      frequency,
      status: 'ativo',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    onAddSupporter(newSupporter);
    setName('');
    setEmail('');
    setPhone('');
    setIsModalOpen(false);
  };

  const handleCopyPrivateLink = () => {
    const link = `${window.location.origin}/#mantenedores-privado`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#1A1A1A] flex items-center space-x-2">
            <HeartHandshake className="w-5 h-5 text-emerald-700" />
            <span>Gestão de Mantenedores & Parceiros</span>
          </h1>
          <p className="text-xs text-[#7E7469]">
            Acompanhe a fidelidade dos mantenedores e a saúde financeira do seu ministério
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyPrivateLink}
            className="flex items-center space-x-1.5 bg-[#FCFAF7] hover:bg-[#F5F2ED] text-[#1A1A1A] text-xs font-semibold px-3 py-2.5 rounded-xl border border-[#E5DDD0] transition-all shadow-sm"
            title="Link especial com visualização dos relatórios para mantenedores"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" />
                <span className="text-emerald-800">Link Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-[#A26E41]" />
                <span>Link Privado Mantenedores</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4 text-[#C18C5D]" />
            <span>Novo Mantenedor</span>
          </button>
        </div>
      </div>

      {/* Monthly Budget Goal Banner */}
      <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-[#7E7469] uppercase tracking-wider">
              Sustento Mensal Arrecadado
            </span>
            <h2 className="font-serif text-3xl font-bold text-emerald-800">
              R$ {totalMonthly.toLocaleString('pt-BR')}{' '}
              <span className="text-xs text-[#7E7469] font-normal font-sans">
                / meta estimada de R$ {targetMonthlyGoal.toLocaleString('pt-BR')}
              </span>
            </h2>
          </div>

          <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 self-start sm:self-auto">
            {progressPercent}% da Meta Atingida
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#F5F2ED] rounded-full h-3 p-0.5 border border-[#E5DDD0]">
          <div
            className="bg-emerald-700 h-full rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Supporters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {supporters.map((sup) => (
          <div
            key={sup.id}
            className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-5 space-y-3 flex flex-col justify-between hover:border-[#D4C6B5] transition-all shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center space-x-1.5 text-xs font-semibold text-[#524B43]">
                  {sup.type === 'igreja' ? (
                    <Church className="w-4 h-4 text-[#A26E41]" />
                  ) : sup.type === 'organizacao' ? (
                    <Building2 className="w-4 h-4 text-purple-700" />
                  ) : (
                    <User className="w-4 h-4 text-emerald-700" />
                  )}
                  <span className="capitalize">{sup.type}</span>
                </span>

                <span className="text-[10px] bg-[#F5F2ED] text-[#7E7469] border border-[#E5DDD0] px-2 py-0.5 rounded-full uppercase">
                  {sup.frequency}
                </span>
              </div>

              <h3 className="font-serif text-base font-bold text-[#1A1A1A]">{sup.name}</h3>

              <div className="pt-2 flex items-baseline justify-between border-t border-[#E5DDD0]">
                <span className="text-xs text-[#7E7469]">Compromisso:</span>
                <span className="font-serif text-lg font-bold text-emerald-800">
                  R$ {sup.monthlyAmount.toLocaleString('pt-BR')}
                </span>
              </div>

              <div className="space-y-1 text-xs text-[#524B43]">
                <p className="flex items-center space-x-1.5 truncate">
                  <Mail className="w-3.5 h-3.5 text-[#A26E41] flex-shrink-0" />
                  <span>{sup.email}</span>
                </p>
                {sup.phone && (
                  <p className="flex items-center space-x-1.5 truncate">
                    <Phone className="w-3.5 h-3.5 text-[#A26E41] flex-shrink-0" />
                    <span>{sup.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5DDD0] flex items-center justify-between">
              <span className="text-[10px] text-[#7E7469]">Parceiro desde {sup.joinedDate}</span>
              <button
                onClick={() => onDeleteSupporter(sup.id)}
                className="p-1.5 text-[#7E7469] hover:text-rose-600 hover:bg-[#EAE2D5] rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Supporter Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl shadow-xl p-6 text-[#1A1A1A]">
            <h2 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4">Cadastrar Novo Mantenedor</h2>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">
                  Nome do Mantenedor ou Igreja *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Igreja Batista Redentor ou Dr. Carlos Silva"
                  className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#524B43] mb-1">Tipo de Parceiro</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as Supporter['type'])}
                    className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                  >
                    <option value="individual">Pessoa Física</option>
                    <option value="igreja">Igreja Parceira</option>
                    <option value="organizacao">Empresa / ONG</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#524B43] mb-1">Periodicidade</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as Supporter['frequency'])}
                    className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                  >
                    <option value="mensal">Mensal</option>
                    <option value="trimestral">Trimestral</option>
                    <option value="avulso">Oferta Avulsa</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">
                  Valor da Contribuição (R$) *
                </label>
                <input
                  type="number"
                  required
                  value={monthlyAmount}
                  onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#524B43] mb-1">E-mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contato@..."
                    className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#524B43] mb-1">Telefone / WhatsApp</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 98765-4321"
                    className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                  />
                </div>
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
                  Salvar Mantenedor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
