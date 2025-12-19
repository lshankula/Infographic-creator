
import React from 'react';
import { InfographicSection as ISection, SectionType, Theme } from '../types';
import ChartWrapper from './ChartWrapper';

interface InfographicSectionProps {
  section: ISection;
  theme: Theme;
}

const InfographicSection: React.FC<InfographicSectionProps> = ({ section, theme }) => {
  const getIcon = (name?: string) => {
    // Simplified icon mapping using basic emojis for this demo
    const icons: Record<string, string> = {
      chart: '📊',
      trend: '📈',
      user: '👤',
      globe: '🌍',
      star: '⭐',
      check: '✅',
      target: '🎯',
      info: 'ℹ️',
      rocket: '🚀',
      brain: '🧠'
    };
    return icons[name?.toLowerCase() || 'info'] || '✨';
  };

  switch (section.type) {
    case SectionType.HEADER:
      return (
        <div className="py-12 px-8 text-center" style={{ backgroundColor: theme.primary, color: '#fff' }}>
          <h1 className="text-4xl font-bold mb-4 font-serif leading-tight">{section.title}</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">{section.subtitle}</p>
        </div>
      );

    case SectionType.STAT_GRID:
      return (
        <div className="py-12 px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {section.data?.map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-white shadow-sm border border-slate-100 transition-transform hover:scale-105">
              <span className="text-4xl mb-4 block">{getIcon(section.icon)}</span>
              <h3 className="text-4xl font-bold mb-1" style={{ color: theme.primary }}>
                {typeof stat.value === 'number' && stat.value > 1000 ? `${(stat.value / 1000).toFixed(1)}k` : stat.value}
              </h3>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      );

    case SectionType.CHART:
      return (
        <div className="py-12 px-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl">{getIcon(section.icon)}</span>
              <div>
                <h3 className="text-2xl font-bold" style={{ color: theme.text }}>{section.title}</h3>
                <p className="text-slate-500">{section.subtitle}</p>
              </div>
            </div>
            {section.data && <ChartWrapper type={section.chartType} data={section.data} color={theme.primary} />}
            {section.content && <p className="mt-6 text-slate-600 leading-relaxed italic border-l-4 pl-4" style={{ borderColor: theme.accent }}>{section.content}</p>}
          </div>
        </div>
      );

    case SectionType.TEXT_BLOCK:
      return (
        <div className="py-12 px-8 max-w-3xl mx-auto">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-sm" style={{ backgroundColor: theme.bg, border: `2px solid ${theme.primary}` }}>
              {getIcon(section.icon)}
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: theme.text }}>{section.title}</h3>
              <p className="text-lg text-slate-600 leading-relaxed">{section.content}</p>
            </div>
          </div>
        </div>
      );

    case SectionType.TIMELINE:
      return (
        <div className="py-12 px-8">
           <h3 className="text-3xl font-bold text-center mb-10" style={{ color: theme.text }}>{section.title}</h3>
           <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 before:w-0.5 before:bg-slate-200">
             {section.data?.map((item, i) => (
               <div key={i} className="relative pl-16">
                 <div className="absolute left-6 top-2 w-4 h-4 rounded-full border-4 border-white shadow-sm" style={{ backgroundColor: theme.primary }}></div>
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <span className="text-sm font-bold tracking-widest uppercase mb-1 block" style={{ color: theme.accent }}>{item.label}</span>
                   <p className="text-slate-700 leading-relaxed">{item.value}% growth or milestone reached.</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      );

    case SectionType.FOOTER:
      return (
        <div className="py-12 px-8 text-center border-t border-slate-100" style={{ backgroundColor: '#f8fafc' }}>
          <p className="text-slate-500 mb-4">{section.content}</p>
          <div className="flex justify-center gap-4 text-xs font-bold tracking-widest uppercase text-slate-400">
            <span>Infograxi AI Artist</span>
            <span>•</span>
            <span>{new Date().getFullYear()}</span>
          </div>
        </div>
      );

    default:
      return null;
  }
};

export default InfographicSection;
