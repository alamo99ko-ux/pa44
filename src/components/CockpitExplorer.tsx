import React, {useState} from 'react';
import {LOCALIZED_COCKPIT_HOTSPOTS} from '../data/equipmentTranslations';
import {Language, UI_TRANSLATIONS} from '../data/translations';

interface CockpitExplorerProps {
  lang: Language;
}

export const CockpitExplorer: React.FC<CockpitExplorerProps> = ({lang}) => {
  const [selectedId, setSelectedId] = useState<string>(LOCALIZED_COCKPIT_HOTSPOTS[1].id);
  const [imgError, setImgError] = useState<boolean>(false);

  const t = UI_TRANSLATIONS[lang].avionics.explorer;
  const activeHotspot =
    LOCALIZED_COCKPIT_HOTSPOTS.find((item) => item.id === selectedId) ?? LOCALIZED_COCKPIT_HOTSPOTS[0];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 relative bg-slate-900 flex items-center justify-center min-h-[260px]">
          {!imgError ? (
            <div className="relative w-full h-full">
              <img
                src="/assets/brochure/img_1.jpg"
                alt={t.figCaption}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover block"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />

              {LOCALIZED_COCKPIT_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    aria-label={`${spot.num}. ${spot.title}`}
                    aria-pressed={isSelected}
                    style={{left: `${spot.xPercent}%`, top: `${spot.yPercent}%`}}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-sky-600 text-white ring-4 ring-white/90 scale-110 shadow-md z-20'
                        : 'bg-slate-900/85 text-white border border-white/70 hover:bg-sky-700 hover:scale-105 z-10'
                    }`}
                  >
                    {spot.num}
                  </button>
                );
              })}

              <div className="absolute left-4 bottom-3 right-4 flex items-center justify-between text-[11px] text-slate-200 pointer-events-none">
                <span>{t.figCaption}</span>
                <span className="hidden sm:inline font-mono text-slate-300">{t.clickHint}</span>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-300">
              <p className="text-sm font-medium text-white">{t.fallbackTitle}</p>
              <p className="text-xs text-slate-400 mt-1">{t.fallbackDesc}</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 pb-3 border-b border-slate-200">
              <span>{t.selectLabel}</span>
              <span className="font-mono text-slate-700">{activeHotspot.brochureRef[lang]}</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2 mt-4">
              {LOCALIZED_COCKPIT_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`px-2.5 py-2 rounded-md text-xs font-medium text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                      isSelected
                        ? 'bg-sky-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-mono mr-1.5">{spot.num}.</span>
                    <span>{spot.id.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-5 border-t border-slate-200">
              <div className="text-xs font-mono text-sky-800">
                {t.itemPrefix} {activeHotspot.num} · {activeHotspot.subtitle[lang]}
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mt-1">{activeHotspot.title}</h4>
              <p className="text-sm text-slate-700 leading-relaxed mt-2.5">
                {activeHotspot.detail[lang]}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>{t.sourceCaption}</span>
            <button
              type="button"
              onClick={() => {
                const idx = LOCALIZED_COCKPIT_HOTSPOTS.findIndex((h) => h.id === activeHotspot.id);
                const next = LOCALIZED_COCKPIT_HOTSPOTS[(idx + 1) % LOCALIZED_COCKPIT_HOTSPOTS.length];
                setSelectedId(next.id);
              }}
              className="font-medium text-sky-700 hover:text-sky-900 cursor-pointer whitespace-nowrap"
            >
              {t.nextBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
