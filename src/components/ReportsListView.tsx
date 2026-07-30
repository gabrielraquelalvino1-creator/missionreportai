import React from 'react';
import { Report } from '../types';
import { FileText, Eye, Share2, Plus, Sparkles, Calendar, Trash2 } from 'lucide-react';

interface ReportsListViewProps {
  reports: Report[];
  onOpenReportBuilder: () => void;
  onViewReport: (report: Report) => void;
  onOpenSocialModal: (report: Report) => void;
  onDeleteReport: (id: string) => void;
}

export const ReportsListView: React.FC<ReportsListViewProps> = ({
  reports,
  onOpenReportBuilder,
  onViewReport,
  onOpenSocialModal,
  onDeleteReport,
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#1A1A1A] flex items-center space-x-2">
            <FileText className="w-5 h-5 text-[#A26E41]" />
            <span>Relatórios Diagramados & Revistas</span>
          </h1>
          <p className="text-xs text-[#7E7469]">
            Histórico de edições publicadas e relatórios prontos para exportação PDF ou compartilhamento
          </p>
        </div>

        <button
          onClick={onOpenReportBuilder}
          className="flex items-center justify-center space-x-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-[#C18C5D]" />
          <span>Criar Novo Relatório Revista</span>
        </button>
      </div>

      {reports.length === 0 ? (
        <div className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl p-12 text-center space-y-3 shadow-sm">
          <FileText className="w-12 h-12 text-[#C18C5D]/50 mx-auto" />
          <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Nenhum relatório diagramado ainda</h3>
          <p className="text-xs text-[#7E7469] max-w-sm mx-auto">
            Utilize nosso gerador automático com Inteligência Artificial para diagramar suas fotos e atividades em estilo revista.
          </p>
          <button
            onClick={onOpenReportBuilder}
            className="mt-2 inline-flex items-center space-x-2 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] px-4 py-2 rounded-xl text-xs font-bold transition-all"
          >
            <Plus className="w-4 h-4 text-[#C18C5D]" />
            <span>Gerar Meu Primeiro Relatório</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl overflow-hidden hover:border-[#D4C6B5] transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                {/* Cover Thumbnail */}
                <div className="relative h-44 bg-[#F5F2ED] overflow-hidden border-b border-[#E5DDD0]">
                  <img
                    src={
                      rep.coverPhotoUrl ||
                      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
                    }
                    alt={rep.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent"></div>

                  <span className="absolute top-3 left-3 bg-[#FCFAF7]/90 backdrop-blur-md text-[#A26E41] text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#E5DDD0] uppercase tracking-wider">
                    {rep.periodLabel}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-base font-bold text-[#1A1A1A] group-hover:text-[#A26E41] transition-colors line-clamp-1">
                    {rep.title}
                  </h3>
                  <p className="text-xs text-[#7E7469] italic line-clamp-1">{rep.subtitle}</p>

                  <div className="pt-2 flex items-center space-x-2 text-[11px] text-[#7E7469]">
                    <Calendar className="w-3.5 h-3.5 text-[#A26E41]" />
                    <span>Gerado em: {new Date(rep.createdAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="px-5 py-3 bg-[#F5F2ED]/60 border-t border-[#E5DDD0] flex items-center justify-between gap-2">
                <button
                  onClick={() => onViewReport(rep)}
                  className="flex-1 flex items-center justify-center space-x-1.5 bg-[#1A1A1A] hover:bg-[#2D2621] text-[#F5F2ED] font-semibold text-xs py-2 rounded-xl transition-all shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5 text-[#C18C5D]" />
                  <span>Ler / Imprimir</span>
                </button>

                <button
                  onClick={() => onOpenSocialModal(rep)}
                  className="p-2 bg-[#F5F2ED] hover:bg-[#EAE2D5] text-[#1A1A1A] rounded-xl transition-colors border border-[#E5DDD0]"
                  title="Resumo para WhatsApp / Redes"
                >
                  <Share2 className="w-4 h-4 text-[#A26E41]" />
                </button>

                <button
                  onClick={() => onDeleteReport(rep.id)}
                  className="p-2 bg-[#F5F2ED] hover:bg-[#EAE2D5] text-[#7E7469] hover:text-rose-600 rounded-xl transition-colors border border-[#E5DDD0]"
                  title="Excluir Relatório"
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
