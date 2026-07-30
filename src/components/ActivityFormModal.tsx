import React, { useState } from 'react';
import { X, Plus, Trash2, Upload, Sparkles, Image as ImageIcon, MapPin, Calendar, Heart, Video } from 'lucide-react';
import { Activity, ActivityCategory, ActivityPhoto, PrayerRequest } from '../types';

interface ActivityFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (activity: Activity) => void;
  prayersList: PrayerRequest[];
}

export const ActivityFormModal: React.FC<ActivityFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  prayersList,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ActivityCategory>('evangelismo');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [impactPeopleCount, setImpactPeopleCount] = useState<number | undefined>(undefined);
  const [impactDetails, setImpactDetails] = useState('');
  const [photos, setPhotos] = useState<ActivityPhoto[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [selectedPrayerIds, setSelectedPrayerIds] = useState<string[]>([]);
  const [isEnhancingText, setIsEnhancingText] = useState(false);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newPhoto: ActivityPhoto = {
            id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            url: event.target.result as string,
            caption: file.name.split('.')[0] || 'Foto do campo',
          };
          setPhotos((prev) => [...prev, newPhoto]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddSampleUnsplashPhoto = () => {
    const sampleUrls = [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1000',
    ];
    const randomUrl = sampleUrls[Math.floor(Math.random() * sampleUrls.length)];
    setPhotos((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        url: randomUrl,
        caption: 'Registro fotográfico do evento',
      },
    ]);
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handlePhotoCaptionChange = (id: string, caption: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, caption } : p))
    );
  };

  const handleAIEnhanceDescription = async () => {
    if (!description.trim()) return;
    setIsEnhancingText(true);
    try {
      const res = await fetch('/api/ai/enhance-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalText: description,
          targetAudience: 'mantenedores e parceiros de missões',
          style: 'inspirador, envolvente e focado na ação de Deus',
        }),
      });
      const data = await res.json();
      if (data.enhancedText) {
        setDescription(data.enhancedText);
      }
    } catch (err) {
      console.error('AI Enhance Text Error:', err);
    } finally {
      setIsEnhancingText(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title,
      category,
      date,
      location: location || 'Campo Missionário',
      description,
      impactPeopleCount: impactPeopleCount ? Number(impactPeopleCount) : undefined,
      impactDetails: impactDetails || undefined,
      photos,
      videoUrl: videoUrl || undefined,
      relatedPrayerIds: selectedPrayerIds,
      createdAt: new Date().toISOString(),
    };

    onSave(newActivity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FCFAF7] border border-[#E5DDD0] rounded-2xl shadow-xl overflow-hidden text-[#1A1A1A] my-8">
        {/* Modal Header */}
        <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#E5DDD0] flex items-center justify-between text-[#F5F2ED]">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-[#FCFAF7]/10 text-[#C18C5D] rounded-xl border border-[#FCFAF7]/20">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Cadastrar Nova Atividade do Campo</h2>
              <p className="text-xs text-[#EAE2D5] font-sans">
                Registre acontecimentos, depoimentos e mídias para compor os relatórios automáticos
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

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Título da Atividade *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Culto de Ação de Graças na Aldeia Mahole"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">Categoria *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ActivityCategory)}
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              >
                <option value="evangelismo">Evangelismo</option>
                <option value="assistencia_social">Ação Social / Poços</option>
                <option value="criancas">Crianças & EBF</option>
                <option value="ensino_treinamento">Treinamento / Ensino</option>
                <option value="saude_medico">Saúde & Atendimento</option>
                <option value="construcao">Construção & Reformas</option>
                <option value="igreja_local">Igreja Local</option>
                <option value="outros">Outros</option>
              </select>
            </div>
          </div>

          {/* Date & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Data da Realização</span>
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Localização / Comunidade</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Aldeia Mahole, Nampula"
                className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
          </div>

          {/* Description with AI Polish */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#524B43]">
                Relato Detalhado / Depoimento *
              </label>
              <button
                type="button"
                onClick={handleAIEnhanceDescription}
                disabled={isEnhancingText || !description.trim()}
                className="flex items-center space-x-1 text-[11px] font-semibold text-[#1A1A1A] bg-[#F5F2ED] hover:bg-[#EAE2D5] px-2 py-0.5 rounded-md border border-[#E5DDD0] transition-all disabled:opacity-50"
                title="Ajusta o texto com IA mantendo a autenticidade e melhorando o tom da leitura"
              >
                <Sparkles className={`w-3 h-3 text-[#C18C5D] ${isEnhancingText ? 'animate-spin' : ''}`} />
                <span>{isEnhancingText ? 'Melhorando...' : 'Polir Texto com IA'}</span>
              </button>
            </div>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva o que aconteceu, depoimentos de impactados, milagres ou momentos marcantes..."
              className="w-full px-3 py-2 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D] leading-relaxed"
            />
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl">
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Pessoas Impactadas (Número estimado)
              </label>
              <input
                type="number"
                value={impactPeopleCount || ''}
                onChange={(e) => setImpactPeopleCount(e.target.value ? Number(e.target.value) : undefined)}
                placeholder="Ex: 150"
                className="w-full px-3 py-1.5 bg-[#FCFAF7] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1">
                Resumo do Impacto Alcançado
              </label>
              <input
                type="text"
                value={impactDetails}
                onChange={(e) => setImpactDetails(e.target.value)}
                placeholder="Ex: 120 Bíblias entregues e 1 poço instalado"
                className="w-full px-3 py-1.5 bg-[#FCFAF7] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
              />
            </div>
          </div>

          {/* Photo Uploads */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-[#524B43] flex items-center space-x-1">
                <ImageIcon className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Fotos e Galeria da Atividade ({photos.length})</span>
              </label>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleAddSampleUnsplashPhoto}
                  className="text-[11px] text-[#A26E41] hover:underline font-semibold"
                >
                  + Adicionar foto demonstrativa
                </button>
              </div>
            </div>

            {/* Dropzone & Preview Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {photos.map((photo) => (
                <div key={photo.id} className="relative group bg-[#F5F2ED] border border-[#E5DDD0] rounded-xl overflow-hidden">
                  <img src={photo.url} alt="Upload" className="w-full h-24 object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(photo.id)}
                    className="absolute top-1 right-1 p-1 bg-rose-600/80 hover:bg-rose-600 text-white rounded-md text-xs shadow transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <input
                    type="text"
                    value={photo.caption || ''}
                    onChange={(e) => handlePhotoCaptionChange(photo.id, e.target.value)}
                    placeholder="Legenda da foto..."
                    className="w-full px-1.5 py-1 bg-[#FCFAF7] text-[10px] text-[#1A1A1A] border-t border-[#E5DDD0] focus:outline-none"
                  />
                </div>
              ))}

              <label className="border-2 border-dashed border-[#E5DDD0] hover:border-[#C18C5D] bg-[#F5F2ED]/50 hover:bg-[#F5F2ED] rounded-xl h-24 flex flex-col items-center justify-center cursor-pointer transition-colors p-2 text-center">
                <Upload className="w-5 h-5 text-[#A26E41] mb-1" />
                <span className="text-[11px] font-semibold text-[#1A1A1A]">Upload de Foto</span>
                <span className="text-[9px] text-[#7E7469]">PNG, JPG, WEBP</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Video Link */}
          <div>
            <label className="block text-xs font-semibold text-[#524B43] mb-1 flex items-center space-x-1">
              <Video className="w-3.5 h-3.5 text-[#A26E41]" />
              <span>Link de Vídeo no YouTube / Vimeo (Opcional)</span>
            </label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3 py-1.5 bg-[#F5F2ED] border border-[#E5DDD0] rounded-lg text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C18C5D]"
            />
          </div>

          {/* Linked Prayer Points */}
          {prayersList.length > 0 && (
            <div>
              <label className="block text-xs font-semibold text-[#524B43] mb-1.5 flex items-center space-x-1">
                <Heart className="w-3.5 h-3.5 text-[#A26E41]" />
                <span>Vincular Pedidos de Oração Relacionados</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {prayersList.map((pr) => {
                  const isSelected = selectedPrayerIds.includes(pr.id);
                  return (
                    <button
                      type="button"
                      key={pr.id}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedPrayerIds((prev) => prev.filter((id) => id !== pr.id));
                        } else {
                          setSelectedPrayerIds((prev) => [...prev, pr.id]);
                        }
                      }}
                      className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                        isSelected
                          ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A] font-semibold'
                          : 'bg-[#F5F2ED] text-[#7E7469] border-[#E5DDD0] hover:border-[#D4C6B5]'
                      }`}
                    >
                      {pr.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Submit Action */}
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
              <Plus className="w-4 h-4 text-[#C18C5D]" />
              <span>Salvar Atividade</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
