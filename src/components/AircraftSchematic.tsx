import React from 'react';
import {Language, UI_TRANSLATIONS, UnitSystem} from '../data/translations';

interface AircraftSchematicProps {
  unitSystem: UnitSystem;
  lang: Language;
}

export const AircraftSchematic: React.FC<AircraftSchematicProps> = ({unitSystem, lang}) => {
  const t = UI_TRANSLATIONS[lang].schematic;

  const wingspanLabel =
    unitSystem === 'metric'
      ? '11.8 m'
      : unitSystem === 'imperial'
        ? '38.6 ft'
        : '38.6 ft (11.8 m)';
  const lengthLabel =
    unitSystem === 'metric'
      ? '8.4 m'
      : unitSystem === 'imperial'
        ? '27.6 ft'
        : '27.6 ft (8.4 m)';
  const heightLabel =
    unitSystem === 'metric'
      ? '2.6 m'
      : unitSystem === 'imperial'
        ? '8.5 ft'
        : '8.5 ft (2.6 m)';

  return (
    <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-semibold text-white">{t.title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t.subtitle}</p>
        </div>
        <span className="text-xs font-mono text-sky-400 tabular-nums">PA-44-180 ARCHITECTURE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-5">
        {/* Top Planform View */}
        <div className="flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>{t.topView}</span>
            <span className="font-mono tabular-nums text-slate-200">
              {t.wingspanPrefix} {wingspanLabel}
            </span>
          </div>
          <svg
            viewBox="0 0 420 290"
            className="w-full max-w-[380px] h-auto"
            role="img"
            aria-label={t.topView}
          >
            <line x1="210" y1="12" x2="210" y2="278" stroke="#1e293b" strokeDasharray="4 4" />
            <line x1="16" y1="138" x2="404" y2="138" stroke="#1e293b" strokeDasharray="4 4" />

            <line x1="22" y1="24" x2="398" y2="24" stroke="#38bdf8" strokeWidth="1" />
            <line x1="22" y1="18" x2="22" y2="30" stroke="#38bdf8" strokeWidth="1" />
            <line x1="398" y1="18" x2="398" y2="30" stroke="#38bdf8" strokeWidth="1" />
            <rect x="148" y="13" width="124" height="20" rx="3" fill="#0f172a" />
            <text
              x="210"
              y="27"
              textAnchor="middle"
              fill="#7dd3fc"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {wingspanLabel}
            </text>

            <path
              d="M22 140 L185 112 L235 112 L398 140 L398 154 L235 168 L185 168 L22 154 Z"
              fill="#1e293b"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />

            <path
              d="M72 136 L132 126 L132 154 L72 151 Z"
              fill="#0284c7"
              fillOpacity="0.28"
              stroke="#38bdf8"
              strokeWidth="0.9"
            />
            <path
              d="M348 136 L288 126 L288 154 L348 151 Z"
              fill="#0284c7"
              fillOpacity="0.28"
              stroke="#38bdf8"
              strokeWidth="0.9"
            />

            <rect x="136" y="90" width="24" height="74" rx="8" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
            <line x1="126" y1="88" x2="170" y2="88" stroke="#f8fafc" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M132 75 C140 67, 156 67, 164 75" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <polygon points="164,75 158,74 162,69" fill="#38bdf8" />
            <text x="148" y="61" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
              {t.cwLabel}
            </text>

            <rect x="260" y="90" width="24" height="74" rx="8" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
            <line x1="250" y1="88" x2="294" y2="88" stroke="#f8fafc" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M288 75 C280 67, 264 67, 256 75" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <polygon points="256,75 262,74 258,69" fill="#38bdf8" />
            <text x="272" y="61" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
              {t.ccwLabel}
            </text>

            <path
              d="M210 56 C224 56, 230 84, 230 116 L227 210 L216 258 L204 258 L193 210 L190 116 C190 84, 196 56, 210 56 Z"
              fill="#334155"
              stroke="#e2e8f0"
              strokeWidth="1.6"
            />
            <path d="M196 105 C203 95, 217 95, 224 105 L221 116 L199 116 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1" />

            <path
              d="M152 246 L268 246 L264 264 L156 264 Z"
              fill="#1e293b"
              stroke="#cbd5e1"
              strokeWidth="1.4"
            />

            <text x="102" y="171" textAnchor="middle" fill="#7dd3fc" fontSize="9">
              {t.fuelTankLabel}
            </text>
            <text x="318" y="171" textAnchor="middle" fill="#7dd3fc" fontSize="9">
              {t.fuelTankLabel}
            </text>
          </svg>
        </div>

        {/* Side Elevation View */}
        <div className="flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>{t.sideView}</span>
            <span className="font-mono tabular-nums text-slate-200">
              {t.lengthPrefix} {lengthLabel} · {t.heightPrefix} {heightLabel}
            </span>
          </div>
          <svg
            viewBox="0 0 420 290"
            className="w-full max-w-[380px] h-auto"
            role="img"
            aria-label={t.sideView}
          >
            <line x1="20" y1="226" x2="395" y2="226" stroke="#334155" strokeWidth="1.2" />

            <line x1="56" y1="256" x2="365" y2="256" stroke="#38bdf8" strokeWidth="1" />
            <line x1="56" y1="250" x2="56" y2="262" stroke="#38bdf8" strokeWidth="1" />
            <line x1="365" y1="250" x2="365" y2="262" stroke="#38bdf8" strokeWidth="1" />
            <rect x="148" y="245" width="124" height="20" rx="3" fill="#0f172a" />
            <text
              x="210"
              y="259"
              textAnchor="middle"
              fill="#7dd3fc"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {lengthLabel}
            </text>

            <line x1="382" y1="68" x2="382" y2="226" stroke="#38bdf8" strokeWidth="1" />
            <line x1="376" y1="68" x2="388" y2="68" stroke="#38bdf8" strokeWidth="1" />
            <line x1="376" y1="226" x2="388" y2="226" stroke="#38bdf8" strokeWidth="1" />
            <text
              x="373"
              y="144"
              textAnchor="end"
              fill="#7dd3fc"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {heightLabel}
            </text>

            <path
              d="M56 172 C56 156, 82 150, 114 146 L142 122 L208 122 L248 144 L344 152 L352 172 L248 188 L114 190 C78 190, 56 184, 56 172 Z"
              fill="#334155"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />

            <path d="M122 145 L146 127 L174 127 L174 145 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
            <rect x="180" y="128" width="24" height="17" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
            <path d="M210 128 L234 145 L210 145 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1" />

            <path
              d="M316 150 L346 72 L365 72 L352 162 Z"
              fill="#1e293b"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
            <rect x="330" y="66" width="42" height="9" rx="3" fill="#0284c7" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="316" y="60" textAnchor="end" fill="#7dd3fc" fontSize="9.5">
              {t.tTailLabel}
            </text>

            <rect x="116" y="158" width="66" height="22" rx="6" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="112" y1="138" x2="112" y2="196" stroke="#f8fafc" strokeWidth="2.2" strokeLinecap="round" />

            <line x1="92" y1="188" x2="88" y2="218" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="88" cy="219" r="7" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="192" y1="188" x2="195" y2="217" stroke="#94a3b8" strokeWidth="2.2" />
            <circle cx="195" cy="218" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
        {t.cards.map((card) => (
          <div key={card.title}>
            <span className="text-slate-400 block">{card.title}</span>
            <span className="font-medium text-white">{card.desc}</span>
          </div>
        ))}
        <div>
          <span className="text-slate-400 block">{t.dimSummaryLabel}</span>
          <span className="font-mono tabular-nums text-sky-300">
            {wingspanLabel} · {lengthLabel} · {heightLabel}
          </span>
        </div>
      </div>
    </div>
  );
};
