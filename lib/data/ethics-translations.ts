import type { Lang } from "@/lib/translations";

export interface EthicsTranslations {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaReport: string;
    ctaLookup: string;
  };
  subNav: { id: string; label: string }[];
  charter: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    intro: string;
    principlesEyebrow: string;
    principles: {
      num: string;
      title: string;
      en: string;
      body: string;
    }[];
    bannerEyebrow: string;
    bannerText: string;
    bannerSub: string;
    bannerBtn: string;
  };
  code: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      prohibited: string;
      stakeholders: string;
      global: string;
    };
    prohibitedItems: {
      num: string;
      title: string;
      desc: string;
      example: string;
    }[];
    stakeholderItems: {
      num: string;
      target: string;
      en: string;
      rules: string[];
    }[];
    globalItems: {
      num: string;
      title: string;
      badge: string;
      desc: string;
    }[];
  };
  protection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: {
      num: string;
      title: string;
      en: string;
      desc: string;
    }[];
    processEyebrow: string;
    processSteps: {
      step: string;
      title: string;
      desc: string;
    }[];
    channelsEyebrow: string;
    channels: {
      label: string;
      value: string;
      note: string;
    }[];
    noticeTitle: string;
    noticeBody: string;
    noticeLinkLabel: string;
  };
  report: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modeLabel: string;
    modeNamed: string;
    modeAnon: string;
    anonBanner: string;
    typeLabel: string;
    types: string[];
    siteLabel: string;
    sites: string[];
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    detailLabel: string;
    detailPlaceholder: string;
    fileLabel: string;
    fileHint: string;
    fileDrop: string;
    pinLabel: string;
    pinPlaceholder: string;
    pinHint: string;
    agreeLabel: string;
    submitBtn: string;
    successEyebrow: string;
    successTitle: string;
    successBody: string;
    caseIdLabel: string;
    goLookupBtn: string;
    newReportBtn: string;
  };
  lookup: {
    eyebrow: string;
    title: string;
    subtitle: string;
    caseIdLabel: string;
    caseIdPlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    searchBtn: string;
    notFound: string;
    statusLabel: string;
    statusValue: string;
    dateLabel: string;
    typeLabel: string;
    siteLabel: string;
    modeLabel: string;
    replyTitle: string;
    replyBody: string;
    demoTip: string;
  };
  footer: {
    mainHome: string;
  };
}

