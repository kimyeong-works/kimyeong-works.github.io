export type ViewId = 'home' | 'brand-beacon' | 'mallang';

export interface GallerySlide {
  src: string;
  title: string;
  caption: string;
  objectPositionClass?: string;
}

export interface ProjectSummary {
  id: Exclude<ViewId, 'home'>;
  title: string;
  period: string;
  description: string;
  rolesLine: string;
  thumbnail: string;
  thumbnailAlt: string;
  objectPositionClass?: string;
}

export interface KpiMetric {
  value: string;
  label: string;
}

export interface NumberedInsight {
  index: string;
  title: string;
  description: string;
}

export interface TextApproachBlock {
  heading: string;
  paragraphs: string[];
}

export interface ProjectDetail {
  id: Exclude<ViewId, 'home'>;
  title: string;
  subtitle: string;
  subCaption: string;
  periodAndTeam: string;
  githubUrl?: string;
  githubLabel?: string;
  roles: string[];
  overview: string;
  slides: GallerySlide[];
  demoVideoUrl?: string;
  demoVideoLabel?: string;
  problemHeading: string;
  problemBody: string;
  approachVariant: 'brand-beacon' | 'mallang';
  // Brand Beacon approach specifics
  leadApproachHeading?: string;
  leadApproachBody?: string;
  diagramImage?: string;
  diagramAlt?: string;
  kpis?: KpiMetric[];
  middleApproachHeading?: string;
  middleApproachBody?: string;
  closingApproachHeading?: string;
  closingApproachBody?: string;
  numberedInsights?: NumberedInsight[];
  // Mallang approach specifics
  approachBlocks?: TextApproachBlock[];
  resultHeading: string;
  resultBody: string;
  prevProject?: { id: Exclude<ViewId, 'home'>; label: string };
  nextProject?: { id: Exclude<ViewId, 'home'>; label: string };
}

export const PORTFOLIO_EMAIL = 'kimyeong.kr@gmail.com';

export const PROJECT_SUMMARIES: ProjectSummary[] = [
  {
    id: 'brand-beacon',
    title: 'Brand Beacon',
    period: '2026.05–06',
    description:
      '브랜드 간 시각적 차이를 비교하고, 데이터 기반으로 브랜드 방향을 탐색하도록 돕는 서비스',
    rolesLine: '서비스 기획 · 데이터 분석 · AI 기능 개발',
    thumbnail: '/images/brand-beacon-01-intro.png',
    thumbnailAlt: 'Brand Beacon 프로젝트 대표 화면',
    objectPositionClass: 'object-top',
  },
  {
    id: 'mallang',
    title: '말랑말랑',
    period: '2026.03–04',
    description:
      '상대와 상황에 맞게 메시지의 어조를 조정해, 업무 소통을 돕는 AI 채팅 서비스',
    rolesLine: '서비스 기획 · 백엔드 개발',
    thumbnail: '/images/mallang-thumb.png',
    thumbnailAlt: '말랑말랑 썸네일',
    objectPositionClass: 'object-center',
  },
];

export const ABOUT_COLUMNS = [
  {
    heading: 'EXPERIENCE',
    items: [
      { title: '인컴즈', detail: '네이버 쇼핑 서비스 운영 지원' },
      { title: '와사비아', detail: '전시·행사 디자인 및 홍보물 제작' },
    ],
  },
  {
    heading: 'EDUCATION & TRAINING',
    items: [
      { title: '계원예술대학교', detail: '감성경험제품디자인' },
      { title: '스마트인재개발원', detail: '언어지능 기반 분석서비스 개발자 과정' },
    ],
  },
  {
    heading: 'CERTIFICATIONS',
    items: [
      { title: 'ADsP', detail: '데이터분석 준전문가' },
      { title: 'SQLD', detail: 'SQL 개발자' },
    ],
  },
];

