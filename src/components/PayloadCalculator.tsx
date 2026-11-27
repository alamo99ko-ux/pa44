import React, {useState} from 'react';
import {AlertTriangle, CheckCircle2, RotateCcw} from 'lucide-react';
import {Language, UI_TRANSLATIONS, UnitSystem} from '../data/translations';

interface PayloadCalculatorProps {
  unitSystem: UnitSystem;
  lang: Language;
}

const EMPTY_WEIGHT_LB = 2354;
const MAX_RAMP_LB = 3816;
const MAX_TAKEOFF_LB = 3800;
const MAX_FUEL_GAL = 108;
const LB_PER_GAL = 6.0;
const KG_PER_LB = 0.453592;
const L_PER_GAL = 3.78541;
const MAX_RANGE_NM = 940;
const MAX_CRUISE_KTAS = 162;

export const PayloadCalculator: React.FC<PayloadCalculatorProps> = ({unitSystem, lang}) => {
  const t = UI_TRANSLATIONS[lang].calculator;

  const [frontCrewLb, setFrontCrewLb] = useState<number>(360);
  const [rearPaxLb, setRearPaxLb] = useState<number>(170);
  const [baggageLb, setBaggageLb] = useState<number>(40);
  const [fuelGal, setFuelGal] = useState<number>(108);

  const fuelWeightLb = Math.round(fuelGal * LB_PER_GAL);
  const totalPayloadLb = frontCrewLb + rearPaxLb + baggageLb;
  const zeroFuelWeightLb = EMPTY_WEIGHT_LB + totalPayloadLb;
  const rampWeightLb = zeroFuelWeightLb + fuelWeightLb;
  const estimatedTakeoffLb = Math.max(zeroFuelWeightLb, rampWeightLb - 16);
  const takeoffMarginLb = MAX_TAKEOFF_LB - estimatedTakeoffLb;
  const isOverweight = takeoffMarginLb < 0 || rampWeightLb > MAX_RAMP_LB;

  const fuelRatio = fuelGal / MAX_FUEL_GAL;
  const estimatedRangeNm = Math.round(MAX_RANGE_NM * fuelRatio);
  const estimatedEnduranceHours = (estimatedRangeNm / MAX_CRUISE_KTAS).toFixed(1);
  const maxLoadPercent = Math.min(100, Math.round((estimatedTakeoffLb / MAX_TAKEOFF_LB) * 100));

  const formatMass = (lb: number) => {
    const kg = Math.round(lb * KG_PER_LB);
    if (unitSystem === 'metric') return `${kg.toLocaleString()} kg`;
    if (unitSystem === 'imperial') return `${lb.toLocaleString()} lb`;
    return `${lb.toLocaleString()} lb (${kg.toLocaleString()} kg)`;
  };

  const formatFuel = (gal: number) => {
    const liters = Math.round(gal * L_PER_GAL);
    if (unitSystem === 'metric') return `${liters.toLocaleString()} L`;
    if (unitSystem === 'imperial') return `${gal.toLocaleString()} US gal`;
    return `${gal.toLocaleString()} gal (${liters.toLocaleString()} L)`;
  };

  const handleReset = () => {
    setFrontCrewLb(360);
    setRearPaxLb(170);
    setBaggageLb(40);
    setFuelGal(108);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{t.title}</h3>
          <p className="text-sm text-slate-600 mt-1">{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          {t.resetBtn}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="front-crew" className="font-medium text-slate-800">
                {t.frontCrewLabel}
              </label>
              <span className="font-mono text-xs sm:text-sm tabular-nums text-slate-900 font-medium">
                {formatMass(frontCrewLb)}
              </span>
            </div>
            <input
              id="front-crew"
              type="range"
              min={120}
              max={500}
              step={10}
              value={frontCrewLb}
              onChange={(e) => setFrontCrewLb(Number(e.target.value))}
              className="w-full accent-sky-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="rear-pax" className="font-medium text-slate-800">
                {t.rearPaxLabel}
              </label>
              <span className="font-mono text-xs sm:text-sm tabular-nums text-slate-900 font-medium">
                {formatMass(rearPaxLb)}
              </span>
            </div>
            <input
              id="rear-pax"
              type="range"
              min={0}
              max={450}
              step={10}
              value={rearPaxLb}
              onChange={(e) => setRearPaxLb(Number(e.target.value))}
              className="w-full accent-sky-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="baggage-load" className="font-medium text-slate-800">
                {t.baggageLabel}
              </label>
              <span className="font-mono text-xs sm:text-sm tabular-nums text-slate-900 font-medium">
                {formatMass(baggageLb)}
              </span>
            </div>
            <input
              id="baggage-load"
              type="range"
              min={0}
              max={200}
              step={5}
              value={baggageLb}
              onChange={(e) => setBaggageLb(Number(e.target.value))}
              className="w-full accent-sky-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="fuel-gal" className="font-medium text-slate-800">
                {t.fuelLabel}
              </label>
              <span className="font-mono text-xs sm:text-sm tabular-nums text-sky-800 font-semibold">
                {formatFuel(fuelGal)} · {formatMass(fuelWeightLb)}
              </span>
            </div>
            <input
              id="fuel-gal"
              type="range"
              min={20}
              max={MAX_FUEL_GAL}
              step={2}
              value={fuelGal}
              onChange={(e) => setFuelGal(Number(e.target.value))}
              className="w-full accent-sky-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
              <span>{t.fuelMin}</span>
              <button
                type="button"
                onClick={() => setFuelGal(72)}
                className="text-sky-700 hover:underline cursor-pointer"
              >
                {t.fuelTab}
              </button>
              <button
                type="button"
                onClick={() => setFuelGal(108)}
                className="text-sky-700 hover:underline cursor-pointer"
              >
                {t.fuelFull}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-50 rounded-lg border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <span className="text-xs font-medium text-slate-500">{t.statusLabel}</span>
              {isOverweight ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {t.statusOverweight}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {t.statusNormal}
                </span>
              )}
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-600">{t.loadProgressLabel}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {maxLoadPercent}%
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-200 rounded-sm overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${
                    isOverweight ? 'bg-red-600' : 'bg-sky-700'
                  }`}
                  style={{width: `${maxLoadPercent}%`}}
                />
              </div>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{t.emptyWeight}</dt>
                <dd className="font-mono tabular-nums text-slate-900">{formatMass(EMPTY_WEIGHT_LB)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{t.payloadSum}</dt>
                <dd className="font-mono tabular-nums text-slate-900">{formatMass(totalPayloadLb)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{t.fuelWeight}</dt>
                <dd className="font-mono tabular-nums text-slate-900">{formatMass(fuelWeightLb)}</dd>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 font-semibold">
                <dt className="text-slate-900">{t.estTakeoff}</dt>
                <dd
                  className={`font-mono tabular-nums ${
                    isOverweight ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {formatMass(estimatedTakeoffLb)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{t.margin}</dt>
                <dd
                  className={`font-mono tabular-nums font-semibold ${
                    takeoffMarginLb < 0 ? 'text-red-700' : 'text-sky-800'
                  }`}
                >
                  {takeoffMarginLb >= 0 ? `+${formatMass(takeoffMarginLb)}` : formatMass(takeoffMarginLb)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between gap-2">
            <span>{t.estRangeLabel}</span>
            <span className="font-mono tabular-nums font-semibold text-slate-900">
              {unitSystem === 'metric'
                ? `${t.approxPrefix} ${Math.round(estimatedRangeNm * 1.852).toLocaleString()} km`
                : `${t.approxPrefix} ${estimatedRangeNm.toLocaleString()} nm`}{' '}
              ({estimatedEnduranceHours} {t.hrUnit})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