const KO: EthicsTranslations = {
  hero: {
    eyebrow: "ETHICAL MANAGEMENT · 윤리경영",
    title: "정직과 신뢰의\n윤리경영",
    subtitle:
      "범진그룹(범진전자·범진아이엔디·범진시엔엘)은 투명하고 공정한 윤리규범을 바탕으로 고객·협력사·임직원·사회와 함께 지속 가능한 글로벌 제조 생태계를 만들어 갑니다.",
    ctaReport: "사이버 신문고 제보하기",
    ctaLookup: "제보처리결과 조회",
  },
  subNav: [
    { id: "charter", label: "윤리헌장" },
    { id: "code", label: "윤리강령 · 실천지침" },
    { id: "protection", label: "제보자 보호규정" },
    { id: "report", label: "사이버 신문고 (제보하기)" },
    { id: "lookup", label: "제보결과 조회" },
  ],
  charter: {
    eyebrow: "01 · ETHICS CHARTER",
    headlineLine1: "투명한 원칙이",
    headlineLine2: "범진의 경쟁력입니다.",
    intro:
      "1991년 창립 이래 6개국 8개 거점에서 글로벌 고객과 동행해 온 범진은 법규 준수를 넘어 가장 높은 수준의 윤리적 기준을 모든 경영활동과 의사결정의 최우선 가치로 삼습니다.",
    principlesEyebrow: "범진 윤리헌장 4대 원칙",
    principles: [
      {
        num: "01",
        title: "고객 가치와 품질 정직성",
        en: "Customer & Quality Integrity",
        body: "고객의 신뢰를 최우선으로 하며, 타협 없는 품질 기준과 정확한 정보 제공, 고객 기술·도면(IP)의 철저한 보호를 실천합니다.",
      },
      {
        num: "02",
        title: "협력사와의 공정 · 상생 거래",
        en: "Fair Trade & Co-Prosperity",
        body: "모든 협력사에 공정한 참여 기회를 보장하고, 우월적 지위 남용이나 부당한 요구 없이 투명하고 수평적인 동반 성장을 추구합니다.",
      },
      {
        num: "03",
        title: "임직원 존중과 안전보건",
        en: "Respect & Safe Workplace",
        body: "국적·성별·직급에 따른 차별과 괴롭힘을 금지하며, 국내외 모든 사업장에서 안전하고 건강한 근무 환경과 인권을 보장합니다.",
      },
      {
        num: "04",
        title: "법규 준수와 사회적 책임",
        en: "Compliance & Sustainability",
        body: "진출 국가의 법령과 국제 규범(RBA·RoHS·REACH 등)을 성실히 준수하며 친환경 제조와 투명 경영으로 사회 발전에 기여합니다.",
      },
    ],
    bannerEyebrow: "SPEAK UP · 사이버 신문고",
    bannerText: "비윤리 행위나 불공정 관행을 인지하셨다면 익명으로도 안전하게 제보해 주세요.",
    bannerSub: "모든 제보는 독립된 윤리경영사무국에서 비공개로 접수·조사하며 제보자의 신원을 철저히 보호합니다.",
    bannerBtn: "지금 제보하기",
  },
  code: {
    eyebrow: "02 · CODE OF CONDUCT & GUIDELINES",
    title: "윤리강령 및 실천지침",
    subtitle:
      "모든 임직원과 글로벌 사업장이 일상 업무와 거래 현장에서 반드시 준수해야 할 구체적인 행동 기준입니다.",
    tabs: {
      prohibited: "임직원 6대 금지 · 준수 지침",
      stakeholders: "이해관계자별 행동규범",
      global: "글로벌 제조 컴플라이언스",
    },
    prohibitedItems: [
      {
        num: "01",
        title: "금품 · 향응 · 접대 수수 금지",
        desc: "어떠한 명목으로도 이해관계자로부터 금전, 선물, 상품권, 건전한 사회 통념을 벗어나는 접대 및 향응을 요구하거나 수수하지 않습니다.",
        example: "불가피하게 전달된 금품은 즉시 반환하거나 윤리경영사무국에 신고·기탁",
      },
      {
        num: "02",
        title: "부당한 편의 제공 · 찬조 요구 금지",
        desc: "업무 또는 사적 행사와 관련해 협력사 등 이해관계자에게 교통·숙박·여행 경비 지원이나 찬조금품을 요구하거나 제공받지 않습니다.",
        example: "출장 시 협력사 차량·숙박·식사 비용 전가 금지",
      },
      {
        num: "03",
        title: "경조사 통지 및 과도한 경조금 금지",
        desc: "임직원 본인과 가족의 경조사를 이해관계자에게 직·간접적으로 알리지 않으며, 부득이하게 접수된 사회 통념 초과 경조금은 정중히 반환합니다.",
        example: "거래처 대상 청첩장·부고장 발송 및 화환 요구 금지",
      },
      {
        num: "04",
        title: "금전 거래 및 부당 지분 취득 금지",
        desc: "이해관계자와 금전 대차, 채무 보증, 부동산 임대차 등의 사적 금전 거래를 하지 않으며 거래업체의 비상장 주식·지분을 부당하게 취득하지 않습니다.",
        example: "협력사 차명 투자, 친인척 명의 거래 알선 등 이해충돌 엄격 차단",
      },
      {
        num: "05",
        title: "회사 자산 · 고객 기밀(IP) 유용 금지",
        desc: "회사 예산·설비·물품을 사적으로 사용하지 않으며, 고객사 도면·펌웨어·금형 사양 및 회사 영업비밀을 무단 반출하거나 제3자에게 유출하지 않습니다.",
        example: "프로젝트별 NDA 준수 및 미승인 저장매체·외부 메일 반출 금지",
      },
      {
        num: "06",
        title: "직장 내 괴롭힘 · 성희롱 · 차별 금지",
        desc: "직위나 관계의 우위를 이용한 부당한 업무 지시, 폭언, 따돌림, 성희롱 등 인권 침해 행위를 일절 금지하고 상호 존중 문화를 실천합니다.",
        example: "국내외 전 사업장 인권·고충 상담 채널 상시 운영",
      },
    ],
    stakeholderItems: [
      {
        num: "01",
        target: "고객에 대한 책임",
        en: "For Customers",
        rules: [
          "약속된 품질·납기·규격을 철저히 준수하고 허위·과장 정보를 제공하지 않습니다.",
          "고객이 위탁한 설계 도면, 시제품, 금형 및 소프트웨어 IP를 최우선으로 보호합니다.",
          "품질 이슈 발생 시 신속하고 투명하게 원인을 규명하고 재발 방지 대책을 이행합니다.",
        ],
      },
      {
        num: "02",
        target: "협력사에 대한 책임",
        en: "For Business Partners",
        rules: [
          "합리적이고 투명한 평가 기준에 따라 모든 협력사에 공정한 거래 기회를 부여합니다.",
          "부당한 단가 인하, 납품 강요, 서면 없는 추가 작업 요구 등 불공정 행위를 금지합니다.",
          "협력사의 기술 자료를 보호하며 공정거래 관련 법령을 성실히 준수합니다.",
        ],
      },
      {
        num: "03",
        target: "임직원에 대한 책임",
        en: "For Employees",
        rules: [
          "공정한 평가와 보상 체계를 운영하며 역량 개발과 성장의 기회를 제공합니다.",
          "산업안전보건 수칙을 최우선으로 준수하여 무재해 글로벌 제조 사업장을 구현합니다.",
          "자유롭게 의견을 개진하고 비윤리 관행을 안전하게 신고할 수 있는 조직 문화를 조성합니다.",
        ],
      },
      {
        num: "04",
        target: "주주 · 사회에 대한 책임",
        en: "For Shareholders & Society",
        rules: [
          "국제 회계 기준과 관련 법령에 따라 투명하고 정직하게 재무·경영 정보를 기록합니다.",
          "환경 유해물질 관리, 에너지 효율 개선, 폐기물 저감 등 친환경 제조를 실천합니다.",
          "한국·베트남·중국·인니·멕시코·헝가리 진출 지역사회의 법규와 문화를 존중합니다.",
        ],
      },
    ],
    globalItems: [
      {
        num: "01",
        title: "RBA (책임있는 비즈니스 연합) 행동규범 준수",
        badge: "Labor · EHS · Ethics",
        desc: "노동·인권, 안전보건, 환경, 기업윤리, 경영시스템 5대 영역에서 글로벌 티어1 고객사 벤더 심사 기준을 충족하는 사업장 운영 체계를 유지합니다.",
      },
      {
        num: "02",
        title: "유해물질 규제 및 분쟁광물(CMRT) 관리",
        badge: "RoHS · REACH · CMRT",
        desc: "전 생산 거점에서 EU RoHS, REACH 규제를 준수하며, 분쟁지역 불법 채굴 광물이 공급망에 유입되지 않도록 협력사 원산지 실사를 정기 수행합니다.",
      },
      {
        num: "03",
        title: "정보보안 및 고객 IP 격리 프로토콜",
        badge: "NDA · IP Protection",
        desc: "신규 모델 개발 단계의 CAD 도면, Audio SoC 펌웨어, 전용 금형 데이터는 승인된 담당자만 접근할 수 있도록 물리·논리적으로 통제합니다.",
      },
      {
        num: "04",
        title: "전 임직원 윤리서약 및 정기 교육",
        badge: "Annual Training",
        desc: "본사 및 해외 5개 법인 전 임직원을 대상으로 연 1회 이상 윤리경영·공정거래·정보보안 교육과 윤리실천서약을 실시합니다.",
      },
    ],
  },
  protection: {
    eyebrow: "03 · WHISTLEBLOWER PROTECTION & PROCESS",
    title: "제보자 보호규정 및 처리 절차",
    subtitle:
      "범진은 정당한 제보자가 어떠한 불이익도 받지 않도록 엄격한 신원 보호 및 독립 조사 프로세스를 운영합니다.",
    pillars: [
      {
        num: "01",
        title: "철저한 비밀 보장",
        en: "Strict Confidentiality",
        desc: "제보자의 신원, 제보 내용 및 제출 자료는 본인 동의 없이 외부나 피제보자에게 절대 공개하지 않으며, 접속 IP 등 식별 정보를 수집·추적하지 않습니다.",
      },
      {
        num: "02",
        title: "신분 보장 및 불이익 금지",
        en: "Zero Retaliation",
        desc: "임직원은 인사상 불이익·차별·보복으로부터, 협력사는 거래 중단·물량 축소 등 어떠한 영업상 불이익으로부터도 철저히 보호받습니다.",
      },
      {
        num: "03",
        title: "자진신고 책임 감면",
        en: "Leniency Policy",
        desc: "제보자 본인이 관련된 비윤리 행위라 하더라도 사실대로 자진 신고하고 조사에 성실히 협조한 경우, 정상 참작을 통해 징계 및 책임을 합리적으로 감면합니다.",
      },
    ],
    processEyebrow: "제보 처리 4단계 프로세스",
    processSteps: [
      {
        step: "STEP 01",
        title: "제보 접수 · 번호 발급",
        desc: "온라인(실명/익명) 또는 이메일·우편으로 접수되며 고유 접수번호가 즉시 발급됩니다.",
      },
      {
        step: "STEP 02",
        title: "독립적 사실확인 조사",
        desc: "윤리경영사무국 전담 담당자가 철저한 보안 하에 객관적인 사실관계와 증빙을 확인합니다.",
      },
      {
        step: "STEP 03",
        title: "시정조치 및 제도 개선",
        desc: "위반 사항 확인 시 사규에 따른 엄정 조치와 함께 재발 방지를 위한 업무 프로세스를 개선합니다.",
      },
      {
        step: "STEP 04",
        title: "결과 회신 · 사후 보호",
        desc: "제보결과 조회 페이지 또는 희망 연락처로 처리 결과를 안내하고 제보자 보호 상태를 점검합니다.",
      },
    ],
    channelsEyebrow: "오프라인 · 별도 제보 채널",
    channels: [
      {
        label: "윤리경영 전용 이메일",
        value: "legal@bumjin.net",
        note: "24시간 비공개 접수 (첨부파일 가능)",
      },
      {
        label: "윤리상담 · 제보 전화",
        value: "031-493-9415 (내선: 윤리사무국)",
        note: "평일 09:00 ~ 18:00 (공휴일 제외)",
      },
      {
        label: "우편 · 서신 접수",
        value: "경기도 수원시 권선구 산업로 155번길 217",
        note: "범진전자(주) 윤리경영사무국 담당자 앞 (친전)",
      },
    ],
    noticeTitle: "단순 제품 문의 · 견적 · A/S 안내",
    noticeBody:
      "제품 사양·견적(RFQ), 일반 거래 제안 또는 단순 고객 불편 사항은 사이버 신문고 조사 대상이 아니며, 비즈니스 문의 채널을 이용해 주시면 담당 사업부에서 더욱 신속하게 회신드립니다.",
    noticeLinkLabel: "비즈니스 문의로 이동",
  },
  report: {
    eyebrow: "04 · CYBER ETHICS HOTLINE",
    title: "사이버 신문고 (제보하기)",
    subtitle:
      "사실에 기반한 구체적인 제보일수록 신속하고 정확한 조사가 가능합니다. 익명 제보 시에도 접수번호와 비밀번호로 처리 결과를 조회하실 수 있습니다.",
    modeLabel: "제보 방식 선택",
    modeNamed: "실명 제보",
    modeAnon: "익명 제보 (신원 비공개)",
    anonBanner:
      "익명 제보 모드입니다. 성명·연락처 등 개인정보를 입력하지 않으셔도 접수되며, 아래 설정한 비밀번호와 발급되는 접수번호로 처리 결과를 안전하게 조회할 수 있습니다.",
    typeLabel: "제보 유형",
    types: [
      "금품 · 향응 · 접대 수수",
      "불공정 거래 · 협력사 부당 요구",
      "회사 자산 유용 · 기술/도면(IP) 유출",
      "직장 내 괴롭힘 · 성희롱 · 인권 침해",
      "안전 · 환경 · 법규 위반",
      "기타 윤리강령 위반 및 제도 개선 제안",
    ],
    siteLabel: "대상 사업장 / 법인",
    sites: [
      "범진전자 본사 · R&D (수원)",
      "범진아이엔디 금형 · 사출 (수원/안성)",
      "범진시엔엘 (C&L)",
      "베트남 법인 (BJV · 꽝닌)",
      "중국 법인 (HBC · 혜주)",
      "멕시코 법인 (BJAM · 티후아나)",
      "인도네시아 법인 (BJI · 찌카랑)",
      "헝가리 법인 (BJH · 뢰린치)",
      "기타 / 잘 모름",
    ],
    nameLabel: "제보자 성명",
    namePlaceholder: "성함을 입력하세요",
    contactLabel: "연락처",
    contactPlaceholder: "010-0000-0000",
    emailLabel: "회신 받을 이메일",
    emailPlaceholder: "example@company.com",
    subjectLabel: "제보 제목",
    subjectPlaceholder: "핵심 내용을 간결하게 입력해 주세요",
    detailLabel: "제보 상세 내용",
    detailPlaceholder:
      "육하원칙(누가, 언제, 어디서, 무엇을, 어떻게, 왜)에 따라 구체적인 사실관계를 작성해 주세요. 확인 가능한 증빙이나 관련 부서가 있다면 함께 기재해 주시기 바랍니다.",
    fileLabel: "증거 자료 첨부 (선택)",
    fileHint: "PDF, 이미지, 문서, ZIP (최대 5개)",
    fileDrop: "관련 증빙 파일을 끌어다 놓거나 클릭하여 첨부하세요",
    pinLabel: "제보결과 조회용 비밀번호 (4~12자)",
    pinPlaceholder: "조회 시 사용할 비밀번호 입력",
    pinHint: "접수 완료 후 발급되는 접수번호와 함께 아래 '제보결과 조회'에서 진행 상태를 확인할 수 있습니다.",
    agreeLabel:
      "제보자 보호규정 및 개인정보(실명 제보 시) 처리 안내를 확인하였으며, 사실에 근거하여 제보합니다.",
    submitBtn: "사이버 신문고 제보 접수",
    successEyebrow: "REPORT REGISTERED · 접수 완료",
    successTitle: "제보가 안전하게 접수되었습니다.",
    successBody:
      "발급된 접수번호와 설정하신 비밀번호를 반드시 기록해 두세요. 아래 '제보결과 조회'에서 처리 진행 상태를 확인하실 수 있습니다.",
    caseIdLabel: "발급된 제보 접수번호",
    goLookupBtn: "접수 결과 바로 조회하기",
    newReportBtn: "추가 제보 작성",
  },
  lookup: {
    eyebrow: "05 · CHECK REPORT STATUS",
    title: "제보처리결과 조회",
    subtitle:
      "제보 접수 시 발급받은 접수번호와 설정하신 비밀번호를 입력하시면 현재 조사 진행 단계와 답변을 확인하실 수 있습니다.",
    caseIdLabel: "접수번호",
    caseIdPlaceholder: "예: ETH-2026-1024",
    pinLabel: "조회 비밀번호",
    pinPlaceholder: "제보 시 설정한 비밀번호",
    searchBtn: "처리결과 조회",
    notFound:
      "일치하는 제보 내역을 찾을 수 없습니다. 접수번호와 비밀번호를 다시 확인해 주세요.",
    statusLabel: "현재 처리 상태",
    statusValue: "접수 완료 · 윤리경영사무국 비공개 검토 중",
    dateLabel: "접수 일시",
    typeLabel: "제보 유형",
    siteLabel: "대상 사업장",
    modeLabel: "제보 방식",
    replyTitle: "윤리경영사무국 안내",
    replyBody:
      "소중한 제보 감사드립니다. 현재 전담 담당자가 제출해 주신 내용을 비공개로 검토하고 있으며, 사실관계 확인을 거쳐 순차적으로 결과를 안내해 드리겠습니다.",
    demoTip:
      "위 '사이버 신문고'에서 제보를 접수하시면 즉시 발급된 접수번호와 비밀번호로 이 영역에서 조회를 테스트해 보실 수 있습니다.",
  },
  footer: {
    mainHome: "메인 홈으로",
  },
};

