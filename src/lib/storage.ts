import { MissionaryProfile, Activity, PrayerRequest, Supporter, Report } from '../types';

const PROFILE_KEY = 'mission_report_ai_profile';
const ACTIVITIES_KEY = 'mission_report_ai_activities';
const PRAYERS_KEY = 'mission_report_ai_prayers';
const SUPPORTERS_KEY = 'mission_report_ai_supporters';
const REPORTS_KEY = 'mission_report_ai_reports';

export const INITIAL_PROFILE: MissionaryProfile = {
  id: 'm-001',
  name: 'Pr. Marcos & Priscila Silva',
  familyName: 'Família Silva',
  title: 'Missionários no Leste Asiático e Assistência Comunitária',
  email: 'marcos.priscila@missaoafrica.org',
  agency: 'JOCUM - Jovens Com Uma Missão',
  sendingChurch: 'Igreja Batista Central - SP',
  fieldLocation: 'Nampula & Zambézia',
  country: 'Moçambique',
  avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400',
  agencyLogoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&q=80&w=200',
  bio: 'Atuando há 6 anos no fortalecimento de comunidades rurais através da perfuração de poços de água limpa, alfabetização de crianças e implantação de igrejas locais.',
  keyVerse: '"Pede-me, e te darei as nações por herança e as extremidades da terra por tua possessão." — Salmos 2:8',
  pixKey: 'marcos.silva.pix@missao.org.br',
  bankDetails: 'Banco do Brasil - Ag: 1234-5 | C/C: 98765-4 (CNPJ JOCUM: 00.123.456/0001-89)',
  whatsapp: '+55 11 98765-4321',
  instagram: '@familiasilva.nomundo',
  isLoggedIn: true,
};

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    title: 'Inauguração do Poço de Água Viva na Aldeia Mahole',
    category: 'assistencia_social',
    date: '2026-07-20',
    location: 'Aldeia Mahole, Província de Nampula',
    description: 'Após 3 meses de mobilização e perfuração, entregamos um novo poço artesiano com água potável para mais de 180 famílias. Antes, as mulheres caminhavam 7km por dia para buscar água turva. No dia da entrega, realizamos um culto de gratidão e distribuímos 120 Bíblias na língua Macua.',
    impactPeopleCount: 650,
    impactDetails: '650 pessoas com água limpa permanente + 120 Bíblias distribuídas',
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1000',
        caption: 'Crianças celebrando a chegada da água limpa na bomba comunitária',
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000',
        caption: 'Momento de oração com as lideranças locais na inauguração do poço',
      },
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '2026-07-20T10:00:00Z',
  },
  {
    id: 'act-2',
    title: 'Escola Bíblica de Férias e Distribuição de Kits Escolares',
    category: 'criancas',
    date: '2026-07-12',
    location: 'Centro Comunitário de Nampula',
    description: 'Reunimos mais de 230 crianças durante 4 dias para teatro bíblico, refeições nutritivas e lições de higiene. Com a oferta enviada pelos parceiros, entregamos cadernos, lápis e mochilas para todas as crianças matriculadas no segundo semestre escolar.',
    impactPeopleCount: 230,
    impactDetails: '230 crianças atendidas com reforço alimentar e material escolar',
    photos: [
      {
        id: 'p3',
        url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1000',
        caption: 'Classe de crianças participando ativamente das lições bíblicas ilustradas',
      },
      {
        id: 'p4',
        url: 'https://images.unsplash.com/photo-1489710435880-ab398345021c?auto=format&fit=crop&q=80&w=1000',
        caption: 'Entrega dos novos kits de lápis e cadernos para os estudantes',
      },
    ],
    createdAt: '2026-07-12T15:30:00Z',
  },
  {
    id: 'act-3',
    title: 'Seminário de Capacitação de Líderes Locais e Pastores',
    category: 'ensino_treinamento',
    date: '2026-06-28',
    location: 'Igreja Boas Novas, Zambézia',
    description: 'Recebemos 35 obreiros e pastores rurais para 3 dias de treinamento focado em hermenêutica pastoral, cuidados com a família do ministro e plantação de igrejas autossustentáveis. Cada participante recebeu um exemplar do Comentário Bíblico em Português.',
    impactPeopleCount: 35,
    impactDetails: '35 líderes fortalecidos impactando 35 comunidades distritais',
    photos: [
      {
        id: 'p5',
        url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1000',
        caption: 'Líderes reunidos em momento de estudo bíblico e troca de experiências',
      },
    ],
    createdAt: '2026-06-28T18:00:00Z',
  },
  {
    id: 'act-4',
    title: 'Atendimento Médico Voluntário e Triagem Comunitária',
    category: 'saude_medico',
    date: '2026-06-15',
    location: 'Posto de Saúde Comunitário',
    description: 'Com o apoio de médicos voluntários do Brasil, realizamos 140 consultas médicas, distribuição de antitérmicos e vermífugos, e palestras de prevenção contra a malária com entrega de mosquiteiros impregnados.',
    impactPeopleCount: 140,
    impactDetails: '140 consultas + 80 mosquiteiros distribuídos para famílias com bebês',
    photos: [
      {
        id: 'p6',
        url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
        caption: 'Equipe de saúde atendendo famílias na fila de triagem comunitária',
      },
    ],
    createdAt: '2026-06-15T09:00:00Z',
  },
];

