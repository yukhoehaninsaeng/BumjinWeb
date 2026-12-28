"use client";

import { useEffect, useState } from "react";
import {
  Map,
  MapArc,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MapControls,
  useMap,
} from "@/components/ui/mapcn-map-arc";
import { MapPin, Phone, Building2, RotateCcw } from "lucide-react";

type Lang = "ko" | "en" | "zh" | "ja";

export type Factory = {
  id: string;
  name: string;
  shortLabel: Record<Lang, string>;
  localName: Record<Lang, string>;
  capability: Record<Lang, string>;
  address: string;
  tel: string;
  fax: string;
  lng: number;
  lat: number;
  type: "hq" | "plant";
  country: string;
};

export const FACTORIES: Factory[] = [
  {
    id: "suwon-hq",
    name: "Bumjin Electronics / Bumjin C&L",
    shortLabel: {
      ko: "한국 HQ (수원)",
      en: "Korea HQ",
      zh: "韩国总部",
      ja: "韓国本社",
    },
    localName: {
      ko: "범진전자 · 범진시엔엘",
      en: "Bumjin Electronics · Bumjin C&L",
      zh: "范珍电子 · 范珍C&L",
      ja: "範珍電子 · 範珍C&L",
    },
    capability: {
      ko: "HQ · 멀티미디어 R&D (1~5F 무향실·AV쇼룸 · 8,316㎥)",
      en: "HQ · Multimedia R&D (Anechoic Chambers & AV Showroom · 8,316㎥)",
      zh: "总部 · 多媒体研发中心（消声室·AV展厅 · 8,316㎥）",
      ja: "本社 · マルチメディアR&D（無響室·AVショールーム · 8,316㎥）",
    },
    address: "경기도 수원시 권선구 산업로 155번길 217 (고색동)",
    tel: "031-493-9415",
    fax: "031-298-9418",
    lng: 126.9792,
    lat: 37.2464,
    type: "hq",
    country: "Korea",
  },
  {
    id: "suwon-mold",
    name: "Bumjin IND Mold (Suwon)",
    shortLabel: {
      ko: "한국 금형 (수원)",
      en: "Korea Mold",
      zh: "韩国模具",
      ja: "韓国金型",
    },
    localName: {
      ko: "범진아이엔디 금형",
      en: "Bumjin IND Mold",
      zh: "范珍IND 金属模具",
      ja: "範珍IND 金型",
    },
    capability: {
      ko: "초정밀 금형 (연 300벌 · E-MOLD · 42,000RPM 고속가공)",
      en: "Precision Tooling (300 Molds/yr · E-MOLD · 42,000RPM CNC)",
      zh: "精密模具制造（年300套 · E-MOLD · 42,000RPM高速加工）",
      ja: "超精密金型（年300型 · E-MOLD · 42,000RPM高速加工）",
    },
    address: "경기도 수원시 권선구 산업로 174-14 (고색동)",
    tel: "031-676-1461",
    fax: "031-292-1466",
    lng: 126.9825,
    lat: 37.2412,
    type: "plant",
    country: "Korea",
  },
  {
    id: "anseong",
    name: "Bumjin IND Injection (Suwon · Anseong)",
    shortLabel: {
      ko: "한국 사출 (안성)",
      en: "Korea Molding",
      zh: "韩国注塑",
      ja: "韓国成形",
    },
    localName: {
      ko: "범진아이엔디 사출 (수원 매영로 160 · 안성)",
      en: "Bumjin IND Injection",
      zh: "范珍IND 注塑",
      ja: "範珍IND 成形",
    },
    capability: {
      ko: "중·대형 사출 (160T~3,200T TOC · 가전·자동차·반도체 FOUP)",
      en: "Large Injection Molding (160T–3,200T TOC · Auto & FOUP)",
      zh: "中大型注塑（160T–3,200T TOC · 汽车与半导体FOUP）",
      ja: "中大型射出成形（160T–3,200T TOC · 自動車·半導体FOUP）",
    },
    address: "경기도 수원시 매영로 160 / 안성시 보개면 신장길 47-10",
    tel: "031-210-4881 / 031-678-9203",
    fax: "031-678-9230",
    lng: 127.3096,
    lat: 37.049,
    type: "plant",
    country: "Korea",
  },
  {
    id: "vietnam",
    name: "Bumjin Electronics Vietnam",
    shortLabel: {
      ko: "베트남 (꽝닌)",
      en: "Vietnam",
      zh: "越南",
      ja: "ベトナム",
    },
    localName: {
      ko: "범진전자 베트남 (BJV)",
      en: "Bumjin Electronics Vietnam",
      zh: "范珍电子 越南",
      ja: "範珍電子 ベトナム",
    },
    capability: {
      ko: "주력 오디오 기지 (연 240만대 SET · SMT·사운드바)",
      en: "Flagship Audio Plant (2.4M Sets/yr · SMT & Soundbar)",
      zh: "主力音频基地（年产240万台 · SMT与条形音箱）",
      ja: "主力音響工場（年産240万台 · SMT·サウンドバー量産）",
    },
    address:
      "CN-04, Dong Mai Industrial Zone, Quang Yen, Quang Ninh, Viet Nam",
    tel: "+84 2033 684 666",
    fax: "+84 2033 684 123",
    lng: 106.974,
    lat: 20.993,
    type: "plant",
    country: "Vietnam",
  },
  {
    id: "china",
    name: "Huizhou Bumjin Technology (HBC)",
    shortLabel: {
      ko: "중국 (혜주)",
      en: "China (Huizhou)",
      zh: "中国(惠州)",
      ja: "中国(恵州)",
    },
    localName: {
      ko: "혜주범진과기(유)",
      en: "Huizhou Bumjin Technology",
      zh: "惠州范珍科技有限公司",
      ja: "惠州範珍科技",
    },
    capability: {
      ko: "오디오·드라이버 통합 기지 (연 6,000만 드라이버 CAPA)",
      en: "Audio & Driver Hub (60M Drivers/yr · SMT & Assembly)",
      zh: "音频与扬声器单元基地（年产6,000万单元产能）",
      ja: "音響·ドライバー統合拠点（年6,000万ドライバー体制）",
    },
    address:
      "Block B, Jinherui Hi-tech Industrial Park, Huizhou City, Guangdong",
    tel: "+86-0752-319-7998",
    fax: "+86-0752-319-7997",
    lng: 114.2335,
    lat: 22.9788,
    type: "plant",
    country: "China",
  },
  {
    id: "mexico",
    name: "BJAM MEXICANA S.A. DE C.V.",
    shortLabel: {
      ko: "멕시코 (티후아나)",
      en: "Mexico",
      zh: "墨西哥",
      ja: "メキシコ",
    },
    localName: {
      ko: "범진아이엔디 멕시코 (BJAM)",
      en: "BJAM MEXICANA",
      zh: "BJAM MEXICANA",
      ja: "BJAM MEXICANA",
    },
    capability: {
      ko: "북미 사출 거점 (사출기 39대 · TOC 5대 · TV 백커버)",
      en: "Americas Molding Hub (39 Injection Machines · TV Back Cover)",
      zh: "北美注塑基地（39台注塑机 · TV背板及大型注塑）",
      ja: "北米射出拠点（射出機39台稼働 · TVバックカバー）",
    },
    address:
      "Carretera Libre Tijuana-Tecate No.22001, El Realito, Tijuana, B.C.",
    tel: "+52 664 231 5126",
    fax: "+52 664 978 2525",
    lng: -116.8744,
    lat: 32.4439,
    type: "plant",
    country: "Mexico",
  },
  {
    id: "indonesia",
    name: "Bumjin Electronics Indonesia",
    shortLabel: {
      ko: "인도네시아 (찌카랑)",
      en: "Indonesia",
      zh: "印尼",
      ja: "インドネシア",
    },
    localName: {
      ko: "범진전자 인도네시아 (BJI)",
      en: "Bumjin Electronics Indonesia",
      zh: "范珍电子 印尼",
      ja: "範珍電子 インドネシア",
    },
    capability: {
      ko: "아세안 거점 (TV 스피커 1,400만/년 · 자동차·사출)",
      en: "ASEAN Hub (14M TV Speakers/yr · Auto & Injection)",
      zh: "东盟基地（年产1,400万电视扬声器 · 汽车与注塑）",
      ja: "ASEAN拠点（TVスピーカー年1,400万 · 自動車·射出）",
    },
    address:
      "KWS. INDUSTRI JABABEKA TAHAP 3, Block A5B, Cikarang, Indonesia",
    tel: "+62 21-8984-2744",
    fax: "+62 21-8984-2666",
    lng: 107.0995,
    lat: -6.3288,
    type: "plant",
    country: "Indonesia",
  },
  {
    id: "hungary",
    name: "Bumjin IND Hungary",
    shortLabel: {
      ko: "헝가리 (뢰린치)",
      en: "Hungary",
      zh: "匈牙利",
      ja: "ハンガリー",
    },
    localName: {
      ko: "범진아이엔디 헝가리 (BJH)",
      en: "Bumjin IND Hungary",
      zh: "范珍IND 匈牙利",
      ja: "範珍IND ハンガリー",
    },
    capability: {
      ko: "유럽 거점 (대형 사출기 14대 · 최대 2,500T · 자동차·가전)",
      en: "European Hub (14 Large Injection M/Cs · Up to 2,500T)",
      zh: "欧洲基地（14台大型注塑机 · 最大2,500T）",
      ja: "欧州拠点（大型射出機14台稼働 · 最大2,500T）",
    },
    address: "3021 Lőrinci, Heredi ut 050/18, Hungary",
    tel: "+36-20-213-3255",
    fax: "+36-37-999-622",
    lng: 19.6786,
    lat: 47.7378,
    type: "plant",
    country: "Hungary",
  },
];

