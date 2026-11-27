import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {ArrowDown, Download, FileText, Globe, Search} from 'lucide-react';
import {Language, UI_TRANSLATIONS, UnitSystem} from './data/translations';
import {
  EquipmentGroup,
  LOCALIZED_EQUIPMENT_ITEMS,
  LOCALIZED_SPEC_ROWS,
  LOCALIZED_V_SPEEDS,
} from './data/equipmentTranslations';
import {AircraftSchematic} from './components/AircraftSchematic';
import {PayloadCalculator} from './components/PayloadCalculator';
import {CockpitExplorer} from './components/CockpitExplorer';
import {ReturnDock, SectionReturnBar} from './components/ReturnDock';
import {BrochureModal} from './components/BrochureModal';

const PDF_PATH = '/assets/aistudio/PA-44_Piper_Seminole__Brochure_4a72af25.pdf';

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('both');
  const [equipmentFilter, setEquipmentFilter] = useState<'all' | EquipmentGroup>('all');
  const [equipmentQuery, setEquipmentQuery] = useState<string>('');
  const [activeSectionId, setActiveSectionId] = useState<string>('overview');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [returnStack, setReturnStack] = useState<number[]>([]);
  const [brochureOpen, setBrochureOpen] = useState<boolean>(false);
  const [heroImgErr, setHeroImgErr] = useState<boolean>(false);
  const [cabinImgErr, setCabinImgErr] = useState<boolean>(false);

  const isProgrammaticScroll = useRef<boolean>(false);
  const t = UI_TRANSLATIONS[lang];

  // Sync document title & html lang attribute
  useEffect(() => {
    document.title = t.metaTitle;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  }, [lang, t.metaTitle]);

  const scrollToY = useCallback((y: number) => {
    isProgrammaticScroll.current = true;
    window.scrollTo({top: y, behavior: 'smooth'});
    window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 600);
  }, []);

  const jumpToElement = useCallback(
    (elementId: string, recordCurrentSpot = true) => {
      const target = document.getElementById(elementId);
      if (!target) return;

      if (recordCurrentSpot && window.scrollY > 120) {
        const currentY = Math.round(window.scrollY);
        setReturnStack((prev) => {
          const last = prev[prev.length - 1];
          if (last !== undefined && Math.abs(last - currentY) < 80) return prev;
          return [...prev.slice(-4), currentY];
        });
      }

      const headerOffset = 76;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      scrollToY(Math.max(0, top));
    },
    [scrollToY]
  );

  const handleReturnToToc = useCallback(() => {
    jumpToElement('toc', true);
  }, [jumpToElement]);

  const handleReturnToTop = useCallback(() => {
    if (window.scrollY > 240) {
      const currentY = Math.round(window.scrollY);
      setReturnStack((prev) => [...prev.slice(-4), currentY]);
    }
    scrollToY(0);
  }, [scrollToY]);

  const handleReturnToPrevious = useCallback(() => {
    setReturnStack((prev) => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      const lastY = next.pop()!;
      scrollToY(lastY);
      return next;
    });
  }, [scrollToY]);

  useEffect(() => {
    const chapters = UI_TRANSLATIONS[lang].chapters;
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const offset = window.scrollY + 140;
      let current = chapters[0].id;
      for (const chap of chapters) {
        const el = document.getElementById(chap.id);
        if (el && el.offsetTop <= offset) {
          current = chap.id;
        }
      }
      setActiveSectionId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lang]);

  const filteredEquipment = useMemo(() => {
    const q = equipmentQuery.trim().toLowerCase();
    return LOCALIZED_EQUIPMENT_ITEMS.filter((item) => {
      const matchesGroup = equipmentFilter === 'all' || item.group === equipmentFilter;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.name[lang].toLowerCase().includes(q) ||
        item.description[lang].toLowerCase().includes(q) ||
        item.tag[lang].toLowerCase().includes(q)
      );
    });
  }, [equipmentFilter, equipmentQuery, lang]);

  const counts = useMemo(
    () => ({
      all: LOCALIZED_EQUIPMENT_ITEMS.length,
      standard: LOCALIZED_EQUIPMENT_ITEMS.filter((i) => i.group === 'standard').length,
      avionics: LOCALIZED_EQUIPMENT_ITEMS.filter((i) => i.group === 'avionics').length,
      additional: LOCALIZED_EQUIPMENT_ITEMS.filter((i) => i.group === 'additional').length,
    }),
    []
  );

  const formatDual = (imperial: string, metric: string) => {
    if (unitSystem === 'imperial') return imperial;
    if (unitSystem === 'metric') return metric;
    return `${imperial} · ${metric}`;
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleReturnToTop();
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {t.brandName}
          </a>

          <nav
            aria-label={t.navAriaLabel}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {t.chapters.slice(0, 5).map((chap) => {
              const isActive = activeSectionId === chap.id;
              return (
                <a
                  key={chap.id}
                  href={`#${chap.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToElement(chap.id);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-slate-900 border-sky-700'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {chap.shortTitle}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setBrochureOpen(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.headerCta}
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-slate-100">
          <div
            className="h-full bg-sky-700 transition-[width] duration-100"
            style={{width: `${scrollProgress}%`}}
          />
        </div>
      </header>

      <main>
        {/* Prominent Large Trilingual Language Tab Bar */}
        <section
          aria-label={t.langSelector.heading}
          className="bg-slate-950 text-white border-b border-slate-800"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-300">
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.langSelector.heading}</span>
              </div>
              <p className="text-xs text-slate-400">{t.langSelector.helper}</p>
            </div>

            <div
              role="tablist"
              aria-label="Language Selector"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3"
            >
              {t.langSelector.tabs.map((tab) => {
                const isSelected = lang === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setLang(tab.id)}
                    className={`w-full px-5 py-4 sm:px-6 sm:py-4.5 rounded-xl border text-left transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-sky-700 border-sky-400 text-white shadow-lg ring-2 ring-sky-400/50'
                        : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap truncate">
                        {tab.label}
                      </div>
                      <div
                        className={`text-xs mt-0.5 whitespace-nowrap truncate ${
                          isSelected ? 'text-sky-100' : 'text-slate-400'
                        }`}
                      >
                        {tab.desc}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-sm sm:text-base font-bold px-2.5 py-1 rounded-md shrink-0 ${
                        isSelected
                          ? 'bg-white text-sky-900'
                          : 'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {tab.nativeCode}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="bg-slate-900 text-white border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span>{t.hero.kicker[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.hero.kicker[1]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.hero.kicker[2]}</span>
                  </div>

                  <h1 className="mt-4 text-[clamp(1.85rem,3.5vw,2.95rem)] font-bold tracking-tight leading-[1.22] text-white text-balance">
                    {t.hero.title}
                  </h1>

                  <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {t.hero.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => jumpToElement('toc', false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-600 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.hero.primaryBtn}</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrochureOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>{t.hero.secondaryBtn}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <div className="relative flex-1 min-h-[240px] rounded-lg overflow-hidden border border-slate-700 bg-slate-800">
                  {!heroImgErr ? (
                    <img
                      src="/assets/brochure/img_1.jpg"
                      alt={t.hero.figCaption}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgErr(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-slate-400 text-sm">
                      Garmin G1000 NXi Flight Deck
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />
                  <div className="absolute left-3.5 right-3.5 bottom-3 flex items-center justify-between text-xs text-slate-200">
                    <span>{t.hero.figCaption}</span>
                    <span className="font-mono text-slate-300">{t.hero.tailNumber}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Key Performance Strip */}
            <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {t.metrics.map((kpi) => (
                <div key={kpi.id} className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-4">
                  <div className="text-xs text-slate-400">
                    {kpi.label} · <span className="text-slate-500">{kpi.subLabel}</span>
                  </div>
                  <div className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">
                    {unitSystem === 'metric' ? kpi.metric : kpi.imperial}
                  </div>
                  <div className="mt-0.5 text-xs font-mono tabular-nums text-sky-300">
                    {unitSystem === 'both' ? kpi.metric : kpi.note}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Editorial Index (TOC) & Unit Toggle Bar */}
        <section id="toc" className="bg-white border-b border-slate-200 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t.toc.heading}</h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.toc.subheading}</p>
              </div>

              <div
                role="group"
                aria-label={t.toc.unitAriaLabel}
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {t.toc.unitOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setUnitSystem(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      unitSystem === opt.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
              {t.chapters.map((chap) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => jumpToElement(chap.id, false)}
                  className="group text-left p-4 rounded-lg border border-slate-200 hover:border-sky-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-sky-800">{chap.num}</span>
                    <span className="text-xs text-slate-400 group-hover:text-sky-700 transition-colors">
                      {t.toc.jumpHint}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-slate-900">{chap.title}</div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{chap.summary}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 divide-y divide-slate-200">
          {/* Chapter 01 */}
          <section id="overview" className="py-12 sm:py-16 scroll-mt-16">
            <div className="max-w-3xl">
              <span className="text-xs font-mono text-sky-800">{t.overview.kicker}</span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                {t.overview.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{t.overview.subtitle}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-slate-700 leading-relaxed">
                <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-slate-900 first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
                  {t.overview.para1}
                </p>
                <p>
                  {t.overview.para2Prefix}
                  <strong className="font-semibold text-slate-900">{t.overview.para2Bold}</strong>
                  {t.overview.para2Suffix}
                </p>

                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <h3 className="text-base font-semibold text-slate-900">{t.overview.boxTitle}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {t.overview.boxParaPrefix}
                    <strong className="font-semibold text-slate-900">
                      {t.overview.boxParaBold}
                    </strong>
                    {t.overview.boxParaSuffix}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    {!cabinImgErr ? (
                      <img
                        src="/assets/brochure/img_0.jpg"
                        alt={t.overview.cabinFigTitle}
                        referrerPolicy="no-referrer"
                        onError={() => setCabinImgErr(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-slate-500">
                        {t.overview.cabinFallback}
                      </div>
                    )}
                  </div>
                  <figcaption className="p-4 text-xs text-slate-600 leading-relaxed border-t border-slate-200">
                    <span className="font-semibold text-slate-900 block mb-1">
                      {t.overview.cabinFigTitle}
                    </span>
                    {t.overview.cabinFigDesc}
                  </figcaption>
                </figure>

                <div className="bg-slate-100 rounded-xl border border-slate-200 p-4 text-xs text-slate-700 space-y-2">
                  <div className="font-semibold text-slate-900">{t.overview.highlightsTitle}</div>
                  <ul className="space-y-1.5 list-disc list-inside">
                    {t.overview.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <AircraftSchematic unitSystem={unitSystem} lang={lang} />
            </div>

            <SectionReturnBar
              lang={lang}
              onReturnToToc={handleReturnToToc}
              onReturnToTop={handleReturnToTop}
              nextSectionId="specs"
              nextSectionLabel={t.chapters[1].title}
              onJumpToSection={(id) => jumpToElement(id)}
            />
          </section>

          {/* Chapter 02 */}
          <section id="specs" className="py-12 sm:py-16 scroll-mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-sky-800">{t.specs.kicker}</span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  {t.specs.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{t.specs.subtitle}</p>
              </div>
            </div>

            <div className="mt-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.specs.headers.category}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.specs.headers.item}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.specs.headers.value}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5">{t.specs.headers.note}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {LOCALIZED_SPEC_ROWS.map((row) => (
                      <tr key={row.itemEn} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 sm:px-5 text-xs font-medium text-slate-500 whitespace-nowrap">
                          {row.category[lang]}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5">
                          <div className="font-semibold text-slate-900">{row.itemTitle[lang]}</div>
                          {lang !== 'en' && (
                            <div className="text-xs text-slate-500">{row.itemEn}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 font-mono text-xs sm:text-sm tabular-nums text-sky-900 font-semibold whitespace-nowrap">
                          {formatDual(row.imperial[lang], row.metric[lang])}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm text-slate-600">
                          {row.supplement[lang]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8">
              <PayloadCalculator unitSystem={unitSystem} lang={lang} />
            </div>

            <SectionReturnBar
              lang={lang}
              onReturnToToc={handleReturnToToc}
              onReturnToTop={handleReturnToTop}
              nextSectionId="avionics"
              nextSectionLabel={t.chapters[2].title}
              onJumpToSection={(id) => jumpToElement(id)}
            />
          </section>

          {/* Chapter 03 */}
          <section id="avionics" className="py-12 sm:py-16 scroll-mt-16">
            <div className="max-w-3xl">
              <span className="text-xs font-mono text-sky-800">{t.avionics.kicker}</span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {t.avionics.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.avionics.subtitle}</p>
            </div>

            <div className="mt-8">
              <CockpitExplorer lang={lang} />
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {t.avionics.cards.map((card) => (
                <div key={card.title} className="bg-white rounded-lg border border-slate-200 p-4">
                  <h3 className="text-sm font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <SectionReturnBar
              lang={lang}
              onReturnToToc={handleReturnToToc}
              onReturnToTop={handleReturnToTop}
              nextSectionId="equipment"
              nextSectionLabel={t.chapters[3].title}
              onJumpToSection={(id) => jumpToElement(id)}
            />
          </section>

          {/* Chapter 04 */}
          <section id="equipment" className="py-12 sm:py-16 scroll-mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-mono text-sky-800">{t.equipment.kicker}</span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  {t.equipment.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{t.equipment.subtitle}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
              <div
                role="tablist"
                aria-label={t.equipment.filterAriaLabel}
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {(
                  [
                    {id: 'all', label: `${t.equipment.tabs.all} (${counts.all})`},
                    {id: 'standard', label: `${t.equipment.tabs.standard} (${counts.standard})`},
                    {id: 'avionics', label: `${t.equipment.tabs.avionics} (${counts.avionics})`},
                    {id: 'additional', label: `${t.equipment.tabs.additional} (${counts.additional})`},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={equipmentFilter === tab.id}
                    onClick={() => setEquipmentFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      equipmentFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={equipmentQuery}
                  onChange={(e) => setEquipmentQuery(e.target.value)}
                  placeholder={t.equipment.searchPlaceholder}
                  aria-label={t.equipment.searchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-700 focus:bg-white"
                />
              </div>
            </div>

            {filteredEquipment.length === 0 ? (
              <div className="mt-6 bg-white rounded-xl border border-slate-200 p-10 text-center">
                <p className="text-sm font-medium text-slate-900">{t.equipment.emptyTitle}</p>
                <p className="text-xs text-slate-500 mt-1">{t.equipment.emptyDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    setEquipmentFilter('all');
                    setEquipmentQuery('');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 cursor-pointer"
                >
                  {t.equipment.resetFilterBtn}
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredEquipment.map((item) => {
                  const groupLabel = t.equipment.groupLabels[item.group];
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg border border-slate-200 p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span>
                            {groupLabel} · {item.tag[lang]}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            {item.id.toUpperCase()}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-sm font-semibold text-slate-900">
                          {item.name[lang]}
                        </h3>
                        {lang !== 'en' && (
                          <div className="text-xs font-mono text-sky-800 mt-0.5">{item.nameEn}</div>
                        )}
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.description[lang]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="mt-4 text-xs text-slate-500">{t.equipment.footnote}</p>

            <SectionReturnBar
              lang={lang}
              onReturnToToc={handleReturnToToc}
              onReturnToTop={handleReturnToTop}
              nextSectionId="operations"
              nextSectionLabel={t.chapters[4].title}
              onJumpToSection={(id) => jumpToElement(id)}
            />
          </section>

          {/* Chapter 05 */}
          <section id="operations" className="py-12 sm:py-16 scroll-mt-16">
            <div className="max-w-3xl">
              <span className="text-xs font-mono text-sky-800">{t.operations.kicker}</span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {t.operations.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.operations.subtitle}</p>
            </div>

            <div className="mt-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.operations.headers.code}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.operations.headers.name}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.operations.headers.speed}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                        {t.operations.headers.source}
                      </th>
                      <th className="py-3.5 px-4 sm:px-5">{t.operations.headers.meaning}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {LOCALIZED_V_SPEEDS.map((v) => (
                      <tr key={v.code} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 sm:px-5 font-mono font-semibold text-sky-900 whitespace-nowrap">
                          {v.code}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 font-medium text-slate-900 whitespace-nowrap">
                          {v.name[lang]}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 font-mono text-xs sm:text-sm tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                          {v.value[lang]}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-xs text-slate-500 whitespace-nowrap">
                          {v.source === 'cockpit'
                            ? t.operations.sources.cockpit
                            : t.operations.sources.poh}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm text-slate-600">
                          {v.note[lang]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {t.operations.cards.map((card) => (
                <div key={card.kicker} className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="text-xs font-mono text-sky-800">{card.kicker}</div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <SectionReturnBar
              lang={lang}
              onReturnToToc={handleReturnToToc}
              onReturnToTop={handleReturnToTop}
              nextSectionId="archive"
              nextSectionLabel={t.chapters[5].title}
              onJumpToSection={(id) => jumpToElement(id)}
            />
          </section>

          {/* Chapter 06 */}
          <section id="archive" className="py-12 sm:py-16 scroll-mt-16">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8">
                  <span className="text-xs font-mono text-sky-800">{t.archive.kicker}</span>
                  <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900">
                    {t.archive.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{t.archive.desc}</p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setBrochureOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    {t.archive.previewBtn}
                  </button>
                  <a
                    href={PDF_PATH}
                    download="PA-44_Piper_Seminole_Brochure.pdf"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    {t.archive.downloadBtn}
                  </a>
                </div>
              </div>

              <SectionReturnBar
                lang={lang}
                onReturnToToc={handleReturnToToc}
                onReturnToTop={handleReturnToTop}
              />
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-semibold text-slate-200">{t.footer.title}</div>
            <p className="mt-1 text-slate-400">{t.footer.disclaimer}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleReturnToToc}
              className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              {t.footer.backToToc}
            </button>
            <button
              type="button"
              onClick={handleReturnToTop}
              className="text-sky-300 hover:text-sky-200 underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              {t.footer.backToTop}
            </button>
          </div>
        </div>
      </footer>

      <ReturnDock
        lang={lang}
        onChangeLang={setLang}
        activeSectionId={activeSectionId}
        hasReturnPoint={returnStack.length > 0}
        onReturnToPrevious={handleReturnToPrevious}
        onJumpToToc={handleReturnToToc}
        onJumpToTop={handleReturnToTop}
        onJumpToSection={(id) => jumpToElement(id)}
      />

      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} lang={lang} />
    </div>
  );
}
