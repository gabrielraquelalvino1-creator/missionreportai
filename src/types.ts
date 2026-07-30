export type ActivityCategory =
  | 'evangelismo'
  | 'assistencia_social'
  | 'ensino_treinamento'
  | 'saude_medico'
  | 'construcao'
  | 'criancas'
  | 'igreja_local'
  | 'outros';

export interface ActivityPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface Activity {
  id: string;
  title: string;
  category: ActivityCategory;
  date: string; // YYYY-MM-DD
  description: string;
  location: string;
  impactPeopleCount?: number;
  impactDetails?: string;
  photos: ActivityPhoto[];
  videoUrl?: string;
  relatedPrayerIds?: string[];
  createdAt: string;
}

export type PrayerStatus = 'ativo' | 'respondido';

export interface PrayerRequest {
  id: string;
  title: string;
  description: string;
  category: 'saude' | 'recursos' | 'protecao' | 'frutos_espirituais' | 'família' | 'outros';
  status: PrayerStatus;
  dateAdded: string;
  dateAnswered?: string;
  testimony?: string;
  createdAt: string;
}

export interface Supporter {
  id: string;
  name: string;
  type: 'individual' | 'igreja' | 'organizacao';
  email: string;
  phone?: string;
  monthlyAmount: number;
  frequency: 'mensal' | 'trimestral' | 'avulso';
  status: 'ativo' | 'inativo';
  joinedDate: string;
}

export interface MissionaryProfile {
  id: string;
  name: string;
  familyName?: string;
  title: string; // ex: "Missionário em Moçambique"
  email: string;
  agency: string; // ex: "JOCUM", "JMM", "APMT", "INDEPENDENTE"
  sendingChurch: string;
  fieldLocation: string;
  country: string;
  avatarUrl?: string;
  agencyLogoUrl?: string;
  bio: string;
  keyVerse: string;
  pixKey: string;
  bankDetails: string;
  whatsapp?: string;
  instagram?: string;
  isLoggedIn: boolean;
}

export type MagazineTheme = 'classic_editorial' | 'modern_minimal' | 'sertao_field' | 'warm_vibrant';

export interface ReportSection {
  id: string;
  activityId: string;
  layoutType: 'two_columns_photo_right' | 'full_width_photo_left' | 'highlight_quote_grid' | 'cards_3_col';
  customTitle: string;
  highlightText?: string;
  photoAlignment: 'left' | 'right' | 'center' | 'top';
}

export interface Report {
  id: string;
  title: string;
  subtitle: string;
  periodLabel: string; // ex: "Julho - Agosto 2026"
  theme: MagazineTheme;
  coverPhotoUrl: string;
  editorialVerse: string;
  editorMessage: string;
  sections: ReportSection[];
  prayerSectionTitle: string;
  prayerIds: string[];
  financialMessage: string;
  privateToken: string;
  createdAt: string;
  isPublished: boolean;
}

export type ActiveTab = 'dashboard' | 'activities' | 'prayers' | 'supporters' | 'report_builder' | 'reports_list' | 'profile';