export const INITIAL_PRAYERS: PrayerRequest[] = [
  {
    id: 'pr-1',
    title: 'Saúde da Família no Período de Chuvas',
    description: 'Oramos por proteção contra os surtos de malária durante a estação úmida e renovo físico para a Priscila.',
    category: 'saude',
    status: 'ativo',
    dateAdded: '2026-07-01',
    createdAt: '2026-07-01T10:00:00Z',
  },
  {
    id: 'pr-2',
    title: 'Autorização e Licenciamento do Veículo Missionário',
    description: 'Pedimos oração pelos trâmites burocráticos na alfândega para liberação da caminhonete de transporte de suprimentos.',
    category: 'recursos',
    status: 'respondido',
    dateAdded: '2026-05-10',
    dateAnswered: '2026-07-18',
    testimony: 'Deus moveu o coração do chefe da alfândega e a caminhonete foi isenta de taxas abusivas! Já está rodando nas aldeias.',
    createdAt: '2026-05-10T10:00:00Z',
  },
  {
    id: 'pr-3',
    title: 'Abertura do Novo Núcleo Infantil na Aldeia Namicopo',
    description: 'Oramos para que os anciãos da tribo concedam autorização de uso do terreno comunitário para a construção da sala de aula.',
    category: 'frutos_espirituais',
    status: 'ativo',
    dateAdded: '2026-07-10',
    createdAt: '2026-07-10T10:00:00Z',
  },
];

