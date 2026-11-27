export type Language = 'ko' | 'zh' | 'en';
export type UnitSystem = 'both' | 'imperial' | 'metric';

export interface ChapterTranslation {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  summary: string;
}

export interface KpiTranslation {
  id: string;
  label: string;
  subLabel: string;
  imperial: string;
  metric: string;
  note: string;
}

export interface UiTranslation {
  metaTitle: string;
  brandName: string;
  headerCta: string;
  navAriaLabel: string;
  langSelector: {
    heading: string;
    helper: string;
    tabs: {
      id: Language;
      label: string;
      nativeCode: string;
      desc: string;
    }[];
  };
  hero: {
    kicker: string[];
    title: string;
    description: string;
    primaryBtn: string;
    secondaryBtn: string;
    figCaption: string;
    tailNumber: string;
  };
  toc: {
    heading: string;
    subheading: string;
    jumpHint: string;
    unitAriaLabel: string;
    unitOptions: {
      id: UnitSystem;
      label: string;
    }[];
  };
  chapters: ChapterTranslation[];
  metrics: KpiTranslation[];
  overview: {
    kicker: string;
    title: string;
    subtitle: string;
    para1: string;
    para2Prefix: string;
    para2Bold: string;
    para2Suffix: string;
    boxTitle: string;
    boxParaPrefix: string;
    boxParaBold: string;
    boxParaSuffix: string;
    cabinFigTitle: string;
    cabinFigDesc: string;
    cabinFallback: string;
    highlightsTitle: string;
    highlights: string[];
  };
  schematic: {
    title: string;
    subtitle: string;
    topView: string;
    sideView: string;
    wingspanPrefix: string;
    lengthPrefix: string;
    heightPrefix: string;
    cwLabel: string;
    ccwLabel: string;
    fuelTankLabel: string;
    tTailLabel: string;
    cards: {
      title: string;
      desc: string;
    }[];
    dimSummaryLabel: string;
  };
  specs: {
    kicker: string;
    title: string;
    subtitle: string;
    headers: {
      category: string;
      item: string;
      value: string;
      note: string;
    };
  };
  calculator: {
    title: string;
    subtitle: string;
    resetBtn: string;
    frontCrewLabel: string;
    rearPaxLabel: string;
    baggageLabel: string;
    fuelLabel: string;
    fuelMin: string;
    fuelTab: string;
    fuelFull: string;
    statusLabel: string;
    statusOverweight: string;
    statusNormal: string;
    loadProgressLabel: string;
    emptyWeight: string;
    payloadSum: string;
    fuelWeight: string;
    estTakeoff: string;
    margin: string;
    estRangeLabel: string;
    hrUnit: string;
    approxPrefix: string;
  };
  avionics: {
    kicker: string;
    title: string;
    subtitle: string;
    explorer: {
      selectLabel: string;
      figCaption: string;
      clickHint: string;
      fallbackTitle: string;
      fallbackDesc: string;
      itemPrefix: string;
      sourceCaption: string;
      nextBtn: string;
    };
    cards: {
      title: string;
      desc: string;
    }[];
  };
  equipment: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAriaLabel: string;
    tabs: {
      all: string;
      standard: string;
      avionics: string;
      additional: string;
    };
    searchPlaceholder: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilterBtn: string;
    groupLabels: {
      standard: string;
      avionics: string;
      additional: string;
    };
    footnote: string;
  };
  operations: {
    kicker: string;
    title: string;
    subtitle: string;
    headers: {
      code: string;
      name: string;
      speed: string;
      source: string;
      meaning: string;
    };
    sources: {
      cockpit: string;
      poh: string;
    };
    cards: {
      kicker: string;
      title: string;
      desc: string;
    }[];
  };
  archive: {
    kicker: string;
    title: string;
    desc: string;
    previewBtn: string;
    downloadBtn: string;
  };
  footer: {
    title: string;
    disclaimer: string;
    backToToc: string;
    backToTop: string;
  };
  returnDock: {
    backToToc: string;
    backToTop: string;
    nextPrefix: string;
    prevSpot: string;
    prevSpotTitle: string;
    tocBtn: string;
    indexBtn: string;
    topBtn: string;
    topBtnTitle: string;
    drawerTitle: string;
    closeDrawer: string;
    shortcutHint: string;
    langSwitchLabel: string;
  };
  modal: {
    title: string;
    saveBtn: string;
    openNewTabBtn: string;
    closeLabel: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UiTranslation> = {
  ko: {
    metaTitle: 'Piper PA-44 Seminole — 제원·비행계기·운항 참고 아카이브',
    brandName: 'Piper PA-44 Seminole',
    headerCta: '원본 브로셔',
    navAriaLabel: '주요 섹션 이동',
    langSelector: {
      heading: '언어 선택 · Language · 语言选择',
      helper: '원하시는 언어를 선택하면 본문 전체와 제원·옵션·계산기가 즉시 번역됩니다.',
      tabs: [
        {id: 'ko', label: '한국어', nativeCode: 'KO', desc: 'Korean Edition'},
        {id: 'zh', label: '中文 (简体)', nativeCode: 'ZH', desc: '简体中文版'},
        {id: 'en', label: 'English', nativeCode: 'EN', desc: 'Original & Technical'},
      ],
    },
    hero: {
      kicker: ['항공기 브로셔 아카이브', 'Piper Aircraft PA-44-180', 'Garmin G1000 NXi'],
      title: '신뢰성과 내구성, 그리고 교육 가치의 기준 — Piper PA-44 Seminole',
      description:
        '수 세대의 조종사들이 세미놀(Seminole)과 함께 다발 항공기 조종의 첫발을 내디뎠습니다. 검증된 기체 구조와 쌍발 파워플랜트, 예측 가능한 조종 특성, 그리고 최신 Garmin® G1000® NXi 통합 비행 계기판을 결합한 세미놀은 현대 다발 훈련기의 세대를 한 단계 앞당깁니다.',
      primaryBtn: '본문 목차 및 제원 보기',
      secondaryBtn: '첨부 PDF 원문 열기',
      figCaption: 'Fig. 1 — Garmin G1000 NXi Flight Deck',
      tailNumber: 'N8024Q',
    },
    toc: {
      heading: '아티클 목차 (Contents Index)',
      subheading:
        '원하는 항목을 클릭해 바로 이동하세요. 열람 중 언제든 하단 목차 · 이전 위치 · 맨 위로 리턴 키로 되돌아올 수 있습니다.',
      jumpHint: '바로 이동 →',
      unitAriaLabel: '단위 표기 선택',
      unitOptions: [
        {id: 'both', label: '영미·미터 병기'},
        {id: 'imperial', label: '항공 단위 (lb·nm)'},
        {id: 'metric', label: '미터법 (kg·km)'},
      ],
    },
    chapters: [
      {
        id: 'overview',
        num: '01',
        shortTitle: '기체 개요',
        title: '기체 개요 및 다발 훈련기 설계 철학',
        summary: 'T-Tail 구조, 역회전 프로펠러 및 교육용 다발기로서의 역사적·공학적 배경',
      },
      {
        id: 'specs',
        num: '02',
        shortTitle: '성능 제원',
        title: '상세 제원 및 탑재량 시뮬레이터',
        summary: '추진 계통, 치수, 중량 한계, 50ft 이착륙 거리 및 실시간 중량 밸런스 계산',
      },
      {
        id: 'avionics',
        num: '03',
        shortTitle: '비행 계기',
        title: 'Garmin G1000 NXi 통합 비행 계기판 분석',
        summary: '듀얼 10.4인치 GDU 1050, G5 예비 계기, 엔진 쿼드런트 인터랙티브 탐색',
      },
      {
        id: 'equipment',
        num: '04',
        shortTitle: '옵션 사양',
        title: '표준 장비 및 선택 사양(옵션) 전체 목록',
        summary: '브로셔 수록 32개 항목의 기능별 분류 및 항공 실무 해설',
      },
      {
        id: 'operations',
        num: '05',
        shortTitle: '운항 참고',
        title: '보완 운항 자료: V-Speeds 및 훈련 포인트',
        summary: '조종석 플래카드 기반 제한 속도, OEI 비행 특성 및 페더링 운용 원리',
      },
      {
        id: 'archive',
        num: '06',
        shortTitle: '원본 자료',
        title: '공식 브로셔 원문 및 참고 문헌',
        summary: '첨부 PDF 브로셔 다운로드 및 데이터 출처 구분 안내',
      },
    ],
    metrics: [
      {
        id: 'range',
        label: '최대 항속 거리',
        subLabel: 'Max Range',
        imperial: '940 nm',
        metric: '1,741 km',
        note: '사용 가능 연료 108 US gal 기준',
      },
      {
        id: 'cruise',
        label: '최대 순항 속도',
        subLabel: 'Max Cruise Speed',
        imperial: '162 ktas',
        metric: '300 km/hr',
        note: '고고도 최적 순항 출력 기준',
      },
      {
        id: 'takeoff',
        label: '이륙 거리 (50ft 장애물)',
        subLabel: "Takeoff (50' Obstacle)",
        imperial: '2,200 ft',
        metric: '671 m',
        note: '표준 대기 해면고도·최대이륙중량 기준',
      },
      {
        id: 'landing',
        label: '착륙 거리 (50ft 장애물)',
        subLabel: "Landing (50' Obstacle)",
        imperial: '1,650 ft',
        metric: '503 m',
        note: '50피트 장애물 통과 후 정지 거리',
      },
    ],
    overview: {
      kicker: '01 · AIRCRAFT OVERVIEW',
      title: '01. 기체 개요 및 다발 훈련기 설계 철학',
      subtitle: '브로셔 본문 내용에 PA-44 형식의 항공공학적 배경 및 교육상 강점을 보완한 해설입니다.',
      para1:
        'Piper PA-44 Seminole은 미국 플로리다주 베로 비치(Vero Beach)에 본사를 둔 Piper Aircraft가 개발한 4인승 쌍발 저익 훈련기입니다. 1976년 초도 비행과 1978년 FAA 형식증명을 거친 이래 전 세계 주요 비행학교, 대학 항공운항학과 및 항공사 위탁 교육 과정에서 다발 한정(AMEL)과 상업용 다발(CPL-ME) 교육의 표준 플랫폼으로 자리 잡았습니다.',
      para2Prefix:
        '기존 단발기 PA-28 Cherokee/Arrow의 검증된 알루미늄 모노코크 동체 및 날개 구조를 바탕으로 제작되어 정비성이 뛰어나며, 수평미익을 수직꼬리날개 상단에 올린 ',
      para2Bold: 'T-Tail',
      para2Suffix:
        ' 형상을 채택해 프로펠러 후류(Propwash) 변화에 따른 급격한 피치 모멘트 변동 없이 부드럽고 일관된 종안정성을 제공합니다.',
      boxTitle: '핵심 공학적 보완: 역회전 프로펠러와 ‘임계 엔진(Critical Engine)’ 배제',
      boxParaPrefix:
        '브로셔 제원에는 (2) Lycoming IO-360-B1G6으로 간략히 표기되어 있으나, PA-44의 결정적 특징은 좌측 엔진(조종석 기준 시계방향 회전)과 우측 엔진(반시계방향 역회전, LIO-360 계열)의 ',
      boxParaBold: '역회전(Counter-Rotating)',
      boxParaSuffix:
        ' 설계입니다. 두 프로펠러의 하강 블레이드(Descending Blade)가 모두 동체 중심선 안쪽을 지나므로, 어느 쪽 엔진이 정지하더라도 추력 중심선까지의 모멘트 암과 비대칭 요(Yaw) 특성이 동일합니다. 덕분에 단발 엔진 고장(OEI) 훈련 시 학생 조종사가 보다 안전하고 균형 잡힌 환경에서 Vmc 및 단발 회복 절차를 숙달할 수 있습니다.',
      cabinFigTitle: 'Fig. 3 — 4인승 훈련용 캐빈 레이아웃 (브로셔 원본 사진)',
      cabinFigDesc:
        '전방 교관·학생 좌석과 후방 참관자 좌석(Rear Seat PTT 옵션 지원), 측면 수납 파우치, 할로트론 소화기 및 오버헤드 공기 순환 송풍 팬 덕트가 확인됩니다.',
      cabinFallback: '4인승 가죽 객실 내부 도판',
      highlightsTitle: '교육 운용상 주요 특징 요약',
      highlights: [
        '완전 페더링(Full Feathering) 2엽 Hartzell Scimitar 정속 프로펠러',
        '최대 108 US gal(409 L) 날개 내장 연료로 장거리 항법(Cross-Country) 수행',
        '표준 유효 탑재량 1,462 lb(663 kg)로 교관·학생·참관자·연료 조합 유연성 확보',
      ],
    },
    schematic: {
      title: '기체 외형 치수 및 역회전 프로펠러 배치 도식',
      subtitle: '저익(Low-Wing) 쌍발 구조 · T-Tail 수평미익 · 좌/우 역회전 프로펠러(No Critical Engine)',
      topView: '평면도 (Top Planform)',
      sideView: '측면도 (Side Profile · T-Tail)',
      wingspanPrefix: '전폭',
      lengthPrefix: '전장',
      heightPrefix: '전고',
      cwLabel: '좌측 시계방향 (CW)',
      ccwLabel: '우측 반시계 (CCW)',
      fuelTankLabel: '연료 탱크',
      tTailLabel: 'T-Tail 수평미익 (후류 간섭 최소화)',
      cards: [
        {
          title: '임계 엔진(Critical Engine) 제거',
          desc: '좌우 역회전 프로펠러로 단발 고장 시 조종성 대칭 확보',
        },
        {
          title: 'T-Tail 공기역학',
          desc: '수평미익이 프로펠러 후류를 벗어나 트림 변화 최소화',
        },
      ],
      dimSummaryLabel: '전폭 · 전장 · 전고 (브로셔 기준)',
    },
    specs: {
      kicker: '02 · SPECIFICATIONS & PERFORMANCE',
      title: '02. 상세 제원 및 탑재량 시뮬레이터',
      subtitle:
        '공식 브로셔에 명시된 추진 계통, 치수, 연료, 중량 한계 전체 데이터를 단위별(영미/미터)로 정리했습니다.',
      headers: {
        category: '구분',
        item: '항목 (원문)',
        value: '브로셔 수치',
        note: '기술 해설 및 보완 참고',
      },
    },
    calculator: {
      title: '유효 탑재량 및 연료 배분 시뮬레이터 (Useful Load Planner)',
      subtitle:
        '브로셔 공허 중량(2,354 lb)과 최대 이륙 중량(3,800 lb)을 기준으로 탑승·연료 조합별 여유 중량을 확인하세요.',
      resetBtn: '기본값 복원',
      frontCrewLabel: '전방 좌석 (조종사 + 교관/부조종사)',
      rearPaxLabel: '후방 좌석 (승객 / 참관 학생)',
      baggageLabel: '수하물 및 훈련 장비 (노즈·후방)',
      fuelLabel: '탑재 사용가능 연료 (100LL Avgas · 6 lb/gal)',
      fuelMin: '20 gal (최소 훈련)',
      fuelTab: '72 gal (탭 연료 예시)',
      fuelFull: '108 gal (만충)',
      statusLabel: '이륙 중량 판정',
      statusOverweight: '최대 이륙 중량 초과',
      statusNormal: '운용 한계 내 정상',
      loadProgressLabel: '예상 이륙 중량 (활주 16 lb 차감)',
      emptyWeight: '표준 공허 중량',
      payloadSum: '승무원 · 수하물 합계',
      fuelWeight: '연료 중량 (100LL)',
      estTakeoff: '예상 이륙 중량 (MTOW 3,800 lb)',
      margin: '잔여 탑재 여유 (Margin)',
      estRangeLabel: '연료 비율 기준 추정 항속',
      hrUnit: '시간',
      approxPrefix: '약',
    },
    avionics: {
      kicker: '03 · GARMIN G1000 NXI FLIGHT DECK',
      title: '03. Garmin G1000 NXi 통합 비행 계기판 분석',
      subtitle:
        '브로셔에 수록된 실제 조종석 사진(N8024Q)의 번호를 클릭하면 각 항공전자 장비와 엔진 제어 장치의 역할을 확인할 수 있습니다.',
      explorer: {
        selectLabel: '계기판 구성 요소 선택',
        figCaption: 'Fig. 2 — Garmin G1000 NXi Flight Deck (N8024Q)',
        clickHint: '번호 클릭 시 세부 설명 표시',
        fallbackTitle: 'Garmin G1000 NXi 조종석 도판',
        fallbackDesc: '우측 패널 번호 탭에서 각 계기 설명을 확인하세요.',
        itemPrefix: '항목',
        sourceCaption: '계기판 사진 출처: 공식 브로셔 원본',
        nextBtn: '다음 계기 보기 →',
      },
      cards: [
        {
          title: 'G1000 NXi 세대 업그레이드',
          desc: '기존 G1000 대비 부팅 시간 단축, LED 백라이트 시인성 개선, 고속 지도 패닝 및 Flight Stream 510(옵션) 기반 무선 데이터베이스·항로 동기화를 지원합니다.',
        },
        {
          title: '독립형 G5 예비 계기 이중화',
          desc: '좌측 패널에 Garmin G5가 기본 장착되어, 주 디스플레이나 PFD AHRS 이상 상황에서도 별도 배터리를 통해 계기 자세·고도·속도 정보를 유지합니다.',
        },
        {
          title: 'ADS-B In/Out 기본 내장',
          desc: 'GTX 345R 트랜스폰더를 표준 탑재하여 추가 개조 없이 혼잡 공역 진입 요건(ADS-B Out)과 주변 항적·FIS-B 기상 수신(In)을 충족합니다.',
        },
      ],
    },
    equipment: {
      kicker: '04 · STANDARD & OPTIONAL EQUIPMENT',
      title: '04. 표준 장비 및 선택 사양(옵션) 전체 목록',
      subtitle:
        '브로셔에 수록된 표준 사양 14종, 항공전자 옵션 13종, 추가 옵션 5종 등 총 32개 항목을 검색·분류해 확인할 수 있습니다.',
      filterAriaLabel: '장비 카테고리 필터',
      tabs: {
        all: '전체',
        standard: '표준 장비',
        avionics: '항공전자 옵션',
        additional: '추가 옵션',
      },
      searchPlaceholder: '장비명 또는 키워드 검색...',
      emptyTitle: '검색 조건에 맞는 장비가 없습니다.',
      emptyDesc: '검색어를 지우거나 전체 보기로 전환하세요.',
      resetFilterBtn: '필터 초기화',
      groupLabels: {
        standard: '표준 사양',
        avionics: '항공전자 옵션',
        additional: '추가 옵션',
      },
      footnote:
        '* 브로셔 원문 주석: "Additional special options quoted upon request." (기타 특수 사양은 별도 견적 문의 가능)',
    },
    operations: {
      kicker: '05 · SUPPLEMENTAL OPERATIONS & V-SPEEDS',
      title: '05. 보완 운항 자료: 주요 제한 속도(V-Speeds) 및 훈련 포인트',
      subtitle:
        '브로셔 자체에는 상세 대기속도 제한치가 생략되어 있으므로, 브로셔 조종석 사진(N8024Q)의 실제 플래카드 수치와 표준 Piper PA-44-180 POH 기준 훈련 속도를 보완 정리했습니다. (실제 비행 시에는 반드시 해당 항공기 등록번호의 최신 POH/AFM을 우선 적용해야 합니다.)',
      headers: {
        code: '속도 기호',
        name: '명칭',
        speed: '기준 속도',
        source: '확인 출처',
        meaning: '운항 의미',
      },
      sources: {
        cockpit: '사진 플래카드 확인',
        poh: 'PA-44-180 POH 참고',
      },
      cards: [
        {
          kicker: '01 · FEATHERING MECHANISM',
          title: '완전 페더링(Full Feathering) 원리',
          desc: '엔진 오일 압력이 상실되거나 프로펠러 레버를 페더링 위치(Detent)로 당기면 허브 내 질소 압력과 원심 추(Counterweights)가 깃을 바람 방향과 평행하게 세워 단발 비행 시 유해 항력을 극적으로 줄여줍니다.',
        },
        {
          kicker: '02 · BLUE LINE DISCIPLINE',
          title: 'Vyse (88 KIAS) 및 실속·Vmc 마진',
          desc: '단발 고장 시 Vmc(56 KIAS) 이상 유지와 Vyse(88 KIAS) 추종이 최우선입니다. 세미놀은 양측 프로펠러 역회전으로 조종성이 대칭적이어서 훈련생이 방향타 제어와 뱅크각 유지(Zero Sideslip)를 정확히 익힐 수 있습니다.',
        },
        {
          kicker: '03 · AIRLINE TRANSITION',
          title: '항공사 운송용 조종사 연계성',
          desc: 'G1000 NXi와 GFC 700(옵션) 오토파일럿, 수납식 랜딩기어, 정속 프로펠러 조합은 단발 훈련기에서 제트 여객기(Airline Jet)의 자동화·절차 비행으로 넘어가기 전 가장 효과적인 가교 역할을 합니다.',
        },
      ],
    },
    archive: {
      kicker: '06 · SOURCE BROCHURE ARCHIVE',
      title: '06. 공식 브로셔 원문 PDF 및 자료 출처 안내',
      desc: '본 웹 게시물의 기본 제원, 성능 수치, 표준 및 선택 사양 목록, 조종석·객실 사진은 첨부된 Piper PA-44 Seminole 공식 브로셔(PA-44_Piper_Seminole__Brochure)에서 추출·검증되었습니다. 역회전 프로펠러 구조 해설, 탑재량 시뮬레이션 공식 및 POH 제한 속도(V-Speeds)는 독자의 이해를 돕기 위해 추가 보완된 참고 자료입니다.',
      previewBtn: '페이지 내 PDF 미리보기',
      downloadBtn: '원본 PDF 다운로드',
    },
    footer: {
      title: 'Piper PA-44 Seminole 기술 브리핑',
      disclaimer:
        '공식 브로셔 제원 기반 아카이브 · 실제 운항 및 중량평형 계산 시 기체별 최신 AFM/POH 참조 필수',
      backToToc: '본문 목차로 돌아가기',
      backToTop: '최상단으로 ↑',
    },
    returnDock: {
      backToToc: '목차로 돌아가기',
      backToTop: '최상단으로',
      nextPrefix: '다음:',
      prevSpot: '이전 위치',
      prevSpotTitle: '방금 보던 위치로 되돌아가기 (단축키 R)',
      tocBtn: '목차',
      indexBtn: '본문 색인',
      topBtn: '맨 위로',
      topBtnTitle: '페이지 최상단으로 돌아가기 (Home)',
      drawerTitle: '본문 섹션 빠른 이동',
      closeDrawer: '목차 닫기',
      shortcutHint: '단축키: R (되돌아가기) · Home (맨 위)',
      langSwitchLabel: '언어 전환',
    },
    modal: {
      title: 'Piper PA-44 Seminole 공식 브로셔 원본 PDF',
      saveBtn: 'PDF 저장',
      openNewTabBtn: '새 탭에서 열기',
      closeLabel: '브로셔 미리보기 닫기',
    },
  },

  zh: {
    metaTitle: 'Piper PA-44 Seminole — 性能参数·航电系统·飞行参考档案',
    brandName: 'Piper PA-44 Seminole',
    headerCta: '官方手册',
    navAriaLabel: '章节导航',
    langSelector: {
      heading: '언어 선택 · Language · 语言选择',
      helper: '选择语言即可将全文内容、技术规格、选装清单及载重计算器即时切换为对应版本。',
      tabs: [
        {id: 'ko', label: '한국어', nativeCode: 'KO', desc: '韩语版'},
        {id: 'zh', label: '中文 (简体)', nativeCode: 'ZH', desc: '简体中文版'},
        {id: 'en', label: 'English', nativeCode: 'EN', desc: '英文原版'},
      ],
    },
    hero: {
      kicker: ['机型官方手册档案', 'Piper Aircraft PA-44-180', 'Garmin G1000 NXi'],
      title: '可靠性、耐用性与教学价值的标杆 — Piper PA-44 Seminole',
      description:
        '数代飞行员在 Seminole（塞米诺尔）上开启了多发飞行训练的第一步。这款机型将久经验证的机身结构、双发动力系统、稳健可控的操纵品质与最新的 Garmin® G1000® NXi 综合航电驾驶舱融为一体，引领新一代多发教练机标准。',
      primaryBtn: '浏览目录与技术规格',
      secondaryBtn: '查看原始 PDF 手册',
      figCaption: '图 1 — Garmin G1000 NXi 综合驾驶舱',
      tailNumber: 'N8024Q',
    },
    toc: {
      heading: '文章目录 (Contents Index)',
      subheading:
        '点击任意章节即可快速跳转。阅读过程中可随时通过底部「目录 · 返回原位 · 回到顶部」返回键一键返回。',
      jumpHint: '立即跳转 →',
      unitAriaLabel: '计量单位选择',
      unitOptions: [
        {id: 'both', label: '英制与公制并列'},
        {id: 'imperial', label: '航空英制 (lb·nm)'},
        {id: 'metric', label: '公制单位 (kg·km)'},
      ],
    },
    chapters: [
      {
        id: 'overview',
        num: '01',
        shortTitle: '机型概况',
        title: '机型概况与多发教练机设计理念',
        summary: 'T型尾翼气动布局、逆向旋转螺旋桨原理及全球航校训练应用背景',
      },
      {
        id: 'specs',
        num: '02',
        shortTitle: '性能参数',
        title: '详细技术规格与载重分配模拟器',
        summary: '动力装置、外形尺寸、重量限制、50英尺越障起降距离及实时载重计算',
      },
      {
        id: 'avionics',
        num: '03',
        shortTitle: '航电座舱',
        title: 'Garmin G1000 NXi 综合驾驶舱深度解析',
        summary: '双10.4英寸 GDU 1050 显示屏、G5 备用仪表与油门台交互式点选讲解',
      },
      {
        id: 'equipment',
        num: '04',
        shortTitle: '配置选装',
        title: '标准配置与选装设备完整目录',
        summary: '手册收录全部32项配置的分类检索与航空工程实务说明',
      },
      {
        id: 'operations',
        num: '05',
        shortTitle: '飞行参考',
        title: '补充飞行资料：关键限制速度 (V-Speeds) 与训练要点',
        summary: '基于座舱标牌的限制速度、单发失效 (OEI) 特性与顺桨工作原理',
      },
      {
        id: 'archive',
        num: '06',
        shortTitle: '原始档案',
        title: '官方手册 PDF 原件与数据来源说明',
        summary: '附件原始宣传册预览下载及官方数据与补充参考界定',
      },
    ],
    metrics: [
      {
        id: 'range',
        label: '最大航程',
        subLabel: 'Max Range',
        imperial: '940 nm',
        metric: '1,741 km',
        note: '基于 108 美加仑可用燃油',
      },
      {
        id: 'cruise',
        label: '最大巡航速度',
        subLabel: 'Max Cruise Speed',
        imperial: '162 ktas',
        metric: '300 km/hr',
        note: '高空最佳巡航功率基准',
      },
      {
        id: 'takeoff',
        label: '起飞距离 (越50英尺障碍)',
        subLabel: "Takeoff (50' Obstacle)",
        imperial: '2,200 ft',
        metric: '671 m',
        note: '海平面标准大气·最大起飞重量',
      },
      {
        id: 'landing',
        label: '着陆距离 (越50英尺障碍)',
        subLabel: "Landing (50' Obstacle)",
        imperial: '1,650 ft',
        metric: '503 m',
        note: '越过50英尺障碍物至完全停稳',
      },
    ],
    overview: {
      kicker: '01 · AIRCRAFT OVERVIEW',
      title: '01. 机型概况与多发教练机设计理念',
      subtitle: '在官方宣传册基础上，补充 PA-44 机型的气动工程背景与多发飞行教学优势说明。',
      para1:
        'Piper PA-44 Seminole 是美国派珀飞机公司（Piper Aircraft，总部位于佛罗里达州维罗比奇）研制的四座下单翼双发活塞教练机。自 1976 年首飞并于 1978 年取得 FAA 型号合格证以来，Seminole 凭借卓越的出勤率与宽容的操纵特性，成为全球航校、航空大学及航司委培项目进行多发等级（AMEL）和商用多发（CPL-ME）训练的主力机型。',
      para2Prefix:
        '该机沿用了经典的 PA-28 Cherokee/Arrow 铝合金半硬壳式机身与机翼结构，维护便利性极高；同时在尾翼设计上采用高置 ',
      para2Bold: 'T-Tail（T型水平尾翼）',
      para2Suffix:
        '，使平尾远离螺旋桨滑流与机翼下洗气流干扰，从而在功率变化或起落架/襟翼收放时保持平顺一致的纵向配平稳定性。',
      boxTitle: '核心工程亮点：对转螺旋桨与“消除临界发动机 (No Critical Engine)”',
      boxParaPrefix:
        '尽管手册简表标注为 (2) Lycoming IO-360-B1G6，PA-44 最具教学价值的设计在于左发（驾驶舱视角顺时针旋转）与右发（逆时针旋转，LIO-360 系列）采用 ',
      boxParaBold: '逆向对转（Counter-Rotating）',
      boxParaSuffix:
        ' 布局。两侧螺旋桨的下行桨叶均位于靠近机身中心线的一侧，无论哪一侧发动机失效，剩余发动机产生的偏航力臂与 P 因子完全对称。这一设计消除了传统双发机的“临界发动机”效应，让学员在单发失效（OEI）及 Vmc 改出训练中拥有更高的安全裕度与可控性。',
      cabinFigTitle: '图 3 — 四座训练客舱布局（官方手册实拍原图）',
      cabinFigDesc:
        '可清晰观察到前排教员/学员座椅、后排观摩座椅（支持选装后座 PTT 通话开关）、侧壁储物袋、Halotron 洁净气体灭火器及顶部空气循环鼓风风道。',
      cabinFallback: '四座真皮客舱实景图',
      highlightsTitle: '飞行训练运营核心优势',
      highlights: [
        '配备具备完全顺桨（Full Feathering）功能的双叶 Hartzell Scimitar 恒速螺旋桨',
        '机翼内藏 108 US gal（409 L）可用燃油，满足长航时转场（Cross-Country）教学需求',
        '1,462 lb（663 kg）标准有效载荷，兼顾双人机组、后座观察员与满油任务配载',
      ],
    },
    schematic: {
      title: '机身外形尺寸与对转螺旋桨布局示意图',
      subtitle: '下单翼双发构型 · T-Tail 高平尾 · 左右对转螺旋桨（无临界发动机）',
      topView: '俯视平面图 (Top Planform)',
      sideView: '侧视图 (Side Profile · T-Tail)',
      wingspanPrefix: '翼展',
      lengthPrefix: '机长',
      heightPrefix: '机高',
      cwLabel: '左发顺时针 (CW)',
      ccwLabel: '右发逆时针 (CCW)',
      fuelTankLabel: '翼内油箱',
      tTailLabel: 'T-Tail 平尾（避开螺旋桨滑流）',
      cards: [
        {
          title: '消除临界发动机 (No Critical Engine)',
          desc: '左右螺旋桨对向旋转，单发失效时左右操纵响应对称',
        },
        {
          title: 'T-Tail 气动安定性',
          desc: '平尾置于滑流区上方，加减油门时俯仰配平变化极小',
        },
      ],
      dimSummaryLabel: '翼展 · 机长 · 机高（官方手册）',
    },
    specs: {
      kicker: '02 · SPECIFICATIONS & PERFORMANCE',
      title: '02. 详细技术规格与载重分配模拟器',
      subtitle: '完整呈现官方手册中的动力、尺寸、燃油与重量限制参数，支持英制与公制即时切换。',
      headers: {
        category: '分类',
        item: '项目名称（英文原项）',
        value: '手册官方数值',
        note: '工程解析与补充说明',
      },
    },
    calculator: {
      title: '有效载荷与燃油分配模拟器 (Useful Load Planner)',
      subtitle:
        '依据官方标准空重（2,354 lb）与最大起飞重量（3,800 lb），动态测算不同乘员、行李与油量组合的重量裕度。',
      resetBtn: '恢复默认值',
      frontCrewLabel: '前排机组（飞行员 + 教员/副驾驶）',
      rearPaxLabel: '后排座椅（乘客 / 观摩学员）',
      baggageLabel: '行李及随行训练器材',
      fuelLabel: '可用燃油加注量 (100LL Avgas · 6 lb/gal)',
      fuelMin: '20 gal (最低训练油量)',
      fuelTab: '72 gal (半箱/Tab 示例)',
      fuelFull: '108 gal (满油)',
      statusLabel: '起飞重量评估',
      statusOverweight: '超出最大起飞重量限制',
      statusNormal: '处于允许包线内',
      loadProgressLabel: '预计起飞重量（扣除滑行耗油 16 lb）',
      emptyWeight: '标准空重',
      payloadSum: '乘员与行李总重',
      fuelWeight: '燃油重量 (100LL)',
      estTakeoff: '预计起飞重量 (限 3,800 lb)',
      margin: '剩余可用载重裕度 (Margin)',
      estRangeLabel: '按油量比例估算航程',
      hrUnit: '小时',
      approxPrefix: '约',
    },
    avionics: {
      kicker: '03 · GARMIN G1000 NXI FLIGHT DECK',
      title: '03. Garmin G1000 NXi 综合驾驶舱深度解析',
      subtitle:
        '点击官方实拍驾驶舱照片（注册号 N8024Q）上的编号圆点，即可查看各项航电仪表与操纵组件的功能说明。',
      explorer: {
        selectLabel: '选择驾驶舱组件',
        figCaption: '图 2 — Garmin G1000 NXi 驾驶舱实景 (N8024Q)',
        clickHint: '点击编号查看详细讲解',
        fallbackTitle: 'Garmin G1000 NXi 驾驶舱图版',
        fallbackDesc: '请通过右侧编号按钮选择并查看各仪表说明。',
        itemPrefix: '组件',
        sourceCaption: '图片源自官方宣传册原件',
        nextBtn: '查看下一项仪表 →',
      },
      cards: [
        {
          title: 'G1000 NXi 新一代性能提升',
          desc: '相比早期 G1000，开机速度大幅加快、LED 背光亮度更高、地图缩放更流畅，并支持选装 Flight Stream 510 实现无线航路同步。',
        },
        {
          title: '独立 Garmin G5 电子备用仪表',
          desc: '面板左侧标配独立供电与传感器的 Garmin G5，可在主显示屏或主 AHRS 故障时持续提供姿态、空速与高度备份。',
        },
        {
          title: '标配 ADS-B In/Out 监视能力',
          desc: '出厂标配 GTX 345R 应答机，无需额外改装即可满足管制空域 ADS-B Out 要求并接收周边交通与气象广播。',
        },
      ],
    },
    equipment: {
      kicker: '04 · STANDARD & OPTIONAL EQUIPMENT',
      title: '04. 标准配置与选装设备完整目录',
      subtitle:
        '完整收录手册中的 14 项标准配置、13 项航电选装件及 5 项附加选装件（共 32 项），支持分类筛选与关键词检索。',
      filterAriaLabel: '设备分类筛选',
      tabs: {
        all: '全部',
        standard: '标准配置',
        avionics: '航电选装',
        additional: '附加选装',
      },
      searchPlaceholder: '搜索设备名称或关键词...',
      emptyTitle: '未找到匹配的设备条目。',
      emptyDesc: '请清除搜索词或切换回全部分类查看。',
      resetFilterBtn: '重置筛选条件',
      groupLabels: {
        standard: '标准配置',
        avionics: '航电选装',
        additional: '附加选装',
      },
      footnote:
        '* 官方手册附注：“Additional special options quoted upon request.”（其他特殊定制配置可另行报价）',
    },
    operations: {
      kicker: '05 · SUPPLEMENTAL OPERATIONS & V-SPEEDS',
      title: '05. 补充飞行资料：关键限制速度 (V-Speeds) 与训练要点',
      subtitle:
        '官方宣传册未列出细化的飞行速度限制表，因此我们结合驾驶舱照片 (N8024Q) 实拍标牌数值与标准 PA-44-180 POH 训练参考值进行补充。（实际飞行务必以该架飞机随机携带的最新 AFM/POH 为准。）',
      headers: {
        code: '速度代号',
        name: '名称',
        speed: '参考数值',
        source: '核验来源',
        meaning: '飞行与训练意义',
      },
      sources: {
        cockpit: '座舱实拍标牌核验',
        poh: 'PA-44-180 POH 参考',
      },
      cards: [
        {
          kicker: '01 · FEATHERING MECHANISM',
          title: '完全顺桨 (Full Feathering) 工作原理',
          desc: '当发动机失压或飞行员将变距杆拉入顺桨卡位时，桨毂内部高压氮气与离心配重块将桨叶转至顺气流位置，大幅降低单发飞行时的风车阻力。',
        },
        {
          kicker: '02 · BLUE LINE DISCIPLINE',
          title: 'Vyse (88 KIAS) 蓝线速度与 Vmc 裕度',
          desc: '单发故障处置的核心是保持空速高于 Vmc（56 KIAS）并精准飞出 Vyse（88 KIAS 蓝线速度）。得益于对转螺旋桨带来的对称操纵性，学员能更清晰地掌握零侧滑（Zero Sideslip）爬升技巧。',
        },
        {
          kicker: '03 · AIRLINE TRANSITION',
          title: '向航线运输机衔接的桥梁',
          desc: 'G1000 NXi 玻璃座舱配合选装的 GFC 700 数字自动驾驶仪、可收放起落架与恒速螺旋桨，使 Seminole 成为从单发训练过渡到大型喷气客机程序化飞行的理想平台。',
        },
      ],
    },
    archive: {
      kicker: '06 · SOURCE BROCHURE ARCHIVE',
      title: '06. 官方手册 PDF 原件与数据来源说明',
      desc: '本页面展示的基础性能、技术规格、32项标准与选装配置及座舱/客舱实拍照片均提取并核对于随附的 Piper PA-44 Seminole 官方手册（PA-44_Piper_Seminole__Brochure）。逆向螺旋桨原理、载重测算工具及 POH 限制速度为便于深入阅读而补充的工程参考内容。',
      previewBtn: '页内预览原始 PDF',
      downloadBtn: '下载官方 PDF 手册',
    },
    footer: {
      title: 'Piper PA-44 Seminole 技术档案简报',
      disclaimer: '基于官方手册编制 · 实际运行与配载平衡请以对应注册号飞机最新 AFM/POH 为准',
      backToToc: '返回文章目录',
      backToTop: '回到顶部 ↑',
    },
    returnDock: {
      backToToc: '返回目录',
      backToTop: '回到顶部',
      nextPrefix: '下一节:',
      prevSpot: '返回原位',
      prevSpotTitle: '返回刚才阅读的位置 (快捷键 R)',
      tocBtn: '目录',
      indexBtn: '正文索引',
      topBtn: '顶部',
      topBtnTitle: '回到页面最顶部 (Home 键)',
      drawerTitle: '章节快速跳转',
      closeDrawer: '关闭目录',
      shortcutHint: '快捷键: R (返回原位) · Home (回顶部)',
      langSwitchLabel: '切换语言',
    },
    modal: {
      title: 'Piper PA-44 Seminole 官方宣传册原始 PDF',
      saveBtn: '保存 PDF',
      openNewTabBtn: '新标签页打开',
      closeLabel: '关闭 PDF 预览',
    },
  },

  en: {
    metaTitle: 'Piper PA-44 Seminole — Specifications, Avionics & Operations Dossier',
    brandName: 'Piper PA-44 Seminole',
    headerCta: 'Source Brochure',
    navAriaLabel: 'Primary sections',
    langSelector: {
      heading: '언어 선택 · Language · 语言选择',
      helper: 'Select your preferred language to switch all technical specifications, equipment notes, and calculators.',
      tabs: [
        {id: 'ko', label: '한국어', nativeCode: 'KO', desc: 'Korean'},
        {id: 'zh', label: '中文 (简体)', nativeCode: 'ZH', desc: 'Simplified Chinese'},
        {id: 'en', label: 'English', nativeCode: 'EN', desc: 'Original Edition'},
      ],
    },
    hero: {
      kicker: ['Aircraft Brochure Archive', 'Piper Aircraft PA-44-180', 'Garmin G1000 NXi'],
      title: 'The Seminole Exceeds Expectations With Its Reliability, Durability And Value.',
      description:
        'Generations of pilots have trained in the Seminole, but this Seminole is generations ahead with its tried-and-true construction, twin powerplants, predictable handling capabilities, and Garmin® G1000® NXi flight deck.',
      primaryBtn: 'Explore Index & Specs',
      secondaryBtn: 'Open Source PDF',
      figCaption: 'Fig. 1 — Garmin G1000 NXi Flight Deck',
      tailNumber: 'N8024Q',
    },
    toc: {
      heading: 'Contents Index',
      subheading:
        'Jump straight to any section below. Use the bottom Return Dock ("Previous Spot", "Contents", "Top") at any time to return immediately.',
      jumpHint: 'Jump →',
      unitAriaLabel: 'Measurement unit system',
      unitOptions: [
        {id: 'both', label: 'Imperial & Metric'},
        {id: 'imperial', label: 'Aviation (lb·nm)'},
        {id: 'metric', label: 'Metric (kg·km)'},
      ],
    },
    chapters: [
      {
        id: 'overview',
        num: '01',
        shortTitle: 'Overview',
        title: 'Aircraft Overview & Multi-Engine Design Philosophy',
        summary: 'T-Tail aerodynamics, counter-rotating propellers, and global flight training heritage',
      },
      {
        id: 'specs',
        num: '02',
        shortTitle: 'Specs',
        title: 'Specifications & Useful Load Planner',
        summary: 'Powerplants, dimensions, weight limits, 50-ft obstacle distances, and interactive load planner',
      },
      {
        id: 'avionics',
        num: '03',
        shortTitle: 'Avionics',
        title: 'Garmin G1000 NXi Flight Deck Deep Dive',
        summary: 'Interactive callouts across dual 10.4" GDU 1050 displays, G5 standby, and power quadrant',
      },
      {
        id: 'equipment',
        num: '04',
        shortTitle: 'Equipment',
        title: 'Standard Features & Optional Equipment Catalog',
        summary: 'Searchable breakdown of all 32 brochure line items with operational explanations',
      },
      {
        id: 'operations',
        num: '05',
        shortTitle: 'Operations',
        title: 'Supplemental Operations: V-Speeds & Training Notes',
        summary: 'Cockpit placard airspeeds, single-engine (OEI) behavior, and full-feathering mechanics',
      },
      {
        id: 'archive',
        num: '06',
        shortTitle: 'Archive',
        title: 'Original Brochure PDF & Data Provenance',
        summary: 'Direct PDF viewer/download and clear separation of brochure vs. POH reference data',
      },
    ],
    metrics: [
      {
        id: 'range',
        label: 'Max Range',
        subLabel: '108 US gal Usable Fuel',
        imperial: '940 nm',
        metric: '1,741 km',
        note: 'Official Piper brochure specification',
      },
      {
        id: 'cruise',
        label: 'Max Cruise Speed',
        subLabel: 'True Airspeed',
        imperial: '162 ktas',
        metric: '300 km/hr',
        note: 'Optimal cruise power setting',
      },
      {
        id: 'takeoff',
        label: 'Takeoff Distance',
        subLabel: "Over 50' Obstacle",
        imperial: '2,200 ft',
        metric: '671 m',
        note: 'Sea level standard day, MTOW',
      },
      {
        id: 'landing',
        label: 'Landing Distance',
        subLabel: "Over 50' Obstacle",
        imperial: '1,650 ft',
        metric: '503 m',
        note: 'Ground roll + 50 ft obstacle clearance',
      },
    ],
    overview: {
      kicker: '01 · AIRCRAFT OVERVIEW',
      title: '01. Aircraft Overview & Multi-Engine Design Philosophy',
      subtitle:
        'Expanding on the official brochure with aerodynamic context and multi-engine training advantages of the PA-44 platform.',
      para1:
        'Built by Piper Aircraft in Vero Beach, Florida, the PA-44 Seminole is a four-seat, low-wing twin-engine trainer that first flew in 1976 and earned FAA type certification in 1978. For decades, universities, commercial academies, and airline cadet programs worldwide have relied on the Seminole as the benchmark aircraft for Multi-Engine Land (AMEL) and Commercial Multi-Engine ratings.',
      para2Prefix:
        'Derived from the proven PA-28 Cherokee/Arrow airframe structure for straightforward fleet maintainability, the Seminole features a distinctive ',
      para2Bold: 'T-Tail',
      para2Suffix:
        ' horizontal stabilizer mounted atop the vertical fin—keeping the tailplane clear of propeller slipstream and wing downwash variations for smooth, predictable pitch trim behavior across power changes.',
      boxTitle: 'Engineering Highlight: Counter-Rotating Propellers & Zero Critical Engine',
      boxParaPrefix:
        'While the brochure spec sheet summarizes the engines as (2) Lycoming IO-360-B1G6, a defining safety feature of the PA-44 is its ',
      boxParaBold: 'counter-rotating',
      boxParaSuffix:
        ' propeller installation (clockwise left engine, counter-clockwise right engine). Because the descending blade of each propeller moves inboard toward the fuselage centerline, asymmetric yaw forces (P-factor, torque, and slipstream) are identical regardless of which engine fails—eliminating a "critical engine" and giving student pilots balanced, predictable Vmc recovery characteristics.',
      cabinFigTitle: 'Fig. 3 — Four-Place Training Cabin Layout (Brochure Photo)',
      cabinFigDesc:
        'Shows dual front instructor/student seating, rear observer seating (supporting optional Rear Seat PTT), side stowage pouches, Halotron extinguisher, and overhead air distribution ducting.',
      cabinFallback: 'Four-Seat Cabin Interior',
      highlightsTitle: 'Key Fleet & Training Takeaways',
      highlights: [
        'Hartzell Scimitar 2-blade constant-speed propellers with Full Feathering capability',
        '108 US gal (409 L) usable wing fuel supporting long multi-engine IFR cross-country missions',
        '1,462 lb (663 kg) standard useful load balancing instructor, student, observer, and fuel',
      ],
    },
    schematic: {
      title: 'Exterior Dimensions & Counter-Rotating Propeller Architecture',
      subtitle: 'Low-Wing Twin Layout · T-Tail Stabilizer · Symmetrical Counter-Rotating Props',
      topView: 'Top Planform View',
      sideView: 'Side Profile · T-Tail',
      wingspanPrefix: 'Span',
      lengthPrefix: 'Length',
      heightPrefix: 'Height',
      cwLabel: 'Left CW',
      ccwLabel: 'Right CCW',
      fuelTankLabel: 'Wing Tank',
      tTailLabel: 'T-Tail Stabilizer (Clear of Propwash)',
      cards: [
        {
          title: 'No Critical Engine',
          desc: 'Inboard-descending blades keep single-engine yaw behavior symmetrical',
        },
        {
          title: 'T-Tail Pitch Stability',
          desc: 'Elevated horizontal tail minimizes trim shifts during power transitions',
        },
      ],
      dimSummaryLabel: 'Wingspan · Length · Height (Brochure)',
    },
    specs: {
      kicker: '02 · SPECIFICATIONS & PERFORMANCE',
      title: '02. Specifications & Useful Load Planner',
      subtitle:
        'Complete brochure figures covering engines, propellers, dimensions, fuel capacity, and certified weights.',
      headers: {
        category: 'Category',
        item: 'Specification Item',
        value: 'Brochure Value',
        note: 'Technical Context',
      },
    },
    calculator: {
      title: 'Useful Load & Fuel Mission Planner',
      subtitle:
        'Estimate takeoff weight margin and endurance using the brochure Standard Empty Weight (2,354 lb) and MTOW (3,800 lb).',
      resetBtn: 'Reset Defaults',
      frontCrewLabel: 'Front Seats (Pilot + Instructor / Co-Pilot)',
      rearPaxLabel: 'Rear Seats (Passengers / Observer)',
      baggageLabel: 'Baggage & Flight Gear',
      fuelLabel: 'Usable Fuel Load (100LL Avgas · 6 lb/gal)',
      fuelMin: '20 gal (Local Training)',
      fuelTab: '72 gal (Tabs Example)',
      fuelFull: '108 gal (Full Fuel)',
      statusLabel: 'Takeoff Weight Status',
      statusOverweight: 'Exceeds Max Takeoff Weight',
      statusNormal: 'Within Operating Limits',
      loadProgressLabel: 'Est. Takeoff Weight (after 16 lb taxi burn)',
      emptyWeight: 'Standard Empty Weight',
      payloadSum: 'Crew & Baggage Total',
      fuelWeight: 'Fuel Weight (100LL)',
      estTakeoff: 'Est. Takeoff Weight (MTOW 3,800 lb)',
      margin: 'Remaining Takeoff Margin',
      estRangeLabel: 'Proportional Range Estimate',
      hrUnit: 'hr',
      approxPrefix: '~',
    },
    avionics: {
      kicker: '03 · GARMIN G1000 NXI FLIGHT DECK',
      title: '03. Garmin G1000 NXi Flight Deck Deep Dive',
      subtitle:
        'Select any numbered callout on the brochure flight deck photo (N8024Q) to inspect instruments, standby redundancy, and engine controls.',
      explorer: {
        selectLabel: 'Select Flight Deck Zone',
        figCaption: 'Fig. 2 — Garmin G1000 NXi Flight Deck (N8024Q)',
        clickHint: 'Click numbered pins for details',
        fallbackTitle: 'Garmin G1000 NXi Flight Deck',
        fallbackDesc: 'Use the numbered buttons on the right to explore cockpit systems.',
        itemPrefix: 'Zone',
        sourceCaption: 'Source: Official Piper PA-44 Brochure',
        nextBtn: 'Next Instrument →',
      },
      cards: [
        {
          title: 'G1000 NXi Next-Gen Processing',
          desc: 'Faster initialization, brighter LED-backlit displays, smoother map panning, and optional Flight Stream 510 wireless flight plan transfer.',
        },
        {
          title: 'Garmin G5 Standby Redundancy',
          desc: 'Standard dedicated solid-state standby attitude/airspeed/altitude instrument with independent backup battery power.',
        },
        {
          title: 'Factory ADS-B In & Out',
          desc: 'Equipped standard with the GTX 345R transponder for airspace compliance and cockpit traffic/weather display.',
        },
      ],
    },
    equipment: {
      kicker: '04 · STANDARD & OPTIONAL EQUIPMENT',
      title: '04. Standard Features & Optional Equipment Catalog',
      subtitle:
        'Filter and search all 32 items listed in the brochure: 14 Standard Features, 13 Avionics Options, and 5 Additional Options.',
      filterAriaLabel: 'Equipment category filter',
      tabs: {
        all: 'All Items',
        standard: 'Standard Features',
        avionics: 'Avionics Options',
        additional: 'Additional Options',
      },
      searchPlaceholder: 'Search equipment or keyword...',
      emptyTitle: 'No matching equipment items found.',
      emptyDesc: 'Clear your search query or switch back to All Items.',
      resetFilterBtn: 'Reset Filters',
      groupLabels: {
        standard: 'Standard Feature',
        avionics: 'Avionics Option',
        additional: 'Additional Option',
      },
      footnote: '* Brochure Note: "Additional special options quoted upon request."',
    },
    operations: {
      kicker: '05 · SUPPLEMENTAL OPERATIONS & V-SPEEDS',
      title: '05. Supplemental Operations: V-Speeds & Training Notes',
      subtitle:
        'Because marketing brochures omit operational V-speed tables, this section pairs speeds directly readable on the N8024Q cockpit placard with standard PA-44-180 POH training benchmarks. Always consult the aircraft-specific AFM/POH prior to flight.',
      headers: {
        code: 'V-Speed',
        name: 'Designation',
        speed: 'Reference Value',
        source: 'Verification Source',
        meaning: 'Operational Significance',
      },
      sources: {
        cockpit: 'Verified on Cockpit Photo',
        poh: 'PA-44-180 POH Reference',
      },
      cards: [
        {
          kicker: '01 · FEATHERING MECHANISM',
          title: 'Full Feathering Propellers',
          desc: 'When engine oil pressure is lost or the prop lever is pulled into the feather detent, internal nitrogen pressure and counterweights drive the blades parallel to airflow, dramatically reducing windmilling drag.',
        },
        {
          kicker: '02 · BLUE LINE DISCIPLINE',
          title: 'Vyse (88 KIAS) & Vmc Margin',
          desc: 'Maintaining airspeed above Vmc (56 KIAS) and pitching for Vyse (88 KIAS Blue Line) maximizes single-engine climb performance while symmetrical counter-rotation keeps directional control predictable.',
        },
        {
          kicker: '03 · AIRLINE TRANSITION',
          title: 'Bridge to Jet & Airline Operations',
          desc: 'Combining G1000 NXi glass avionics, optional GFC 700 autopilot, retractable gear, and constant-speed twin powerplants prepares cadets for complex multi-crew turbine workflows.',
        },
      ],
    },
    archive: {
      kicker: '06 · SOURCE BROCHURE ARCHIVE',
      title: '06. Original Brochure PDF & Data Provenance',
      desc: 'All primary performance figures, weights, dimensions, 32 equipment line items, and cockpit/cabin photographs on this page are sourced directly from the attached Piper PA-44 Seminole Brochure (PA-44_Piper_Seminole__Brochure). Counter-rotating propeller theory, the interactive load planner, and POH V-speeds are provided as supplemental operational context.',
      previewBtn: 'Preview Original PDF',
      downloadBtn: 'Download Brochure PDF',
    },
    footer: {
      title: 'Piper PA-44 Seminole Technical Dossier',
      disclaimer:
        'Compiled from official Piper brochure specifications · Always verify aircraft-specific AFM/POH limitations before flight',
      backToToc: 'Return to Contents Index',
      backToTop: 'Back to Top ↑',
    },
    returnDock: {
      backToToc: 'Back to Index',
      backToTop: 'Top of Page',
      nextPrefix: 'Next:',
      prevSpot: 'Previous Spot',
      prevSpotTitle: 'Return to where you were reading (Shortcut: R)',
      tocBtn: 'Index',
      indexBtn: 'Contents',
      topBtn: 'Top',
      topBtnTitle: 'Scroll to top (Home)',
      drawerTitle: 'Quick Chapter Navigation',
      closeDrawer: 'Close menu',
      shortcutHint: 'Shortcuts: R (Return) · Home (Top)',
      langSwitchLabel: 'Language',
    },
    modal: {
      title: 'Piper PA-44 Seminole Official Brochure PDF',
      saveBtn: 'Save PDF',
      openNewTabBtn: 'Open in New Tab',
      closeLabel: 'Close PDF preview',
    },
  },
};
