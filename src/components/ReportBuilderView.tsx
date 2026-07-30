import React, { useState } from 'react';
import { Activity, MagazineTheme, MissionaryProfile, PrayerRequest, Report, ReportSection } from '../types';
import { Sparkles, BookOpen, Check, Layers, Layout, Palette, ArrowRight, Eye, Save, RefreshCw, Heart, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReportBuilderViewProps {
  profile: MissionaryProfile;
  activities: Activity[];
  prayers: PrayerRequest[];
  onSaveReport: (report: Report) => void;
  onPreviewReport: (report: Report) => void;
}

export const ReportBuilderView: React.FC<ReportBuilderViewProps> = ({
  profile,
  activities,
  prayers,
  onSaveReport,
  onPreviewReport,
}) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [reportTitle, setReportTitle] = useState('Relatório do Campo Missionário');
  const [subtitle, setSubtitle] = useState('Edição Especial de Atividades & Avanços no Reino');
  const [periodLabel, setPeriodLabel] = useState('Julho 2026');
  const [selectedTheme, setSelectedTheme] = useState<MagazineTheme>('classic_editorial');
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>(
    activities.map((a) => a.id)
  );
  const [selectedPrayerIds, setSelectedPrayerIds] = useState<string[]>(
    prayers.filter((p) => p.status === 'ativo').map((p) => p.id)
  );

  // AI Generated Layout State
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [editorialVerse, setEditorialVerse] = useState(
    profile.keyVerse || '"Pede-me, e te darei as nações por herança." — Salmos 2:8'
  );
  const [editorMessage, setEditorMessage] = useState(
    `Estimados parceiros e amados mantenedores, é com grande alegria no coração que compartilhamos o relatório de atividades do nosso ministério em ${profile.fieldLocation || 'campo missionário'}. Cada conquista aqui relatada é fruto das suas orações e fidelidade.`
  );
  const [sections, setSections] = useState<ReportSection[]>([]);
  const [financialMessage, setFinancialMessage] = useState(
    `Agradecemos profundamente a cada igreja e família mantenedora. Se você deseja continuar nos apoiando, utilize a chave Pix: ${profile.pixKey || 'marcos.pix@missao.org'}`
  );

  const coverPhotoUrl =
    activities.find((a) => a.photos && a.photos.length > 0)?.photos[0]?.url ||
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200';

  const toggleActivitySelection = (id: string) => {
    if (selectedActivityIds.includes(id)) {
      setSelectedActivityIds((prev) => prev.filter((item) => item !== id));
    } else {
      setSelectedActivityIds((prev) => [...prev, id]);
    }
  };

  const handleRunAIGenerator = async () => {
    if (selectedActivityIds.length === 0) return;

    setIsGeneratingAI(true);
    const selectedActs = activities.filter((a) => selectedActivityIds.includes(a.id));

    try {
      // 1. Generate Titles & Quotes
      const titlesRes = await fetch('/api/ai/generate-titles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          missionName: profile.name,
          location: profile.fieldLocation,
          activitiesSummary: selectedActs.map((a) => a.title).join('; '),
        }),
      });

      const titlesData = await titlesRes.json();
      if (titlesData.mainTitle) {
        setReportTitle(titlesData.mainTitle);
      }
      if (titlesData.subtitle) {
        setSubtitle(titlesData.subtitle);
      }

      // 2. Generate Layout Diagram
      const layoutRes = await fetch('/api/ai/layout-magazine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          missionaryInfo: profile,
          activities: selectedActs,
          prayerRequests: prayers.filter((p) => selectedPrayerIds.includes(p.id)),
        }),
      });

      const layoutData = await layoutRes.json();
      const layoutObj = layoutData.layout || {};

      if (layoutObj.headerVerse) {
        setEditorialVerse(layoutObj.headerVerse);
      }
      if (layoutObj.editorMessage) {
        setEditorMessage(layoutObj.editorMessage);
      }

      if (layoutObj.sections && Array.isArray(layoutObj.sections)) {
        const mappedSections: ReportSection[] = layoutObj.sections.map((sec: any, idx: number) => ({
          id: `sec-${idx}-${Date.now()}`,
          activityId: sec.activityId || selectedActs[idx]?.id || '',
          layoutType: sec.layoutType || (idx % 2 === 0 ? 'two_columns_photo_right' : 'full_width_photo_left'),
          customTitle: sec.title || selectedActs[idx]?.title || 'Atividade de Campo',
          highlightText: sec.highlightText || selectedActs[idx]?.impactDetails || '',
          photoAlignment: (sec.photoAlignment as any) || (idx % 2 === 0 ? 'right' : 'left'),
        }));
        setSections(mappedSections);
      } else {
        // Fallback mapping
        const fallbackSections: ReportSection[] = selectedActs.map((act, idx) => ({
          id: `sec-${idx}`,
          activityId: act.id,
          layoutType: idx % 2 === 0 ? 'two_columns_photo_right' : 'full_width_photo_left',
          customTitle: act.title,
          highlightText: act.impactDetails || act.description.slice(0, 150) + '...',
          photoAlignment: idx % 2 === 0 ? 'right' : 'left',
        }));
        setSections(fallbackSections);
      }

      setStep(3); // Go to Preview/Customize step
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
      });
    } catch (err) {
      console.error('AI Layout Generation Error:', err);
      // Fallback local layout
      const fallbackSections: ReportSection[] = selectedActs.map((act, idx) => ({
        id: `sec-${idx}`,
        activityId: act.id,
        layoutType: idx % 2 === 0 ? 'two_columns_photo_right' : 'full_width_photo_left',
        customTitle: act.title,
        highlightText: act.impactDetails || act.description.slice(0, 150) + '...',
        photoAlignment: idx % 2 === 0 ? 'right' : 'left',
      }));
      setSections(fallbackSections);
      setStep(3);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleBuildFinalReportObject = (): Report => {
    return {
      id: `rep-${Date.now()}`,
      title: reportTitle,
      subtitle,
      periodLabel,
      theme: selectedTheme,
      coverPhotoUrl,
      editorialVerse,
      editorMessage,
      sections,
      prayerSectionTitle: 'Motivos de Oração & Intercessão',
      prayerIds: selectedPrayerIds,
      financialMessage,
      privateToken: `tok-${Math.random().toString(36).substring(2, 10)}`,
      createdAt: new Date().toISOString(),
      isPublished: true,
    };
  };

  const handleSaveAndPreview = () => {
    const reportObj = handleBuildFinalReportObject();
    onSaveReport(reportObj);
    onPreviewReport(reportObj);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Wizard Step Indicator */}
      <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 rounded-xl bg-[#1A1A1A] p-0.5 flex items-center justify-center font-bold text-[#F5F2ED] text-sm">
            <Sparkles className="w-5 h-5 text-[#C18C5D]" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-[#1A1A1A]">Gerador de Revista Missionária com IA</h1>
            <p className="text-xs text-[#7E7469]">Diagramação automática com visual de revista profissional</p>
          </div>
        </div>

        {/* Steps */}
        <div className="flex items-center space-x-2 text-xs">
          <div
            className={`px-3 py-1 rounded-lg font-semibold flex items-center space-x-1.5 ${
              step === 1 ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'bg-[#F5F2ED] text-[#7E7469] border border-[#E5DDD0]'
            }`}
          >
            <span>1. Selecionar Dados</span>
          </div>

          <div
            className={`px-3 py-1 rounded-lg font-semibold flex items-center space-x-1.5 ${
              step === 2 ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'bg-[#F5F2ED] text-[#7E7469] border border-[#E5DDD0]'
            }`}
          >
            <span>2. Diagramar com IA</span>
          </div>

          <div
            className={`px-3 py-1 rounded-lg font-semibold flex items-center space-x-1.5 ${
              step === 3 ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'bg-[#F5F2ED] text-[#7E7469] border border-[#E5DDD0]'
            }`}
          >
            <span>3. Visualizar & Exportar</span>
          </div>
        </div>
      </div>

      {/* STEP 1: Select Activities & Preferences */}
      {step === 1 && (
        <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-[#1A1A1A]">Passo 1: Escolha as Atividades e o Período</h2>
            <p className="text-xs text-[#7E7469]">
              Marque as histórias de campo que você deseja incluir nesta edição da revista
            </p>
          </div>

          {/* Period Label */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Período / Edição do Relatório
              </label>
              <input
                type="text"
                value={periodLabel}
                onChange={(e) => setPeriodLabel(e.target.value)}
                placeholder="Ex: Julho - Agosto 2026"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Estilo Visual / Tema da Diagramação
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value as MagazineTheme)}
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              >
                <option value="classic_editorial">Clássico Editorial (Serif, Elegante, Luxo)</option>
                <option value="modern_minimal">Moderno Minimalista (Clean, Minimal)</option>
                <option value="sertao_field">Sertão & Campo (Tons terrosos e rústicos)</option>
                <option value="warm_vibrant">Vibrante & Real (Azul real e Dourado)</option>
              </select>
            </div>
          </div>

          {/* Activities Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1A1A1A]">
                Atividades Disponíveis ({selectedActivityIds.length} selecionadas)
              </label>
              <button
                type="button"
                onClick={() =>
                  setSelectedActivityIds(
                    selectedActivityIds.length === activities.length ? [] : activities.map((a) => a.id)
                  )
                }
                className="text-xs text-[#A26E41] hover:underline font-semibold"
              >
                {selectedActivityIds.length === activities.length ? 'Desmarcar Todas' : 'Selecionar Todas'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activities.map((act) => {
                const isSelected = selectedActivityIds.includes(act.id);
                return (
                  <div
                    key={act.id}
                    onClick={() => toggleActivitySelection(act.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 ${
                      isSelected
                        ? 'bg-[#F5F2ED] border-[#C18C5D] text-[#1A1A1A]'
                        : 'bg-[#FCFAF7] border-[#E5DDD0] text-[#7E7469] hover:border-[#D4C6B5]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        isSelected ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold' : 'border border-[#E5DDD0]'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#C18C5D] stroke-[3]" />}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-semibold uppercase text-[#A26E41]">
                          {act.category.replace('_', ' ')}
                        </span>
                        <span className="text-[#7E7469]">{act.date}</span>
                      </div>
                      <h4 className="font-serif text-xs font-bold truncate text-[#1A1A1A]">{act.title}</h4>
                      <p className="text-[11px] text-[#524B43] line-clamp-2 leading-tight">
                        {act.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Step 1 -> 2 */}
          <div className="flex items-center justify-end pt-4 border-t border-[#E5DDD0]">
            <button
              onClick={() => setStep(2)}
              disabled={selectedActivityIds.length === 0}
              className="flex items-center space-x-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-semibold text-xs px-6 py-3 rounded-xl shadow-sm transition-all disabled:opacity-50"
            >
              <span>Avançar para Diagramação IA</span>
              <ArrowRight className="w-4 h-4 text-[#C18C5D]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: AI Generation Engine Trigger */}
      {step === 2 && (
        <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-8 text-center space-y-6 shadow-sm">
          <div className="w-16 h-16 bg-[#1A1A1A] rounded-2xl p-0.5 mx-auto shadow-md">
            <div className="w-full h-full bg-[#FCFAF7] rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-[#C18C5D] animate-pulse" />
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h2 className="font-serif text-xl font-bold text-[#1A1A1A]">A Inteligência Artificial Diagramadora</h2>
            <p className="text-xs text-[#7E7469] leading-relaxed">
              Nossa IA analisará a quantidade de texto e fotos das {selectedActivityIds.length} atividades selecionadas, criando títulos impactantes e distribuindo as matérias em colunas duplas no estilo revista editorial.
            </p>
          </div>

          <div className="flex items-center justify-center space-x-4 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2.5 text-xs font-semibold text-[#7E7469] hover:text-[#1A1A1A] bg-[#F5F2ED] rounded-xl border border-[#E5DDD0]"
            >
              Voltar
            </button>

            <button
              onClick={handleRunAIGenerator}
              disabled={isGeneratingAI}
              className="flex items-center space-x-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-bold text-xs px-6 py-3 rounded-xl shadow-sm transition-all"
            >
              <Sparkles className={`w-4 h-4 text-[#C18C5D] ${isGeneratingAI ? 'animate-spin' : ''}`} />
              <span>{isGeneratingAI ? 'Diagramando e Organizando Fotos...' : 'Gerar Diagramação com IA Agora'}</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Preview Layout & Finalize */}
      {step === 3 && (
        <div className="space-y-6">
          {/* Top Actions */}
          <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3 shadow-sm">
            <div className="space-y-0.5">
              <h2 className="font-serif text-base font-bold text-[#1A1A1A]">Pré-visualização do Relatório Diagramado</h2>
              <p className="text-xs text-[#7E7469]">
                A IA estruturou seu relatório em formato revista. Veja o resultado abaixo:
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setStep(1)}
                className="px-3 py-1.5 text-xs font-semibold text-[#7E7469] hover:text-[#1A1A1A] bg-[#F5F2ED] rounded-lg border border-[#E5DDD0]"
              >
                Alterar Atividades
              </button>

              <button
                onClick={handleSaveAndPreview}
                className="flex items-center space-x-1.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-bold text-xs px-5 py-2 rounded-xl shadow-sm transition-all"
              >
                <Eye className="w-4 h-4 text-[#C18C5D]" />
                <span>Abrir Modo Leitor & Imprimir PDF</span>
              </button>
            </div>
          </div>

          {/* Magazine Mockup Container */}
          <div className="bg-stone-100 text-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-stone-300 p-6 sm:p-10 space-y-10 font-serif">
            {/* Magazine Cover / Header */}
            <div className="border-b-2 border-stone-900 pb-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-sans text-stone-600 uppercase tracking-widest border-b border-stone-300 pb-2">
                <span>{profile.agency || 'Agência Missionária'}</span>
                <span className="font-bold text-stone-900">{periodLabel}</span>
                <span>{profile.fieldLocation || 'Campo Missionário'}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-950 leading-tight">
                {reportTitle}
              </h1>
              <p className="text-base sm:text-lg text-stone-700 italic font-sans">
                {subtitle}
              </p>
            </div>

            {/* Editorial Header Verse & Message */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-stone-200/70 p-6 rounded-xl border border-stone-300 font-sans">
              <div className="md:col-span-1 border-r border-stone-300 pr-4 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800">
                  Palavra do Período
                </span>
                <p className="text-xs text-stone-800 italic leading-relaxed">
                  {editorialVerse}
                </p>
              </div>

              <div className="md:col-span-2 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-600">
                  Mensagem do Missionário
                </span>
                <p className="text-xs text-stone-800 leading-relaxed">
                  {editorMessage}
                </p>
              </div>
            </div>

            {/* Sections / Articles Grid */}
            <div className="space-y-12">
              {sections.map((sec, idx) => {
                const activity = activities.find((a) => a.id === sec.activityId);
                if (!activity) return null;

                const hasPhoto = activity.photos && activity.photos.length > 0;

                return (
                  <div key={sec.id} className="border-b border-stone-300 pb-10 space-y-4">
                    <div className="flex items-center space-x-2 font-sans text-[11px] font-bold text-amber-800 uppercase tracking-widest">
                      <span>Artigo #{idx + 1}</span>
                      <span>•</span>
                      <span>{activity.category.replace('_', ' ')}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-stone-950">
                      {sec.customTitle || activity.title}
                    </h2>

                    {/* Layout Variants */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start font-sans">
                      {hasPhoto && sec.photoAlignment === 'left' && (
                        <div className="space-y-1">
                          <img
                            src={activity.photos[0].url}
                            alt={activity.title}
                            className="w-full h-64 object-cover rounded-lg shadow-md border border-stone-300"
                          />
                          {activity.photos[0].caption && (
                            <p className="text-[10px] text-stone-600 italic">
                              {activity.photos[0].caption}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="space-y-3 leading-relaxed text-sm text-stone-800 font-serif">
                        <p className="first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-stone-900">
                          {activity.description}
                        </p>

                        {sec.highlightText && (
                          <blockquote className="p-3 bg-stone-200 border-l-4 border-amber-600 text-xs font-sans font-semibold italic text-stone-900">
                            "{sec.highlightText}"
                          </blockquote>
                        )}
                      </div>

                      {hasPhoto && sec.photoAlignment !== 'left' && (
                        <div className="space-y-1">
                          <img
                            src={activity.photos[0].url}
                            alt={activity.title}
                            className="w-full h-64 object-cover rounded-lg shadow-md border border-stone-300"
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

            {/* Support Footer Block */}
            <div className="bg-stone-950 text-stone-100 p-6 sm:p-8 rounded-2xl font-sans space-y-3">
              <h3 className="text-base font-bold text-amber-400">Apoie este Trabalho no Campo</h3>
              <p className="text-xs text-stone-300 leading-relaxed">{financialMessage}</p>
              <div className="pt-2 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span>Chave Pix: <strong className="text-amber-300">{profile.pixKey}</strong></span>
                <span>{profile.name} — {profile.agency}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