const HQ: [number, number] = [126.9792, 37.2464];

const ARCS = FACTORIES.filter((f) => f.country !== "Korea").map((f) => ({
  id: f.id,
  from: HQ,
  to: [f.lng, f.lat] as [number, number],
}));

const KOREA_CLUSTER_LABEL: Record<Lang, string> = {
  ko: "한국 HQ · 수원/안성 (3)",
  en: "Korea HQ (3 Sites)",
  zh: "韩国总部 · 水原/安城 (3)",
  ja: "韓国本社 · 水原/安城 (3)",
};

const LIGHT_STYLE =
  "https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json";

function GlobeController({
  activeFactoryId,
  resetTrigger,
  onZoomChange,
}: {
  activeFactoryId: string | null;
  resetTrigger: number;
  onZoomChange: (zoom: number) => void;
}) {
  const { map, isLoaded } = useMap();

  // Track zoom level so nearby Korean facilities reveal individual labels cleanly when zoomed in
  useEffect(() => {
    if (!map || !isLoaded) return;
    const handleZoom = () => onZoomChange(map.getZoom());
    handleZoom();
    map.on("zoom", handleZoom);
    return () => {
      map.off("zoom", handleZoom);
    };
  }, [map, isLoaded, onZoomChange]);

  // Fly to selected factory when clicked from list or chips
  useEffect(() => {
    if (!map || !isLoaded || !activeFactoryId) return;
    const target = FACTORIES.find((f) => f.id === activeFactoryId);
    if (!target) return;

    const targetZoom =
      target.id === "suwon-hq" || target.id === "suwon-mold"
        ? 11.5
        : target.id === "anseong"
          ? 8.8
          : 4.2;

    map.flyTo({
      center: [target.lng, target.lat],
      zoom: targetZoom,
      duration: 1100,
      essential: true,
    });
  }, [map, isLoaded, activeFactoryId]);

  // Reset to global overview
  useEffect(() => {
    if (!map || !isLoaded || resetTrigger === 0) return;
    map.flyTo({
      center: [95, 28],
      zoom: 1.35,
      duration: 1000,
      essential: true,
    });
  }, [map, isLoaded, resetTrigger]);

  // Gentle auto-rotate only when no specific factory is locked open
  useEffect(() => {
    if (!map || !isLoaded) return;

    let animId: number;
    let userInteracting = false;
    let resumeTimer: ReturnType<typeof setTimeout>;

    const animate = () => {
      if (!userInteracting && !activeFactoryId) {
        const { lng, lat } = map.getCenter();
        map.setCenter([lng + 0.08, lat]);
      }
      animId = requestAnimationFrame(animate);
    };

    const onInteractStart = () => {
      userInteracting = true;
      clearTimeout(resumeTimer);
    };
    const onInteractEnd = () => {
      resumeTimer = setTimeout(() => {
        userInteracting = false;
      }, 2500);
    };

    map.on("mousedown", onInteractStart);
    map.on("touchstart", onInteractStart);
    map.on("mouseup", onInteractEnd);
    map.on("touchend", onInteractEnd);

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(resumeTimer);
      map.off("mousedown", onInteractStart);
      map.off("touchstart", onInteractStart);
      map.off("mouseup", onInteractEnd);
      map.off("touchend", onInteractEnd);
    };
  }, [map, isLoaded, activeFactoryId]);

  return null;
}

