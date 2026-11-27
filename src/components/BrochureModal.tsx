import React, {useEffect} from 'react';
import {Download, ExternalLink, X} from 'lucide-react';
import {Language, UI_TRANSLATIONS} from '../data/translations';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

const PDF_PATH = '/assets/aistudio/PA-44_Piper_Seminole__Brochure_4a72af25.pdf';

export const BrochureModal: React.FC<BrochureModalProps> = ({open, onClose, lang}) => {
  const t = UI_TRANSLATIONS[lang].modal;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 id="brochure-modal-title" className="text-sm sm:text-base font-semibold text-slate-900">
              {t.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              PA-44_Piper_Seminole__Brochure_4a72af25.pdf
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={PDF_PATH}
              download="PA-44_Piper_Seminole_Brochure.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              {t.saveBtn}
            </a>
            <a
              href={PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              {t.openNewTabBtn}
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeLabel}
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 min-h-[60vh]">
          <iframe
            src={PDF_PATH}
            title="Piper PA-44 Seminole Brochure PDF"
            className="w-full h-[70vh] border-0"
          />
        </div>
      </div>
    </div>
  );
};
