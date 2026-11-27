import React, {useEffect, useState} from 'react';
import {ArrowUp, List, Undo2, X} from 'lucide-react';
import {Language, UI_TRANSLATIONS} from '../data/translations';

interface SectionReturnBarProps {
  lang: Language;
  onReturnToToc: () => void;
  onReturnToTop: () => void;
  nextSectionId?: string;
  nextSectionLabel?: string;
  onJumpToSection?: (id: string) => void;
}

export const SectionReturnBar: React.FC<SectionReturnBarProps> = ({
  lang,
  onReturnToToc,
  onReturnToTop,
  nextSectionId,
  nextSectionLabel,
  onJumpToSection,
}) => {
  const t = UI_TRANSLATIONS[lang].returnDock;

  return (
    <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onReturnToToc}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <List className="w-3.5 h-3.5" aria-hidden="true" />
          {t.backToToc}
        </button>
        <button
          type="button"
          onClick={onReturnToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          {t.backToTop}
        </button>
      </div>

      {nextSectionId && nextSectionLabel && onJumpToSection && (
        <button
          type="button"
          onClick={() => onJumpToSection(nextSectionId)}
          className="text-xs font-medium text-sky-700 hover:text-sky-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.nextPrefix} {nextSectionLabel} →
        </button>
      )}
    </div>
  );
};

interface ReturnDockProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSectionId: string;
  hasReturnPoint: boolean;
  onReturnToPrevious: () => void;
  onJumpToToc: () => void;
  onJumpToTop: () => void;
  onJumpToSection: (id: string) => void;
}

export const ReturnDock: React.FC<ReturnDockProps> = ({
  lang,
  onChangeLang,
  activeSectionId,
  hasReturnPoint,
  onReturnToPrevious,
  onJumpToToc,
  onJumpToTop,
  onJumpToSection,
}) => {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const t = UI_TRANSLATIONS[lang].returnDock;
  const chapters = UI_TRANSLATIONS[lang].chapters;
  const langTabs = UI_TRANSLATIONS[lang].langSelector.tabs;

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      } else if (e.key === 'Home') {
        e.preventDefault();
        onJumpToTop();
      } else if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (hasReturnPoint) {
          onReturnToPrevious();
        } else {
          onJumpToToc();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasReturnPoint, menuOpen, onJumpToToc, onJumpToTop, onReturnToPrevious]);

  const activeChapter = chapters.find((c) => c.id === activeSectionId);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {menuOpen && (
        <div
          role="dialog"
          aria-label={t.drawerTitle}
          className="w-80 bg-white border border-slate-200 rounded-xl shadow-lg p-3.5 text-left"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-900">{t.drawerTitle}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.closeDrawer}
              className="p-1 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Quick language switch inside drawer too */}
          <div className="mb-2.5 pb-2.5 border-b border-slate-100">
            <div className="text-[11px] font-medium text-slate-500 mb-1.5">{t.langSwitchLabel}</div>
            <div className="grid grid-cols-3 gap-1.5">
              {langTabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeLang(item.id)}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    lang === item.id
                      ? 'bg-sky-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="space-y-1">
            {chapters.map((chap) => {
              const isActive = chap.id === activeSectionId;
              return (
                <li key={chap.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToSection(chap.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-50 text-sky-800 font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-slate-400">{chap.num}</span>
                    <span className="truncate">{chap.shortTitle}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 px-1">
            <span>{t.shortcutHint}</span>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1 p-1.5 bg-slate-900/95 backdrop-blur-sm text-white rounded-lg border border-slate-700 shadow-lg">
        {activeChapter && (
          <span className="hidden sm:inline-block px-2 text-[11px] font-mono text-slate-300 whitespace-nowrap">
            {activeChapter.num} · {activeChapter.shortTitle}
          </span>
        )}

        {hasReturnPoint && (
          <button
            type="button"
            onClick={onReturnToPrevious}
            title={t.prevSpotTitle}
            className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-sky-200 hover:text-white hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.prevSpot}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          <List className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.tocBtn}</span>
        </button>

        <button
          type="button"
          onClick={onJumpToToc}
          className="hidden md:inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          <span>{t.indexBtn}</span>
        </button>

        <button
          type="button"
          onClick={onJumpToTop}
          title={t.topBtnTitle}
          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.topBtn}</span>
        </button>
      </div>
    </div>
  );
};