export const PROJECT_DETAILS: Record<Exclude<ViewId, 'home'>, ProjectDetail> = {
  'brand-beacon': {
    id: 'brand-beacon',
    title: 'Brand Beacon',
    subtitle:
      '브랜드 간 시각적 차이를 비교하고, 데이터 기반으로 브랜드 방향을 탐색하도록 돕는 서비스',
    subCaption: 'CLIP 기반 스포츠웨어 브랜드의 시각적 포지셔닝 탐색 서비스',
    periodAndTeam: '2026.05–06 · 4인 팀 · KDT 팀 프로젝트 최우수상',
    githubUrl: 'https://github.com/2026-SMHRD-KDT-LangIntelligence-8/BrandBeacon',
    githubLabel: '팀 GitHub',
    roles: [
      '팀장',
      '서비스 및 비즈니스 모델 기획',
      '사용자 흐름 및 로직 설계',
      '브랜드 데이터 분석 · AI 기능 개발',
    ],
    overview:
      '실제 브랜드 이미지를 분석해 브랜드 간 시각적 특징을 비교하고, 기획자가 자신의 브랜드 방향을 구체화하도록 돕는 웹서비스입니다. 방향 입력부터 레퍼런스 선택, 무드보드 구성, 포지셔닝 맵과 AI 방향 제안까지 하나의 흐름으로 연결했습니다.',
    demoVideoUrl: 'https://youtu.be/RXcMnM7DNp8',
    demoVideoLabel: '시연 영상 보기',
    slides: [
      {
        src: '/images/brand-beacon-01-intro.png',
        title: '서비스 소개',
        caption: 'Brand Beacon 서비스 전반 및 핵심 기능 미리보기',
        objectPositionClass: 'object-top',
      },
      {
        src: '/images/brand-beacon-02-direction.png',
        title: '방향 입력',
        caption: '원하는 브랜드의 설명과 무드·스타일 입력',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/brand-beacon-03-reference.png',
        title: '레퍼런스',
        caption: '입력한 방향과 관련된 이미지 중 원하는 레퍼런스 선택',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/brand-beacon-04-moodboard.png',
        title: '무드보드',
        caption: '8개 카테고리별 이미지 조합 및 전체적인 시각적 방향 탐색',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/brand-beacon-05-dashboard.png',
        title: '대시보드',
        caption: '일관성 점수, 포지셔닝 맵, 유사 브랜드 및 AI 방향 제안 확인',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/brand-beacon-06-myproject.png',
        title: '마이 프로젝트',
        caption: '보관된 브랜드 기획 프로젝트 목록 및 탐색 히스토리 관리',
        objectPositionClass: 'object-center',
      },
    ],
    problemHeading: '모호한 기획 의도를 어떻게 구체적인 시각적 방향으로 연결할 수 있을까?',
    problemBody:
      '디자인 실무에서 기획 의도가 명확하게 전달되지 않아 방향을 여러 번 해석하고 수정해야 했던 경험이 있습니다. 이 과정에서 브랜드 방향을 판단하고 공유할 구체적인 근거의 필요성을 느꼈습니다. 실제 브랜드 이미지의 특징과 차이를 데이터로 비교한다면, 브랜드의 방향과 차별화 가능성을 더 구체적으로 탐색할 수 있지 않을까 하는 생각에서 출발했습니다.',
    approachVariant: 'brand-beacon',
    leadApproachHeading: '실제 브랜드 이미지로 비교 기준 구축',
    leadApproachBody:
      '레퍼런스를 수집·정리하거나 이미지를 생성하는 데서 나아가, 실제 브랜드들 사이의 시각적 유사성과 차이를 보여주는 것에 집중했습니다. 29개 스포츠웨어 브랜드의 이미지 약 2,700장을 구축하고, 프로젝트에 주어진 CLIP 기술로 이미지·텍스트 특징을 분석했습니다.',
    diagramImage: '/images/brand-beacon-clip-diagram-v2.png',
    diagramAlt: '이미지와 텍스트의 CLIP 벡터 비교',
    kpis: [
      { value: '29', label: '스포츠웨어 브랜드' },
      { value: '약 2,700', label: '실제 브랜드 이미지' },
      { value: 'CLIP', label: '이미지·텍스트 분석' },
      { value: '2D MDS', label: '포지셔닝 맵' },
    ],
    middleApproachHeading: 'AI 추천과 사용자 판단을 결합한 입력·선택 과정',
    middleApproachBody:
      '브랜드 방향 입력 단계에서 상반된 속성을 동시에 선택하지 못하도록 제한해 입력의 일관성을 유지했습니다. 또한 AI가 사용자의 기획 의도를 완전히 파악하기 어렵다는 점을 고려해 추천된 이미지를 그대로 사용하는 대신 기획자가 레퍼런스를 직접 선택하도록 설계했습니다.',
    closingApproachHeading: '분석 결과를 브랜드 방향 판단과 제안으로 연결',
    closingApproachBody:
      '실제 브랜드들과의 시각적 유사성과 상대적 위치를 포지셔닝 맵으로 보여주고 분석 결과를 AI 방향 제안에 연결했습니다. 또한 무드보드에서 사용자가 선택한 레퍼런스와 입력한 브랜드 방향의 적합도를 확인할 수 있도록 구성했습니다.',
    numberedInsights: [
      {
        index: '01',
        title: '일관된 비교를 위한 포지셔닝 좌표 고정',
        description:
          '새 브랜드를 추가할 때 기존 브랜드의 위치까지 변하면 비교 기준이 달라집니다. 이를 방지하기 위해 MDS 좌표를 고정하고 OOS 투영으로 사용자 브랜드의 위치만 계산했습니다.',
      },
      {
        index: '02',
        title: '분석 근거를 활용하는 AI 방향 제안',
        description:
          '구현한 브랜드 분석 로직을 LLM이 충분히 활용하지 않아 일반적인 마케팅 조언이 생성됐습니다. 분석 데이터의 활용 기준과 서비스 범위를 프롬프트에 명시해 제안의 관련성을 개선했습니다.',
      },
    ],
    resultHeading: '사용자 판단과 데이터 분석을 연결한 브랜드 기획 흐름 구현',
    resultBody:
      '방향 입력부터 레퍼런스 선택, 무드보드, 2D 포지셔닝 맵과 AI 방향 제안까지 하나의 흐름으로 연결된 웹서비스 MVP를 완성했습니다. 이를 통해 사용자가 모호한 브랜드 기획 방향을 시각 데이터 기반으로 구체화하고, 기존 브랜드들과의 상대적 위치를 객관적으로 확인하며 탐색할 수 있도록 했습니다.',
    nextProject: { id: 'mallang', label: '말랑말랑' },
  },
  mallang: {
    id: 'mallang',
    title: '말랑말랑',
    subtitle: '상대와 상황에 맞게 메시지의 어조를 조정해, 업무 소통을 돕는 AI 채팅 서비스',
    subCaption: '상황과 관계를 반영하는 AI 비즈니스 채팅 어조 보정 서비스',
    periodAndTeam: '2026.03–04 · 5인 팀 · KDT 팀 프로젝트 최우수상',
    roles: [
      '팀원',
      '시장·유사 서비스 조사',
      '서비스 및 핵심 기능 기획',
      '백엔드 개발 참여',
    ],
    overview:
      '업무 채팅에서 상대와 상황에 맞게 메시지의 어조를 조정하고, 자신의 의도를 적절하게 전달하도록 돕는 AI 어조 보정 서비스입니다. 메시지 작성부터 AI 보정, 결과 확인과 전송까지의 사용자 흐름을 채팅형 MVP로 구현했습니다.',
    slides: [
      {
        src: '/images/mallang-01-intro.png',
        title: '서비스 소개',
        caption: '말랑말랑 서비스 소개 및 시작 화면',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/mallang-02-settings.png',
        title: '말랑이 설정',
        caption: '역할·상황·관계·분위기 조합 및 프리셋 저장',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/mallang-03-tone.png',
        title: 'AI 어조 보정',
        caption: '메시지 입력 후 AI 어조 보정 제안 확인 및 전송',
        objectPositionClass: 'object-center',
      },
      {
        src: '/images/mallang-04-wordlock.png',
        title: '단어 잠금',
        caption: '변경되면 안 되는 핵심 단어 고정 기능 (#단어잠금)',
        objectPositionClass: 'object-center',
      },
    ],
    problemHeading:
      '상대와 상황에 따라 달라지는 업무 메시지, 어떻게 적절한 어조로 전달할 수 있을까?',
    problemBody:
      '업무 채팅에서는 상사·동료·거래처 등 상대와 관계에 따라 적절한 표현이 달라집니다. 텍스트만으로 의도를 전달하는 과정에서 말투가 오해를 만들 수 있고, 상황에 맞는 표현을 매번 고민하는 일도 부담이 될 수 있습니다. 메시지의 본래 의미는 유지하면서 상대와 상황에 맞게 어조를 조정해, 보다 원활한 소통을 돕고자 했습니다.',
    approachVariant: 'mallang',
    approachBlocks: [
      {
        heading: '채팅 흐름 안에서 바로 활용하는 어조 보정',
        paragraphs: [
          '문장 교정이나 일반적인 AI 문장 생성과 달리, 별도의 도구를 오가며 맥락을 입력하고 결과를 옮기는 과정을 줄이는 데 집중했습니다. 어조 보정을 채팅 기능과 통합해 메시지 작성 흐름이 끊기지 않도록 구성했습니다.',
        ],
      },
      {
        heading: '자유 입력에서 선택형 맥락 설정으로 전환',
        paragraphs: [
          "초기에는 사용자가 원하는 말투와 상황을 자유롭게 입력하도록 구상했지만, 모호한 표현으로 인해 보정 조건이 불분명해지고 AI 결과의 일관성에도 문제가 나타났습니다. 이를 개선하기 위해 역할·상황·관계·분위기를 선택하는 구조로 변경했습니다. 자주 사용하는 조건 조합은 '말랑이'로 저장해 다시 활용할 수 있도록 했습니다.",
        ],
      },
      {
        heading: 'AI 제안 이후의 최종 판단은 사용자에게',
        paragraphs: [
          "AI가 보정한 문장이 사용자의 의도와 다를 수 있다는 점을 고려해, 변경 이유를 확인하고 재생성·취소하거나 직접 전송하도록 구성했습니다. 또한 AI가 임의로 바꾸면 안 되는 단어나 표현은 '#'으로 지정해 유지할 수 있도록 했습니다.",
        ],
      },
    ],
    resultHeading: '상황에 맞는 의사 전달을 돕는 AI 채팅 서비스 구현',
    resultBody:
      '상황별 어조 설정과 AI 보정 기능을 채팅 서비스에 통합한 웹서비스 MVP를 완성했습니다. 사용자가 전달하려는 메시지의 의미를 고려하면서 상대에게 적절한 표현으로 조정하고, 최종 전송 여부를 직접 결정할 수 있도록 했습니다.',
    prevProject: { id: 'brand-beacon', label: 'Brand Beacon' },
  },
};