export function FactoryGlobeMap({
  mapHint,
  lang = "ko",
  selectedFactoryId,
  onSelectFactory,
}: {
  mapHint?: string;
  lang?: Lang;
  selectedFactoryId?: string | null;
  onSelectFactory?: (id: string | null) => void;
}) {
  const [internalActive, setInternalActive] = useState<string | null>(null);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [mapZoom, setMapZoom] = useState(1.35);

  const activeFactory =
    selectedFactoryId !== undefined ? selectedFactoryId : internalActive;

  const setActiveFactory = (id: string | null) => {
    if (onSelectFactory) {
      onSelectFactory(id);
    } else {
      setInternalActive(id);
    }
  };

  return (
    <div className="w-full">
      {/* Globe Viewport */}
      <div className="relative h-[420px] sm:h-[520px] w-full overflow-hidden bg-[#f7f7f7]">
        {/* Top-left live indicator + Reset */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto bg-white/95 border border-[#eeeeee] px-3 py-1.5 flex items-center gap-2 text-[12px] font-semibold text-black">
            <span className="w-2 h-2 rounded-full bg-brand shrink-0" />
            <span>
              {lang === "ko"
                ? `글로벌 8개 거점 표시 (${FACTORIES.length} Sites)`
                : `All ${FACTORIES.length} Global Facilities`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveFactory(null);
              setResetTrigger((n) => n + 1);
            }}
            className="pointer-events-auto bg-white/95 hover:bg-brand hover:text-white border border-[#eeeeee] px-3 py-1.5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-black transition-colors"
          >
            <RotateCcw className="size-3.5" />
            <span>{lang === "ko" ? "전체 지구본" : "Reset"}</span>
          </button>
        </div>

        <Map
          center={[95, 28]}
          zoom={1.35}
          projection={{ type: "globe" }}
          theme="light"
          styles={{ light: LIGHT_STYLE }}
          renderWorldCopies={false}
        >
          <GlobeController
            activeFactoryId={activeFactory}
            resetTrigger={resetTrigger}
            onZoomChange={setMapZoom}
          />

          <MapArc
            data={ARCS}
            curvature={0.25}
            paint={{
              "line-color": "#E51923",
              "line-width": 1.6,
              "line-opacity": 0.65,
              "line-dasharray": [3, 3],
            }}
            interactive={false}
          />

          {FACTORIES.map((factory) => {
            const isSelected = activeFactory === factory.id;
            const isKoreaSecondary =
              factory.id === "suwon-mold" || factory.id === "anseong";
            const showIndividualKorea = mapZoom >= 6.5;

            // Hide secondary Korea badges at global zoom so labels don't pile up on the peninsula,
            // while keeping all 3 sites at their exact true coordinates.
            const showLabel =
              isSelected || !isKoreaSecondary || showIndividualKorea;

            const badgeText =
              factory.id === "suwon-hq" && !showIndividualKorea && !isSelected
                ? KOREA_CLUSTER_LABEL[lang]
                : factory.shortLabel[lang];

            // Offset HQ label slightly above when zoomed in closely so Suwon HQ and Suwon Mold don't overlap
            const labelPositionClass =
              factory.id === "suwon-hq" && showIndividualKorea
                ? "bottom-full mb-1.5"
                : "top-full mt-1.5";

            return (
              <MapMarker
                key={factory.id}
                longitude={factory.lng}
                latitude={factory.lat}
                anchor="center"
                onClick={() =>
                  setActiveFactory(isSelected ? null : factory.id)
                }
              >
                <MarkerContent>
                  <div className="relative flex items-center justify-center cursor-pointer select-none group">
                    <div
                      className={`rounded-full border-2 border-white transition-transform ${
                        isSelected
                          ? "w-4 h-4 bg-black scale-125 shadow-[0_0_12px_rgba(223,7,35,0.8)]"
                          : factory.type === "hq"
                            ? "w-4 h-4 bg-brand shadow-[0_0_10px_rgba(223,7,35,0.7)]"
                            : "w-3 h-3 bg-brand shadow-[0_0_8px_rgba(223,7,35,0.55)] group-hover:scale-125"
                      }`}
                    />
                    {showLabel && (
                      <span
                        className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 ${labelPositionClass} px-1.5 py-[2px] border text-[10px] font-semibold whitespace-nowrap leading-tight shadow-sm transition-colors ${
                          isSelected
                            ? "bg-brand text-white border-brand z-20"
                            : "bg-white/95 text-black border-[#dddddd] group-hover:border-brand z-10"
                        }`}
                      >
                        {badgeText}
                      </span>
                    )}
                  </div>
                </MarkerContent>

                {isSelected && (
                  <MarkerPopup closeButton offset={24}>
                    <div className="min-w-[230px] max-w-[270px] space-y-2.5 bg-white p-4 border border-[#eeeeee] border-t-2 border-t-brand shadow-xl">
                      <div className="flex items-start gap-2">
                        <Building2 className="mt-0.5 size-4 shrink-0 text-brand" />
                        <div className="min-w-0">
                          <p className="text-[13px] font-bold leading-tight text-black">
                            {factory.localName[lang]}
                          </p>
                          <p className="text-[11px] text-[#999999] mt-0.5">
                            {factory.name}
                          </p>
                          <p className="text-[11px] font-semibold text-brand mt-1 leading-snug">
                            {factory.capability[lang]}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#999999]" />
                        <p className="text-[11px] leading-relaxed text-[#555555]">
                          {factory.address}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="size-3.5 shrink-0 text-[#999999]" />
                        <p className="text-[11px] font-medium text-black">
                          {factory.tel}
                        </p>
                      </div>
                    </div>
                  </MarkerPopup>
                )}
              </MapMarker>
            );
          })}

          <MapControls position="bottom-right" showZoom showCompass />
        </Map>
      </div>

      {/* All 8 Facilities Quick-Jump Selector Bar */}
      <div className="mt-3 pt-3 border-t border-[#eeeeee] flex flex-wrap items-center gap-1.5">
        {FACTORIES.map((f, idx) => {
          const active = activeFactory === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFactory(active ? null : f.id)}
              className={`px-2.5 py-1.5 text-[12px] font-semibold border transition-colors ${
                active
                  ? "bg-brand text-white border-brand"
                  : "bg-white text-black border-[#eeeeee] hover:border-black"
              }`}
            >
              <span className="mr-1 opacity-60 tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              {f.shortLabel[lang]}
            </button>
          );
        })}
      </div>

      {mapHint && (
        <p className="mt-2 text-[12px] text-[#999999] break-keep">{mapHint}</p>
      )}
    </div>
  );
}
