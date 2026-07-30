import React, { useRef, useState } from 'react';
import { Activity, MissionaryProfile, PrayerRequest, Report } from '../types';
import { ArrowLeft, Printer, Share2, Sparkles, HeartHandshake, Check, BookOpen, Heart, Calendar, MapPin, Download, Loader2 } from 'lucide-react';
import html2pdf from 'html2pdf.js';

interface MagazineReaderViewProps {
  report: Report;
  profile: MissionaryProfile;
  activities: Activity[];
  prayers: PrayerRequest[];
  onBack: () => void;
  onOpenSocialModal: (report: Report) => void;
}

export const MagazineReaderView: React.FC<MagazineReaderViewProps> = ({
  report,
  profile,
  activities,
  prayers,
  onBack,
  onOpenSocialModal,
}) => {
  const magazineRef = useRef<HTMLDivElement>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!magazineRef.current) return;
    setIsExportingPdf(true);

    try {
      const sanitizedTitle = report.title.replace(/[^a-zA-Z0-9_-]/g, '_') || 'Relatorio_Revista';
      const opt = {
        margin: [8, 8, 8, 8] as [number, number, number, number],
        filename: `${sanitizedTitle}.pdf`,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          allowTaint: true,
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
      };

      await html2pdf().set(opt).from(magazineRef.current).save();
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
      // Fallback to print dialog if html2pdf fails
      window.print();
    } finally {
      setIsExportingPdf(false);
    }
  };

  const getThemeStyles = () => {
    switch (report.theme) {
      case 'sertao_field':
        return 'bg-[#f7f2eb] text-[#2c221e] font-serif';
      case 'modern_minimal':
        return 'bg-white text-slate-900 font-sans';
      case 'warm_vibrant':
        return 'bg-slate-900 text-slate-100 font-sans';
      case 'classic_editorial':
      default:
        return 'bg-[#faf9f6] text-stone-900 font-serif';
    }
  };

  const activePrayers = prayers.filter((p) => report.prayerIds.includes(p.id));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Floating Control Bar (Hidden on Print) */}
      <div className="sticky top-16 z-30 bg-[#FCFAF7]/95 backdrop-blur-md border border-[#E5DDD0] p-4 rounded-2xl shadow-md flex items-center justify-between flex-wrap gap-3 print:hidden">
        <button
          onClick={onBack}
          className="flex items-center space-x-1.5 text-xs font-semibold text-[#1A1A1A] hover:bg-[#F5F2ED] bg-[#FCFAF7] px-3 py-2 rounded-xl border border-[#E5DDD0] transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-[#A26E41]" />
          <span>Voltar ao Painel</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onOpenSocialModal(report)}
            className="flex items-center space-x-1.5 bg-[#F5F2ED] text-[#1A1A1A] hover:bg-[#EAE2D5] font-semibold text-xs px-3.5 py-2 rounded-xl border border-[#E5DDD0] transition-all"
          >
            <Share2 className="w-4 h-4 text-[#A26E41]" />
            <span>Resumo Redes / WhatsApp</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="flex items-center space-x-1.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-bold text-xs px-5 py-2 rounded-xl shadow-sm transition-all disabled:opacity-50 cursor-pointer"
            title="Exportar arquivo PDF para o seu dispositivo"
          >
            {isExportingPdf ? (
              <Loader2 className="w-4 h-4 text-[#C18C5D] animate-spin" />
            ) : (
              <Download className="w-4 h-4 text-[#C18C5D]" />
            )}
            <span>{isExportingPdf ? 'Gerando PDF...' : 'Download PDF'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 bg-[#F5F2ED] text-[#1A1A1A] hover:bg-[#EAE2D5] font-semibold text-xs px-3.5 py-2 rounded-xl border border-[#E5DDD0] transition-all"
            title="Imprimir ou salvar via diálogo do navegador"
          >
            <Printer className="w-4 h-4 text-[#A26E41]" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* High Definition Printable Magazine Container */}
      <div
        ref={magazineRef}
        className={`rounded-2xl shadow-2xl overflow-hidden border border-slate-300/40 p-6 sm:p-12 space-y-12 max-w-4xl mx-auto print:max-w-none print:p-0 print:border-none print:shadow-none ${getThemeStyles()}`}
      >
        {/* Page 1: Magazine Cover Banner */}
        <div className="border-b-4 border-stone-900 pb-8 space-y-4">
          <div className="flex items-center justify-between text-xs font-sans text-stone-600 uppercase tracking-widest border-b border-stone-400/60 pb-2">
            <span className="font-bold">{profile.agency || 'Agência Missionária'}</span>
            <span className="font-extrabold text-stone-900">{report.periodLabel}</span>
            <span>{profile.fieldLocation || 'Campo Missionário'}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-black text-stone-950 tracking-tight leading-tight">
              {report.title}
            </h1>
            <p className="text-base sm:text-xl text-stone-700 italic font-sans">
              {report.subtitle}
            </p>
          </div>

          {/* Cover Photo */}
          {report.coverPhotoUrl && (
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-72 sm:h-96 my-4 border border-stone-300">
              <img
                src={report.coverPhotoUrl}
                alt={report.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white font-sans">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded">
                  {profile.name}
                </span>
                <p className="text-xs text-stone-200 mt-1 italic">{profile.keyVerse}</p>
              </div>
            </div>
          )}
        </div>

        {/* Editorial Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-stone-200/60 p-6 rounded-2xl border border-stone-300/80 font-sans">
          <div className="md:col-span-1 border-r border-stone-300 pr-4 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800">
              Palavra do Período
            </span>
            <p className="text-xs text-stone-800 italic leading-relaxed">
              {report.editorialVerse}
            </p>
          </div>

          <div className="md:col-span-2 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-600">
              Carta do Missionário
            </span>
            <p className="text-xs text-stone-800 leading-relaxed">
              {report.editorMessage}
            </p>
          </div>
        </div>

        {/* Magazine Sections (Articles in Two Column Layouts) */}
        <div className="space-y-12">
          {report.sections.map((sec, idx) => {
            const activity = activities.find((a) => a.id === sec.activityId);
            if (!activity) return null;

            const hasPhoto = activity.photos && activity.photos.length > 0;

            return (
              <div key={sec.id} className="border-b border-stone-300/80 pb-10 space-y-4 break-inside-avoid">
                <div className="flex items-center space-x-2 font-sans text-[11px] font-bold text-amber-800 uppercase tracking-widest">
                  <span>Matéria #{idx + 1}</span>
                  <span>•</span>
                  <span>{activity.category.replace('_', ' ')}</span>
                  <span>•</span>
                  <span>{activity.location}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-stone-950 leading-snug">
                  {sec.customTitle || activity.title}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start font-sans">
                  {hasPhoto && sec.photoAlignment === 'left' && (
                    <div className="space-y-1">
                      <img
                        src={activity.photos[0].url}
                        alt={activity.title}
                        className="w-full h-60 object-cover rounded-xl shadow-md border border-stone-300"
                      />
                      {activity.photos[0].caption && (
                        <p className="text-[10px] text-stone-600 italic">
                          {activity.photos[0].caption}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-3 leading-relaxed text-sm text-stone-800 font-serif">
                    <p className="first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-950">
                      {activity.description}
                    </p>

                    {sec.highlightText && (
                      <blockquote className="p-3 bg-stone-200/80 border-l-4 border-amber-600 text-xs font-sans font-semibold italic text-stone-900 rounded-r-lg">
                        "{sec.highlightText}"
                      </blockquote>
                    )}
                  </div>

                  {hasPhoto && sec.photoAlignment !== 'left' && (
                    <div className="space-y-1">
                      <img
                        src={activity.photos[0].url}
                        alt={activity.title}
                        className="w-full h-60 object-cover rounded-xl shadow-md border border-stone-300"
                      />
                      {activity.photos[0].caption && (
                        <p className="text-[10px] text-stone-600 italic">
                          {activity.photos[0].caption}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Prayer Points Box */}
        {activePrayers.length > 0 && (
          <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-2xl font-sans space-y-3 break-inside-avoid">
            <div className="flex items-center space-x-2 text-amber-900">
              <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
              <h3 className="text-base font-bold">Motivos de Oração & Intercessão</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {activePrayers.map((pr) => (
                <div key={pr.id} className="p-3 bg-white rounded-xl border border-amber-200 space-y-1">
                  <h4 className="text-xs font-bold text-amber-950">{pr.title}</h4>
                  <p className="text-[11px] text-stone-700 leading-relaxed">{pr.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Cover Support Footer */}
        <div className="bg-stone-950 text-stone-100 p-8 rounded-2xl font-sans space-y-4 break-inside-avoid">
          <div className="flex items-center justify-between border-b border-stone-800 pb-4">
            <div className="space-y-0.5">
              <h3 className="text-lg font-bold text-amber-400">Parceria e Sustento Missionário</h3>
              <p className="text-xs text-stone-300">{profile.name} — {profile.agency}</p>
            </div>
            <HeartHandshake className="w-8 h-8 text-amber-400" />
          </div>

          <p className="text-xs text-stone-300 leading-relaxed">
            {report.financialMessage || profile.bankDetails}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-900 p-4 rounded-xl border border-stone-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-stone-400">Chave Pix Oficial</span>
              <p className="text-sm font-mono font-bold text-amber-300">{profile.pixKey}</p>
            </div>

            <div className="text-right text-xs text-stone-400">
              <p>Igreja Enviadora: <strong className="text-stone-200">{profile.sendingChurch}</strong></p>
              <p>Contato: <strong className="text-stone-200">{profile.whatsapp}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
