
import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Download, 
  RefreshCcw, 
  Layout,
  Zap,
  Loader2,
  Trash2,
  Key,
  Maximize2,
  Edit3,
  ExternalLink,
  Info,
  Upload,
  Image as ImageIcon,
  X,
  Palette,
  Layers,
  Settings,
  Monitor,
  Link as LinkIcon,
  Phone,
  MousePointer2,
  Cpu,
  BarChart3,
  Repeat,
  Columns,
  Clock
} from 'lucide-react';
import { InfographicStyle, InfographicCategory, AspectRatio, ImageSize } from './types';
import { generateInfographicImage } from './services/geminiService';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<InfographicStyle>(InfographicStyle.MODERN);
  const [category, setCategory] = useState<InfographicCategory>(InfographicCategory.GENERAL);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
  const [imageSize, setImageSize] = useState<ImageSize>('2K');
  const [model, setModel] = useState<'gemini-3-pro-image-preview' | 'gemini-2.5-flash-image'>('gemini-3-pro-image-preview');
  
  // Conversion / Contact Info
  const [ctaText, setCtaText] = useState('');
  const [url, setUrl] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  
  // Brand
  const [logoBase64, setLogoBase64] = useState<string | null>(null);
  const [primaryColor, setPrimaryColor] = useState('#0F172A');
  const [secondaryColor, setSecondaryColor] = useState('#64748B');
  const [accentColor, setAccentColor] = useState('#3B82F6');
  
  // State
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setLogoBase64(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHexChange = (setter: (val: string) => void, value: string) => {
    let formatted = value;
    if (value.length > 0 && !value.startsWith('#')) {
      formatted = '#' + value;
    }
    setter(formatted.slice(0, 7));
  };

  const handleGenerate = async (isRefinement: boolean = false) => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateInfographicImage(
        prompt, 
        style, 
        category,
        aspectRatio, 
        imageSize, 
        isRefinement && generatedImage ? generatedImage : undefined,
        logoBase64 || undefined,
        primaryColor,
        secondaryColor,
        accentColor,
        ctaText || undefined,
        url || undefined,
        contactInfo || undefined,
        model
      );
      setGeneratedImage(result.base64);
      if (isRefinement) setPrompt(''); 
    } catch (err: any) {
      const msg = err.message || '';
      if (msg.includes("Requested entity was not found")) {
        setHasApiKey(false);
        setError("API Session invalid. Please re-select your key.");
      } else {
        setError("Artist Block: The request was too complex or violated policies. Try a different topic.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${generatedImage}`;
    link.download = `infograxi-master-${Date.now()}.png`;
    link.click();
  };

  if (!hasApiKey) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#020617] text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.03] pointer-events-none"></div>
        <div className="max-w-md w-full text-center space-y-12 relative z-10">
          <div className="w-28 h-28 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[3rem] flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/30 rotate-12 transform hover:rotate-0 transition-all duration-700">
            <Sparkles size={56} className="text-white" />
          </div>
          <div className="space-y-4">
            <h1 className="text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500 italic">Infograxi</h1>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">The elite AI Design Studio for high-conversion data visualization.</p>
          </div>
          <button 
            onClick={handleSelectKey}
            className="w-full py-6 bg-white text-slate-900 rounded-3xl font-black text-xl flex items-center justify-center gap-4 hover:bg-slate-100 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95"
          >
            <Key size={28} />
            Initialize Studio
          </button>
          <div className="pt-4">
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-white transition-colors uppercase tracking-[0.2em]"
            >
              Billing Requirements <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 overflow-hidden selection:bg-blue-500/30 font-['Plus_Jakarta_Sans']">
      {/* LEFT STUDIO PANEL */}
      <aside className="w-[480px] border-r border-slate-800/40 bg-[#080C16] flex flex-col z-40 shadow-[20px_0_60px_rgba(0,0,0,0.6)]">
        <div className="p-8 flex items-center justify-between border-b border-slate-800/40">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Sparkles size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white leading-none">Infograxi</h1>
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em]">Master Artist v3.1</span>
            </div>
          </div>
          <button className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-500 hover:text-white transition-all">
            <Settings size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-12">
          {/* 1. MODEL INTELLIGENCE */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
              <Cpu size={14} className="text-purple-500" />
              <span>Artist Brain</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setModel('gemini-3-pro-image-preview')}
                className={`flex flex-col items-center gap-1 p-4 rounded-2xl border transition-all text-left ${model === 'gemini-3-pro-image-preview' ? 'bg-purple-600 border-purple-500 text-white shadow-xl shadow-purple-600/20' : 'bg-slate-900/30 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <span className="text-[11px] font-black uppercase leading-none">Nano Banana Pro</span>
                <span className="text-[9px] opacity-60">Elite / Gemini 3</span>
              </button>
              <button 
                onClick={() => setModel('gemini-2.5-flash-image')}
                className={`flex flex-col items-center gap-1 p-4 rounded-2xl border transition-all text-left ${model === 'gemini-2.5-flash-image' ? 'bg-purple-600 border-purple-500 text-white shadow-xl shadow-purple-600/20' : 'bg-slate-900/30 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <span className="text-[11px] font-black uppercase leading-none">Nano Banana</span>
                <span className="text-[9px] opacity-60">Fast / Gemini 2.5</span>
              </button>
            </div>
          </section>

          {/* 2. INFOGRAPHIC STRATEGY */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
              <Layout size={14} className="text-amber-500" />
              <span>Goal & Strategy</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { cat: InfographicCategory.GENERAL, icon: <Layout size={14}/> },
                { cat: InfographicCategory.DATA_STATS, icon: <BarChart3 size={14}/> },
                { cat: InfographicCategory.PROCESS_HOW_TO, icon: <Repeat size={14}/> },
                { cat: InfographicCategory.COMPARISON, icon: <Columns size={14}/> },
                { cat: InfographicCategory.TIMELINE, icon: <Clock size={14}/> },
              ].map((item) => (
                <button
                  key={item.cat}
                  onClick={() => setCategory(item.cat)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border gap-2 transition-all ${category === item.cat ? 'bg-amber-600 border-amber-500 text-white shadow-lg' : 'bg-slate-900/30 border-slate-800 text-slate-500 hover:text-slate-300'}`}
                >
                  {item.icon}
                  <span className="text-[8px] font-black uppercase text-center leading-tight">{item.cat.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </section>

          {/* 3. BRAND IDENTITY */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
              <Layers size={14} className="text-blue-500" />
              <span>Brand DNA</span>
            </div>
            
            <div className="space-y-4">
              <div className="group relative">
                {!logoBase64 ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-24 border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center gap-2 text-slate-500 hover:border-blue-500/50 hover:text-blue-400 cursor-pointer transition-all bg-slate-900/20 group-hover:bg-slate-900/40"
                  >
                    <Upload size={20} />
                    <span className="text-[10px] font-black uppercase tracking-wider">Upload Brand Asset</span>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
                  </div>
                ) : (
                  <div className="relative w-full p-4 rounded-3xl bg-slate-900 border border-slate-800 flex items-center gap-4 animate-in fade-in duration-500">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden border border-slate-700">
                      <img src={`data:image/png;base64,${logoBase64}`} alt="Logo" className="max-w-full max-h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-black text-white uppercase tracking-tighter">Vector Locked</p>
                      <p className="text-[9px] text-slate-500">Syncing with artist palette</p>
                    </div>
                    <button onClick={() => setLogoBase64(null)} className="p-2.5 hover:bg-red-500/10 rounded-xl text-slate-500 hover:text-red-400 transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: 'Primary', val: primaryColor, set: setPrimaryColor },
                  { label: 'Secondary', val: secondaryColor, set: setSecondaryColor },
                  { label: 'Accent', val: accentColor, set: setAccentColor }
                ].map((color) => (
                  <div key={color.label} className="relative flex items-center gap-4 bg-slate-900/40 border border-slate-800/40 p-4 rounded-3xl focus-within:ring-2 focus-within:ring-blue-500/30 transition-all">
                    <div className="w-10 h-10 rounded-2xl overflow-hidden border border-white/5 shadow-inner flex-shrink-0 relative group/color">
                      <input 
                        type="color" 
                        value={color.val} 
                        onChange={(e) => color.set(e.target.value)}
                        className="absolute inset-0 w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4 cursor-pointer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-black text-slate-600 uppercase leading-none mb-1.5">{color.label}</p>
                      <input 
                        type="text"
                        value={color.val}
                        onChange={(e) => handleHexChange(color.set, e.target.value)}
                        className="w-full bg-transparent border-none p-0 text-sm font-mono text-white focus:ring-0 uppercase placeholder:text-slate-800 font-bold"
                        placeholder="#000000"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. CONVERSION & FOOTER */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
              <MousePointer2 size={14} className="text-emerald-500" />
              <span>Conversion / Footer</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 p-4 rounded-3xl">
                <MousePointer2 size={16} className="text-slate-600" />
                <input 
                  type="text" 
                  value={ctaText} 
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="CTA Text (e.g. JOIN NOW)"
                  className="flex-1 bg-transparent border-none p-0 text-xs font-bold text-white outline-none placeholder:text-slate-800"
                />
              </div>
              <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 p-4 rounded-3xl">
                <LinkIcon size={16} className="text-slate-600" />
                <input 
                  type="text" 
                  value={url} 
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Website URL"
                  className="flex-1 bg-transparent border-none p-0 text-xs font-bold text-white outline-none placeholder:text-slate-800"
                />
              </div>
              <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 p-4 rounded-3xl">
                <Phone size={16} className="text-slate-600" />
                <input 
                  type="text" 
                  value={contactInfo} 
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="Email / Phone"
                  className="flex-1 bg-transparent border-none p-0 text-xs font-bold text-white outline-none placeholder:text-slate-800"
                />
              </div>
            </div>
          </section>

          {/* 5. ARTIST STYLE & BRIEF */}
          <section className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
                <Palette size={14} className="text-pink-500" />
                <span>Visual Flavor</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(InfographicStyle).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`p-3.5 rounded-2xl border text-[10px] font-black uppercase tracking-tight transition-all text-center ${style === s ? 'bg-pink-600 border-pink-500 text-white shadow-lg shadow-pink-600/20' : 'bg-slate-900/30 border-slate-800 text-slate-500 hover:text-slate-200'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
                  <Monitor size={14} className="text-indigo-500" />
                  <span>Creative Brief</span>
                </div>
                <div className="group relative">
                  <Info size={14} className="text-slate-700 cursor-help hover:text-indigo-400 transition-colors" />
                  <div className="absolute right-0 bottom-full mb-3 w-72 p-4 bg-slate-900 border border-slate-700 rounded-2xl text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl z-50">
                    <p className="font-bold text-white mb-2 uppercase tracking-widest">Master Tip:</p>
                    Provide 3-7 core facts or steps. Be specific with numbers. 
                    <br/><br/>
                    Example: "5 Remote Work Facts: 1. 70% increase in productivity, 2. $11k avg savings..."
                  </div>
                </div>
              </div>
              
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={generatedImage ? "Suggest revisions (e.g. 'More whitespace', 'Bolder icons')..." : "Enter raw data, steps, or a topic description..."}
                className="w-full h-44 p-6 rounded-[2rem] bg-[#020617] border border-slate-800 text-sm focus:ring-2 focus:ring-blue-600/50 outline-none transition-all resize-none text-white placeholder:text-slate-800 shadow-inner font-medium leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-600 uppercase ml-1">Canvas</span>
                <select 
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                  className="w-full p-4 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-600/50 transition-all appearance-none cursor-pointer"
                >
                  <option value="9:16">Vertical (9:16)</option>
                  <option value="16:9">Landscape (16:9)</option>
                  <option value="1:1">Square (1:1)</option>
                  <option value="4:3">Slide (4:3)</option>
                </select>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-600 uppercase ml-1">Export</span>
                <select 
                  value={imageSize}
                  onChange={(e) => setImageSize(e.target.value as ImageSize)}
                  className="w-full p-4 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-600/50 transition-all appearance-none cursor-pointer"
                >
                  <option value="1K">Standard (1K)</option>
                  <option value="2K">Retina (2K)</option>
                  <option value="4K">Master (4K)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button 
                onClick={() => handleGenerate(false)}
                disabled={isGenerating || !prompt.trim()}
                className="w-full py-5 rounded-[2.5rem] bg-white text-slate-950 font-black text-lg flex items-center justify-center gap-4 hover:bg-slate-100 disabled:opacity-20 transition-all shadow-2xl active:scale-95 group"
              >
                {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <Zap size={24} className="group-hover:fill-current" />}
                <span>{generatedImage ? 'Full Re-Paint' : 'Launch Engine'}</span>
              </button>

              {generatedImage && (
                <button 
                  onClick={() => handleGenerate(true)}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full py-5 rounded-[2.5rem] bg-blue-600/10 border border-blue-500/30 text-blue-400 font-black text-lg flex items-center justify-center gap-4 hover:bg-blue-600/20 disabled:opacity-20 transition-all active:scale-95"
                >
                  {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <Edit3 size={24} />}
                  <span>Refine Composition</span>
                </button>
              )}
            </div>
          </section>
        </div>

        <div className="p-8 border-t border-slate-800/40 bg-[#040810]">
          <button 
            onClick={handleDownload}
            disabled={!generatedImage}
            className="w-full py-5 rounded-[2.5rem] bg-slate-800 text-white font-black text-lg flex items-center justify-center gap-4 hover:bg-slate-700 disabled:opacity-10 transition-all active:scale-95"
          >
            <Download size={24} />
            <span>Export Asset</span>
          </button>
        </div>
      </aside>

      {/* VIEWPORT AREA */}
      <main className="flex-1 relative bg-[#01040D] flex flex-col items-center justify-center p-12 overflow-hidden">
        {/* Backdrop Visuals */}
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-600/5 rounded-full blur-[180px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-indigo-600/5 rounded-full blur-[180px] animate-pulse delay-700"></div>

        {isGenerating ? (
          <div className="relative z-10 flex flex-col items-center space-y-12 max-w-xl text-center">
            <div className="relative">
              <div className="w-32 h-32 border-[8px] border-blue-600/5 border-t-blue-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles size={44} className="text-blue-500 animate-pulse" />
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-white tracking-tighter italic">Orchestrating Visuals...</h2>
              <div className="flex flex-col gap-2 text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">
                <span className="animate-pulse">Analyzing Information Hierarchies</span>
                <span className="opacity-70 animate-pulse delay-200">Applying Brand Vector Systems</span>
                <span className="opacity-40 animate-pulse delay-500">Optimizing Multi-Device Layouts</span>
              </div>
            </div>
          </div>
        ) : generatedImage ? (
          <div className="relative group max-h-full flex flex-col items-center animate-in zoom-in-95 duration-1000 ease-out">
            <div 
              className={`relative bg-[#020617] rounded-[3rem] overflow-hidden shadow-[0_120px_180px_-40px_rgba(0,0,0,0.8)] border border-white/5 transition-all duration-700 ${showFullPreview ? 'scale-[1.1] z-50 fixed inset-12' : 'max-h-[85vh] hover:scale-[1.01]'}`}
            >
              <img 
                src={`data:image/png;base64,${generatedImage}`} 
                alt="Infograxi Masterpiece"
                className="w-full h-full object-contain block"
              />
              
              <div className="absolute top-8 right-8 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                <button 
                  onClick={() => setShowFullPreview(!showFullPreview)}
                  className="p-4 bg-black/60 backdrop-blur-2xl rounded-[1.5rem] text-white hover:bg-black/80 transition-all border border-white/10 shadow-2xl"
                >
                  <Maximize2 size={24} />
                </button>
                <button 
                  onClick={() => window.open(`data:image/png;base64,${generatedImage}`)}
                  className="p-4 bg-black/60 backdrop-blur-2xl rounded-[1.5rem] text-white hover:bg-black/80 transition-all border border-white/10 shadow-2xl"
                >
                  <ExternalLink size={24} />
                </button>
              </div>
            </div>

            {!showFullPreview && (
              <div className="mt-12 flex gap-6 animate-in slide-in-from-bottom-8 duration-1000">
                <button 
                  onClick={() => { setGeneratedImage(null); setPrompt(''); }}
                  className="px-8 py-4 rounded-[2rem] bg-slate-900/50 border border-slate-800 text-slate-500 font-black text-xs uppercase tracking-widest hover:text-white hover:bg-slate-800 transition-all flex items-center gap-3"
                >
                  <Trash2 size={20} /> New Campaign
                </button>
                <button 
                  onClick={() => handleGenerate(false)}
                  className="px-8 py-4 rounded-[2rem] bg-slate-900/50 border border-slate-800 text-slate-500 font-black text-xs uppercase tracking-widest hover:text-white hover:bg-slate-800 transition-all flex items-center gap-3"
                >
                  <RefreshCcw size={20} /> Re-Interpret
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="relative z-10 max-w-5xl text-center space-y-24">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-black uppercase tracking-[0.3em] animate-in slide-in-from-top-4 duration-1000">
                <Zap size={16} fill="currentColor" /> Ready to Launch
              </div>
              <h1 className="text-9xl font-black text-white leading-[0.8] tracking-tighter italic">
                Data <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">Simplified.</span>
              </h1>
              <p className="text-2xl text-slate-400 leading-relaxed max-w-2xl mx-auto font-medium opacity-80">
                The world's most powerful AI information designer. Harness Nano Banana Pro to turn raw concepts into publication-grade assets.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-6">
              {[
                { icon: <BarChart3 />, title: "Data Stats", desc: "Expert numerical callouts." },
                { icon: <Repeat />, title: "Processes", desc: "Guided step-by-step logic." },
                { icon: <Columns />, title: "Comparison", desc: "Balanced visual contrasting." },
                { icon: <Clock />, title: "Timeline", desc: "Linear historical mapping." }
              ].map((item, i) => (
                <div key={i} className="group p-8 rounded-[2.5rem] bg-slate-900/30 border border-slate-800/40 text-left space-y-4 backdrop-blur-xl transition-all hover:bg-slate-900/50 hover:border-blue-500/30 hover:translate-y-[-8px]">
                  <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-blue-500 transition-all group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-600/30">
                    {item.icon}
                  </div>
                  <h4 className="font-black text-white text-lg tracking-tight">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-bold uppercase tracking-wider">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="pt-10">
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.4em] mb-4">Start by uploading your vector mark in the studio panel</p>
              <div className="animate-bounce inline-block">
                <div className="w-px h-16 bg-gradient-to-b from-blue-600 to-transparent mx-auto"></div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="fixed bottom-12 right-12 px-10 py-8 bg-[#1A0B0E] border border-red-500/20 backdrop-blur-3xl text-red-200 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex items-center gap-8 z-[100] animate-in fade-in slide-in-from-right-8 border-l-8 border-l-red-600">
            <div className="w-14 h-14 bg-red-600 rounded-[1.5rem] flex items-center justify-center text-white flex-shrink-0 shadow-xl">
              <X size={32} />
            </div>
            <div className="flex-1">
              <span className="font-black text-[10px] uppercase tracking-[0.3em] mb-2 block text-red-500">Artist Conflict</span>
              <p className="text-sm font-bold leading-relaxed">{error}</p>
            </div>
            <button onClick={() => setError(null)} className="p-3 hover:bg-white/5 rounded-2xl text-slate-500 hover:text-white transition-all">
              <RefreshCcw size={20} />
            </button>
          </div>
        )}

        {showFullPreview && (
          <button 
            onClick={() => setShowFullPreview(false)}
            className="fixed top-8 right-8 z-[100] p-6 bg-white/5 backdrop-blur-3xl text-white rounded-full hover:bg-white/20 transition-all border border-white/10 shadow-2xl"
          >
            <X size={32} />
          </button>
        )}
      </main>
    </div>
  );
};

export default App;