export const INITIAL_SUPPORTERS: Supporter[] = [
  {
    id: 'sup-1',
    name: 'Igreja Batista Central de São Paulo',
    type: 'igreja',
    email: 'missoes@ibcsp.org.br',
    phone: '(11) 3344-5566',
    monthlyAmount: 2500,
    frequency: 'mensal',
    status: 'ativo',
    joinedDate: '2021-03-15',
  },
  {
    id: 'sup-2',
    name: 'Família Oliveira',
    type: 'individual',
    email: 'carlos.oliveira@gmail.com',
    phone: '(11) 99112-2334',
    monthlyAmount: 350,
    frequency: 'mensal',
    status: 'ativo',
    joinedDate: '2022-08-01',
  },
  {
    id: 'sup-3',
    name: 'Igreja Presbiteriana do Redentor',
    type: 'igreja',
    email: 'tesouraria@ipredentor.org',
    monthlyAmount: 1200,
    frequency: 'mensal',
    status: 'ativo',
    joinedDate: '2023-01-10',
  },
  {
    id: 'sup-4',
    name: 'Dr. Roberto & Dra. Fernanda Alencar',
    type: 'individual',
    email: 'roberto.alencar@med.br',
    monthlyAmount: 500,
    frequency: 'mensal',
    status: 'ativo',
    joinedDate: '2024-05-20',
  },
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: 'rep-julho-2026',
    title: 'Inauguração de Poço & Avanço no Campo',
    subtitle: 'Boletim Missionário Informativo — Edição Especial de Inverno',
    periodLabel: 'Julho 2026',
    theme: 'classic_editorial',
    coverPhotoUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200',
    editorialVerse: '"O Senhor guiará você continuamente; ele satisfará os seus desejos numa terra ressequida e fortalecerá os seus ossos." — Isaías 58:11',
    editorMessage: 'Queridos irmãos e mantenedores, este mês celebramos a fidelidade do Senhor ao ver a alegria das famílias da Aldeia Mahole recebendo água pura pela primeira vez. Cada gota d\'água é uma oportunidade de pregarmos sobre a Água da Vida.',
    sections: [
      {
        id: 'sec-1',
        activityId: 'act-1',
        layoutType: 'two_columns_photo_right',
        customTitle: 'Água Limpa e Esperança na Aldeia Mahole',
        highlightText: 'Mais de 650 pessoas agora contam com água potável diária ao lado da igreja local.',
        photoAlignment: 'right',
      },
      {
        id: 'sec-2',
        activityId: 'act-2',
        layoutType: 'full_width_photo_left',
        customTitle: 'Escola Bíblica e Apoio Escolar para 230 Crianças',
        highlightText: 'Cadernos, mochilas e a Palavra de Deus plantada nos corações da nova geração.',
        photoAlignment: 'left',
      },
    ],
    prayerSectionTitle: 'Clamor pelo Leste Africano',
    prayerIds: ['pr-1', 'pr-3'],
    financialMessage: 'Agradecemos de todo o coração aos nossos 4 mantenedores fixos. Se desejar apoiar este trabalho, utilize a chave Pix abaixo.',
    privateToken: 'token-preview-2026-julho',
    createdAt: '2026-07-25T12:00:00Z',
    isPublished: true,
  },
];

// Helper Storage Getters & Setters
export function getStoredProfile(): MissionaryProfile {
  const data = localStorage.getItem(PROFILE_KEY);
  if (!data) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(INITIAL_PROFILE));
    return INITIAL_PROFILE;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_PROFILE;
  }
}

export function saveStoredProfile(profile: MissionaryProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function getStoredActivities(): Activity[] {
  const data = localStorage.getItem(ACTIVITIES_KEY);
  if (!data) {
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(INITIAL_ACTIVITIES));
    return INITIAL_ACTIVITIES;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_ACTIVITIES;
  }
}

export function saveStoredActivities(activities: Activity[]) {
  localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities));
}

export function getStoredPrayers(): PrayerRequest[] {
  const data = localStorage.getItem(PRAYERS_KEY);
  if (!data) {
    localStorage.setItem(PRAYERS_KEY, JSON.stringify(INITIAL_PRAYERS));
    return INITIAL_PRAYERS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_PRAYERS;
  }
}

export function saveStoredPrayers(prayers: PrayerRequest[]) {
  localStorage.setItem(PRAYERS_KEY, JSON.stringify(prayers));
}

export function getStoredSupporters(): Supporter[] {
  const data = localStorage.getItem(SUPPORTERS_KEY);
  if (!data) {
    localStorage.setItem(SUPPORTERS_KEY, JSON.stringify(INITIAL_SUPPORTERS));
    return INITIAL_SUPPORTERS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_SUPPORTERS;
  }
}

export function saveStoredSupporters(supporters: Supporter[]) {
  localStorage.setItem(SUPPORTERS_KEY, JSON.stringify(supporters));
}

export function getStoredReports(): Report[] {
  const data = localStorage.getItem(REPORTS_KEY);
  if (!data) {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
    return INITIAL_REPORTS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_REPORTS;
  }
}

export function saveStoredReports(reports: Report[]) {
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function resetToSeedData() {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(INITIAL_PROFILE));
  localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(INITIAL_ACTIVITIES));
  localStorage.setItem(PRAYERS_KEY, JSON.stringify(INITIAL_PRAYERS));
  localStorage.setItem(SUPPORTERS_KEY, JSON.stringify(INITIAL_SUPPORTERS));
  localStorage.setItem(REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
}
