import React, { useState, useEffect } from 'react';
import { X, Sparkles, Copy, Check, MessageSquare, Instagram, Mail, Share2 } from 'lucide-react';
import { Report } from '../types';

interface SocialModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: Report;
}

export const SocialModal: React.FC<SocialModalProps> = ({ isOpen, onClose, report }) => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'instagram' | 'email'>('whatsapp');
  const [whatsappText, setWhatsappText] = useState('');
  const [instagramCaption, setInstagramCaption] = useState('');
  const [emailText, setEmailText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && report) {
      fetchSocialContent();
    }
  }, [isOpen, report]);

  const fetchSocialContent = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/social-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportTitle: report.title,
          subtitle: report.subtitle,
          editorMessage: report.editorMessage,
          activities: report.sections.map((s) => ({
            title: s.customTitle,
            highlight: s.highlightText,
          })),
        }),
      });

      const data = await res.json();
      if (data.whatsapp) setWhatsappText(data.whatsapp);
      if (data.instagram) setInstagramCaption(data.instagram);
      if (data.email) setEmailText(data.email);
    } catch (err) {
      console.error('Social Summary Error:', err);
      // Fallback
      setWhatsappText(
        `*${report.title}*\n\nGraça e paz, amados parceiros! Confiram nosso novo relatório do campo missionário:\n\n📖 ${report.subtitle}\n\nLeia a revista completa em nosso link!`
      );
      setInstagramCaption(
        `✨ ${report.title}\n\nDeus tem feito grandes coisas no campo missionário! Confira os principais acontecimentos deste período no nosso relatório em estilo revista.\n\n#missoes #reino #fe #relatoriomissionario`
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  const currentContent =
    activeTab === 'whatsapp'
      ? whatsappText
      : activeTab === 'instagram'
      ? instagramCaption
      : emailText;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl shadow-xl overflow-hidden text-[#1A1A1A]">
        {/* Modal Header */}
        <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#E5DDD0] flex items-center justify-between text-[#F5F2ED]">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-[#FCFAF7]/10 text-[#C18C5D] rounded-xl border border-[#FCFAF7]/20">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Resumo Inteligente para Redes</h2>
              <p className="text-xs text-[#EAE2D5] font-sans">
                Textos otimizados por IA para engajamento no WhatsApp, Instagram e E-mail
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

        {/* Tab Selection */}
        <div className="p-6 space-y-4">
          <div className="flex bg-[#F5F2ED] p-1 rounded-xl border border-[#E5DDD0]">
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'whatsapp'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-bold'
                  : 'text-[#7E7469] hover:text-[#1A1A1A]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C18C5D]" />
              <span>WhatsApp / Grupos</span>
            </button>

            <button
              onClick={() => setActiveTab('instagram')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'instagram'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-bold'
                  : 'text-[#7E7469] hover:text-[#1A1A1A]'
              }`}
            >
              <Instagram className="w-3.5 h-3.5 text-[#C18C5D]" />
              <span>Legenda Instagram</span>
            </button>

            <button
              onClick={() => setActiveTab('email')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'email'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] shadow-sm font-bold'
                  : 'text-[#7E7469] hover:text-[#1A1A1A]'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-[#C18C5D]" />
              <span>Boletim E-mail</span>
            </button>
          </div>

          {/* Content Area */}
          {isLoading ? (
            <div className="py-12 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-[#C18C5D] animate-spin mx-auto" />
              <p className="text-xs text-[#7E7469]">Gerando resumos perfeitos com IA...</p>
            </div>
          ) : (
            <div className="relative">
              <textarea
                rows={10}
                value={currentContent}
                onChange={(e) => {
                  if (activeTab === 'whatsapp') setWhatsappText(e.target.value);
                  else if (activeTab === 'instagram') setInstagramCaption(e.target.value);
                  else setEmailText(e.target.value);
                }}
                className="w-full p-4 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D] leading-relaxed font-mono"
              />

              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 flex items-center space-x-1.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C18C5D]" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C18C5D]" />
                    <span>Copiar Texto</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