const EN: EthicsTranslations = {
  hero: {
    eyebrow: "ETHICAL MANAGEMENT",
    title: "Integrity & Trust\nin Global Manufacturing",
    subtitle:
      "Bumjin Group (Bumjin Electronics, Bumjin I&D, Bumjin C&L) upholds transparent, fair ethical standards across all 8 global sites in 6 countries—building sustainable trust with customers, partners, employees, and society.",
    ctaReport: "Speak Up (Report)",
    ctaLookup: "Check Report Status",
  },
  subNav: [
    { id: "charter", label: "Ethics Charter" },
    { id: "code", label: "Code of Conduct" },
    { id: "protection", label: "Whistleblower Protection" },
    { id: "report", label: "Ethics Hotline" },
    { id: "lookup", label: "Status Lookup" },
  ],
  charter: {
    eyebrow: "01 · ETHICS CHARTER",
    headlineLine1: "Transparent Integrity",
    headlineLine2: "Drives Global Trust.",
    intro:
      "Since 1991, Bumjin has operated as a global manufacturing partner across 6 countries. Beyond legal compliance, we place the highest ethical standards at the foundation of every business decision.",
    principlesEyebrow: "Four Pillars of the Bumjin Ethics Charter",
    principles: [
      {
        num: "01",
        title: "Customer & Quality Integrity",
        en: "Customer First",
        body: "We deliver uncompromising product quality, transparent communication, and strict protection of customer drawings, software, and IP.",
      },
      {
        num: "02",
        title: "Fair Trade & Co-Prosperity",
        en: "Business Partners",
        body: "We ensure equal opportunity for all suppliers and prohibit unfair demands or abuse of bargaining power across our supply chain.",
      },
      {
        num: "03",
        title: "Respect & Safe Workplace",
        en: "Employees & Human Rights",
        body: "We maintain harassment-free, non-discriminatory, and safe manufacturing workplaces across every domestic and overseas plant.",
      },
      {
        num: "04",
        title: "Compliance & Sustainability",
        en: "Society & Environment",
        body: "We comply with local laws and international standards (RBA, RoHS, REACH, Conflict-Free Minerals) for responsible global citizenship.",
      },
    ],
    bannerEyebrow: "SPEAK UP · CYBER ETHICS HOTLINE",
    bannerText: "Witnessed unethical conduct or unfair practices? Report safely—even anonymously.",
    bannerSub: "All reports are independently reviewed by the Ethics Office under strict confidentiality and zero-retaliation protection.",
    bannerBtn: "Submit a Report",
  },
  code: {
    eyebrow: "02 · CODE OF CONDUCT & GUIDELINES",
    title: "Code of Conduct & Practical Guidelines",
    subtitle:
      "Clear behavioral standards binding all employees and global manufacturing sites in daily operations and partner transactions.",
    tabs: {
      prohibited: "6 Zero-Tolerance Rules",
      stakeholders: "Stakeholder Norms",
      global: "Global Manufacturing Compliance",
    },
    prohibitedItems: [
      {
        num: "01",
        title: "No Bribery, Gifts, or Improper Entertainment",
        desc: "Employees must never solicit or accept money, gifts, vouchers, or hospitality exceeding social norms from any stakeholder.",
        example: "Any unsolicited gift must be returned immediately or reported to the Ethics Office.",
      },
      {
        num: "02",
        title: "No Unfair Favors or Sponsorships",
        desc: "Employees must not request or receive travel, lodging, transportation, or event sponsorship from business partners.",
        example: "Shifting business trip expenses onto suppliers is strictly prohibited.",
      },
      {
        num: "03",
        title: "No Notification of Personal Events to Partners",
        desc: "Employees must not notify business partners of personal family events or accept excessive congratulatory/condolence money.",
        example: "Sending invitations or requesting wreaths from vendors is prohibited.",
      },
      {
        num: "04",
        title: "No Financial Dealings or Conflicts of Interest",
        desc: "Lending, borrowing, loan guarantees, property leases, or acquiring undisclosed equity in partner companies is prohibited.",
        example: "Undisclosed family-owned vendor transactions are strictly blocked.",
      },
      {
        num: "05",
        title: "No Misuse of Company Assets or Customer IP",
        desc: "Company funds, tooling, and customer CAD/firmware/NDA assets must never be misused or disclosed to unauthorized parties.",
        example: "Unauthorized external transfer of design files is a zero-tolerance violation.",
      },
      {
        num: "06",
        title: "Zero Tolerance for Harassment or Discrimination",
        desc: "Workplace bullying, sexual harassment, verbal abuse, and discrimination based on nationality, gender, or rank are strictly prohibited.",
        example: "Confidential grievance channels operate across all 8 global sites.",
      },
    ],
    stakeholderItems: [
      {
        num: "01",
        target: "Commitment to Customers",
        en: "Customers",
        rules: [
          "Deliver verified quality and honest technical specifications without compromise.",
          "Protect customer CAD drawings, prototypes, molds, and firmware under strict NDA.",
          "Respond transparently to any quality issue with root-cause corrective action.",
        ],
      },
      {
        num: "02",
        target: "Commitment to Partners",
        en: "Suppliers",
        rules: [
          "Provide fair, objective evaluation criteria for supplier selection.",
          "Prohibit arbitrary price cuts, forced deliveries, or undocumented extra work.",
          "Safeguard supplier technical data and comply with Fair Trade regulations.",
        ],
      },
      {
        num: "03",
        target: "Commitment to Employees",
        en: "Workforce",
        rules: [
          "Operate fair performance evaluation and equal opportunity career development.",
          "Prioritize EHS standards for zero-accident manufacturing operations.",
          "Encourage open speak-up culture free from fear of retaliation.",
        ],
      },
      {
        num: "04",
        target: "Commitment to Society",
        en: "Shareholders & Society",
        rules: [
          "Maintain accurate, transparent financial and operational records.",
          "Advance hazardous-substance control, energy efficiency, and green manufacturing.",
          "Respect local laws and communities across Korea, Vietnam, China, Indonesia, Mexico, and Hungary.",
        ],
      },
    ],
    globalItems: [
      {
        num: "01",
        title: "RBA Code of Conduct Alignment",
        badge: "Labor · EHS · Ethics",
        desc: "Operating all plants in alignment with Responsible Business Alliance (RBA) audit frameworks covering labor, EHS, environment, and ethics.",
      },
      {
        num: "02",
        title: "RoHS · REACH · Conflict-Free Minerals",
        badge: "Green Supply Chain",
        desc: "Full hazardous-substance compliance and periodic CMRT due diligence to keep conflict minerals out of our global supply chain.",
      },
      {
        num: "03",
        title: "Information Security & Customer IP Isolation",
        badge: "NDA · IP Security",
        desc: "Physical and logical access control protecting customer CAD data, Audio SoC firmware, and proprietary tooling.",
      },
      {
        num: "04",
        title: "Annual Global Ethics Pledge & Training",
        badge: "Annual Audit",
        desc: "Mandatory annual ethics, fair-trade, and IP-security training and pledges across HQ and all 5 overseas subsidiaries.",
      },
    ],
  },
  protection: {
    eyebrow: "03 · WHISTLEBLOWER PROTECTION & PROCESS",
    title: "Whistleblower Protection & Investigation Process",
    subtitle:
      "Bumjin strictly safeguards every good-faith reporter through independent review, confidentiality, and zero-retaliation policy.",
    pillars: [
      {
        num: "01",
        title: "Strict Confidentiality",
        en: "Identity Protection",
        desc: "Reporter identity, details, and evidence are never disclosed without consent. No IP addresses or tracking metadata are logged.",
      },
      {
        num: "02",
        title: "Zero Retaliation",
        en: "Non-Retaliation Guarantee",
        desc: "Employees are protected against any HR disadvantage, and suppliers are protected against any contract or volume retaliation.",
      },
      {
        num: "03",
        title: "Self-Reporting Leniency",
        en: "Leniency Policy",
        desc: "Reporters who voluntarily disclose their own involvement and cooperate truthfully receive fair mitigation of disciplinary measures.",
      },
    ],
    processEyebrow: "4-Step Investigation Process",
    processSteps: [
      {
        step: "STEP 01",
        title: "Receipt & Case ID",
        desc: "Submit online (named or anonymous) or offline and receive a unique tracking Case ID immediately.",
      },
      {
        step: "STEP 02",
        title: "Independent Review",
        desc: "The Ethics Office conducts an objective, confidential fact-finding review of submitted evidence.",
      },
      {
        step: "STEP 03",
        title: "Corrective Action",
        desc: "Verified violations result in disciplinary action and structural process improvements.",
      },
      {
        step: "STEP 04",
        title: "Feedback & Protection",
        desc: "Outcomes are shared via the Status Lookup portal while ongoing anti-retaliation monitoring continues.",
      },
    ],
    channelsEyebrow: "Alternative Reporting Channels",
    channels: [
      {
        label: "Dedicated Ethics Email",
        value: "legal@bumjin.net",
        note: "24/7 confidential intake (attachments supported)",
      },
      {
        label: "Ethics Hotline Phone",
        value: "+82-31-493-9415 (Ethics Office)",
        note: "Mon–Fri 09:00–18:00 KST",
      },
      {
        label: "Postal Mail",
        value: "217, Saneop-ro 155beon-gil, Suwon, Korea",
        note: "Attn: Ethics Management Office (Confidential)",
      },
    ],
    noticeTitle: "Product Inquiries, Quotes (RFQ) & General Support",
    noticeBody:
      "For product specifications, RFQ quotations, or general customer service matters, please use our Business Inquiry channel for faster routing to the relevant division.",
    noticeLinkLabel: "Go to Business Inquiry",
  },
  report: {
    eyebrow: "04 · CYBER ETHICS HOTLINE",
    title: "Submit an Ethics Report",
    subtitle:
      "Specific, fact-based reports enable faster and more thorough review. Even for anonymous reports, you can track progress using your Case ID and PIN.",
    modeLabel: "Reporting Mode",
    modeNamed: "Named Report",
    modeAnon: "Anonymous Report",
    anonBanner:
      "Anonymous mode enabled. No personal contact details are required. Save your generated Case ID and the PIN you set below to check status securely.",
    typeLabel: "Violation Category",
    types: [
      "Bribery, Gifts, or Improper Hospitality",
      "Unfair Trade or Partner Coercion",
      "Asset Misuse or Customer IP/NDA Leak",
      "Workplace Harassment or Human Rights Violation",
      "Safety, Environmental, or Legal Violation",
      "Other Ethical Concern or Policy Suggestion",
    ],
    siteLabel: "Target Site / Subsidiary",
    sites: [
      "Korea HQ & R&D (Suwon)",
      "Bumjin I&D Mold & Injection (Suwon/Anseong)",
      "Bumjin C&L",
      "Vietnam Plant (BJV · Quang Ninh)",
      "China Plant (HBC · Huizhou)",
      "Mexico Plant (BJAM · Tijuana)",
      "Indonesia Plant (BJI · Cikarang)",
      "Hungary Plant (BJH · Lorinci)",
      "Other / Unsure",
    ],
    nameLabel: "Your Name",
    namePlaceholder: "Full name",
    contactLabel: "Phone Number",
    contactPlaceholder: "+82 10 0000 0000",
    emailLabel: "Reply Email",
    emailPlaceholder: "name@company.com",
    subjectLabel: "Report Subject",
    subjectPlaceholder: "Brief summary of the issue",
    detailLabel: "Detailed Description",
    detailPlaceholder:
      "Please describe who, when, where, what happened, and any supporting evidence or witnesses as specifically as possible.",
    fileLabel: "Attach Evidence (Optional)",
    fileHint: "PDF, Images, Docs, ZIP (Max 5)",
    fileDrop: "Drag & drop supporting files here or click to browse",
    pinLabel: "Lookup PIN / Password (4–12 chars)",
    pinPlaceholder: "Set a password to check status later",
    pinHint: "Used together with your generated Case ID in the Status Lookup section below.",
    agreeLabel:
      "I have read the Whistleblower Protection Policy and confirm this report is submitted in good faith.",
    submitBtn: "Submit Confidential Report",
    successEyebrow: "REPORT REGISTERED",
    successTitle: "Your report has been securely received.",
    successBody:
      "Please save your Case ID and PIN below to check the investigation status at any time.",
    caseIdLabel: "Your Case ID",
    goLookupBtn: "Check Status Now",
    newReportBtn: "Submit Another Report",
  },
  lookup: {
    eyebrow: "05 · CHECK REPORT STATUS",
    title: "Check Report Status",
    subtitle:
      "Enter the Case ID issued upon submission and your chosen PIN to inspect the current investigation status.",
    caseIdLabel: "Case ID",
    caseIdPlaceholder: "e.g., ETH-2026-1024",
    pinLabel: "Lookup PIN",
    pinPlaceholder: "Enter your PIN",
    searchBtn: "Check Status",
    notFound: "No matching report found. Please verify your Case ID and PIN.",
    statusLabel: "Current Status",
    statusValue: "Received · Under Confidential Review by Ethics Office",
    dateLabel: "Submitted At",
    typeLabel: "Category",
    siteLabel: "Target Site",
    modeLabel: "Reporting Mode",
    replyTitle: "Message from Ethics Office",
    replyBody:
      "Thank you for speaking up. An Ethics Office investigator is reviewing your report confidentially and will update results upon fact verification.",
    demoTip:
      "Tip: Submit a report in the Cyber Ethics Hotline above to test live Case ID + PIN status tracking right here.",
  },
  footer: {
    mainHome: "Back to Home",
  },
};

export function getEthicsTranslations(lang: Lang): EthicsTranslations {
  // Use Korean for ko, English for en/zh/ja fallback with clean international B2B coverage
  return lang === "ko" ? KO : EN;
}
