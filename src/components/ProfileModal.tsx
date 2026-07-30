import React, { useState } from 'react';
import { X, Save, User, Building, Church, MapPin, KeyRound, CreditCard, Sparkles, BookOpen, Instagram, Phone } from 'lucide-react';
import { MissionaryProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: MissionaryProfile;
  onSave: (updatedProfile: MissionaryProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
}) => {
  const [formData, setFormData] = useState<MissionaryProfile>({ ...profile });

  if (!isOpen) return null;

  const handleChange = (field: keyof MissionaryProfile, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl shadow-xl overflow-hidden text-[#1A1A1A] my-8">
        {/* Header */}
        <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#E5DDD0] flex items-center justify-between text-[#F5F2ED]">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-[#FCFAF7]/10 text-[#C18C5D] rounded-xl border border-[#FCFAF7]/20">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Perfil Missionário Fixo</h2>
              <p className="text-xs text-[#EAE2D5] font-sans">
                Estas informações aparecem automaticamente em todos os seus relatórios e páginas
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#EAE2D5] hover:text-[#F5F2ED] hover:bg-[#FCFAF7]/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Photos & Identifiers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                URL da Foto de Perfil / Família
              </label>
              <input
                type="url"
                value={formData.avatarUrl || ''}
                onChange={(e) => handleChange('avatarUrl', e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                URL do Logo da Agência Missionária
              </label>
              <input
                type="url"
                value={formData.agencyLogoUrl || ''}
                onChange={(e) => handleChange('agencyLogoUrl', e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
          </div>

          {/* Names & Titles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Nome Completo / Missionário
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Pr. Marcos & Priscila Silva"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Nome da Família / Selo
              </label>
              <input
                type="text"
                value={formData.familyName || ''}
                onChange={(e) => handleChange('familyName', e.target.value)}
                placeholder="Ex: Família Silva"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
          </div>

          {/* Agency & Sending Church */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <Building className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Agência Missionária</span>
              </label>
              <input
                type="text"
                required
                value={formData.agency}
                onChange={(e) => handleChange('agency', e.target.value)}
                placeholder="Ex: JOCUM, JMM, APMT"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <Church className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Igreja Enviadora</span>
              </label>
              <input
                type="text"
                value={formData.sendingChurch}
                onChange={(e) => handleChange('sendingChurch', e.target.value)}
                placeholder="Igreja Batista Central"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Campo / País</span>
              </label>
              <input
                type="text"
                required
                value={formData.fieldLocation}
                onChange={(e) => handleChange('fieldLocation', e.target.value)}
                placeholder="Nampula, Moçambique"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
          </div>

          {/* Bio & Verse */}
          <div>
            <label className="block text-xs font-semibold text-[#524B43] mb-1">
              Biografia / Chamado Missionário Curto
            </label>
            <textarea
              rows={2}
              value={formData.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              placeholder="Descreva brevemente o seu trabalho e foco no campo..."
              className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
              <BookOpen className="w-3.5 h-3.5 text-[#A26E41]" />
              <span>Versículo Chave do Ministério</span>
            </label>
            <input
              type="text"
              value={formData.keyVerse}
              onChange={(e) => handleChange('keyVerse', e.target.value)}
              placeholder='"Pede-me e te darei as nações..." — Salmos 2:8'
              className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
            />
          </div>

          {/* Financial & Mantenedores Box Settings */}
          <div className="p-4 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl space-y-3">
            <h3 className="text-xs font-bold text-[#A26E41] uppercase tracking-wider flex items-center space-x-1.5">
              <CreditCard className="w-4 h-4" />
              <span>Dados para Apoio Financeiro & Pix (Rodapé do Relatório)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">
                  Chave Pix (E-mail, CPF, CNPJ ou Aleatória)
                </label>
                <input
                  type="text"
                  value={formData.pixKey}
                  onChange={(e) => handleChange('pixKey', e.target.value)}
                  placeholder="marcos.pix@missao.org"
                  className="w-full px-3 py-2 bg-[#FCFAF7] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#524B43] mb-1">
                  Conta Bancária / CNPJ
                </label>
                <input
                  type="text"
                  value={formData.bankDetails}
                  onChange={(e) => handleChange('bankDetails', e.target.value)}
                  placeholder="Banco do Brasil - Ag 1234 / CC 98765"
                  className="w-full px-3 py-2 bg-[#FCFAF7] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
                />
              </div>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>WhatsApp de Contato</span>
              </label>
              <input
                type="text"
                value={formData.whatsapp || ''}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                placeholder="+55 11 98765-4321"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <Instagram className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Instagram do Ministério</span>
              </label>
              <input
                type="text"
                value={formData.instagram || ''}
                onChange={(e) => handleChange('instagram', e.target.value)}
                placeholder="@familiamissionaria"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#E5DDD0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#7E7469] hover:text-[#1A1A1A] bg-[#F5F2ED] rounded-xl border border-[#E5DDD0] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2 text-xs font-bold bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] rounded-xl shadow-sm transition-all"
            >
              <Save className="w-4 h-4 text-[#C18C5D]" />
              <span>Salvar Perfil</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
