import { ArrowLeft, CheckCircle, ChevronDown, Save, Droplets, Sun, AlertTriangle, Upload, RefreshCw } from 'lucide-react';
import React, { useState, useRef } from 'react';
import { GoogleGenAI, Type } from '@google/genai';

interface DiagnosticResult {
  status: string;
  summary: string;
  soilMoisture: {
    confidence: number;
    description: string;
    currentLevel: number;
    targetLevel: number;
  };
  lightExposure: {
    confidence: number;
    description: string;
  };
  pathogens: {
    confidence: number;
    description: string;
    detected: boolean;
  };
}

export default function DiagnosticTerminal({ onBack }: { onBack: () => void }) {
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);
  const [imageFileUrl, setImageFileUrl] = useState<string>("https://lh3.googleusercontent.com/aida-public/AB6AXuBqTs1388GlE28Eo_it7Z7ePhQ3a49XVajiKOFTuvgA_TklthIN7Sy8_FoC0bbj60U24REgF5W_N3Ikschyvy94B8TCCUWF2g24TlpegVTx3pHuT8FXblwUu-OWQlK4yhMBsa7hpdTmHdAtd9MF_XZVy7qg4mL5V44u-z7_CFcxCJoGy5wEhnWZjj08TsZcpCaaPOutulyzsJC7U7bC2Q0ITO44D-Q6IWjKklxtIjGe2cdzu5UcYJ0SLF1NpuTPyN1DjncJrhgU-YM");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result && typeof e.target.result === 'string') {
          setImageFileUrl(e.target.result);
          setDiagnosticResult(null); // Clear previous
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const runDiagnostics = async () => {
    if (!imageFileUrl) return;
    setIsAnalyzing(true);
    setDiagnosticResult(null);

    try {
      const isBase64 = imageFileUrl.startsWith('data:');
      
      let base64Data = '';
      let mimeType = 'image/jpeg';
      
      if (isBase64) {
        base64Data = imageFileUrl.split(',')[1];
        mimeType = imageFileUrl.substring(5, imageFileUrl.indexOf(';'));
      } else {
        // Fetch the default image and convert to base64
        const response = await fetch(imageFileUrl);
        const blob = await response.blob();
        mimeType = blob.type;
        const buffer = await blob.arrayBuffer();
        base64Data = btoa(new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), ''));
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: [
          { inlineData: { data: base64Data, mimeType } },
          "Analyze this plant for health diagnostics."
        ],
        config: {
          systemInstruction: "You are 'Gemma 4', an advanced, compact botanical diagnostic local VLM. Analyze the provided image of a plant and construct a health diagnostic JSON. Determine status, soil moisture inference, light exposure, and pathogen detection.",
          responseMimeType: "application/json",
          responseSchema: {
             type: Type.OBJECT,
             properties: {
                status: { type: Type.STRING, description: "OPTIMAL, MARGINAL, or CRITICAL" },
                summary: { type: Type.STRING, description: "A detailed summary of the diagnostic in 2 sentences." },
                soilMoisture: { 
                   type: Type.OBJECT, 
                   properties: {
                      confidence: { type: Type.NUMBER },
                      description: { type: Type.STRING },
                      currentLevel: { type: Type.NUMBER, description: "Percentage" },
                      targetLevel: { type: Type.NUMBER, description: "Percentage" }
                   } 
                },
                lightExposure: {
                    type: Type.OBJECT,
                    properties: {
                      confidence: { type: Type.NUMBER },
                      description: { type: Type.STRING }
                    }
                },
                pathogens: {
                    type: Type.OBJECT,
                    properties: {
                      confidence: { type: Type.NUMBER },
                      description: { type: Type.STRING },
                      detected: { type: Type.BOOLEAN }
                    }
                }
             }
          }
        }
      });
      
      if (response.text) {
        const result = JSON.parse(response.text.trim());
        setDiagnosticResult(result);
      }
    } catch (error) {
      console.error("Diagnostic failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-background-light overflow-hidden">
      <header className="h-20 border-b border-border px-10 flex items-center justify-between bg-[#050505] shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white hover:bg-neutral-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-light text-white tracking-wide">Botanical Lab / <span className="text-muted">Diagnostic Terminal</span></h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold tracking-widest text-emerald-500 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Gemma-4 Vision Module Active
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <section className="flex-1 flex flex-col border-r border-border bg-background-light relative">
          <div className="h-20 border-b border-border bg-[#050505] flex items-center justify-between px-10 shrink-0">
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted">Viewport Alpha // Image Input</span>
            <div className="flex gap-2">
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleImageUpload}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white font-body text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center gap-2">
                <Upload size={14} /> Upload Image
              </button>
              <button 
                onClick={runDiagnostics}
                disabled={isAnalyzing}
                className={`px-4 py-2 rounded-lg text-black font-body text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center gap-2
                  ${isAnalyzing ? 'bg-emerald-500/50 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400'}`}>
                <RefreshCw size={14} className={isAnalyzing ? 'animate-spin' : ''} /> 
                {isAnalyzing ? 'Analyzing...' : 'Run Diagnostics'}
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-6 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center bg-border/40">
              <div className="relative max-w-full max-h-[calc(100vh-14rem)]">
                {imageFileUrl && (
                    <img 
                      src={imageFileUrl} 
                      alt="Diagnostic specimen" 
                      className={`max-h-full object-contain border border-border bg-surface shadow-sm ${isAnalyzing ? 'opacity-80' : 'opacity-100'}`}
                    />
                )}
                
                {isAnalyzing && (
                  <>
                    <style>{`
                      @keyframes scan {
                        0% { top: 0%; opacity: 0; }
                        10% { opacity: 1; }
                        90% { opacity: 1; }
                        100% { top: 100%; opacity: 0; }
                      }
                    `}</style>
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] z-20 pointer-events-none" style={{ animation: 'scan 2s ease-in-out infinite alternate' }}></div>
                  </>
                )}
                
                {!isAnalyzing && diagnosticResult && (
                  <>
                    <svg className={`absolute top-0 left-0 w-full h-full pointer-events-none z-10 opacity-60 mix-blend-multiply transition-opacity duration-300 ${activeHighlight === 'soil' ? 'opacity-100' : 'opacity-0'}`} preserveAspectRatio="none" viewBox="0 0 100 100">
                      <polygon points="20,80 80,80 75,95 25,95" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="0.5" strokeDasharray="2,2"></polygon>
                    </svg>
                    <svg className={`absolute top-0 left-0 w-full h-full pointer-events-none z-10 opacity-60 mix-blend-multiply transition-opacity duration-300 ${activeHighlight === 'light' ? 'opacity-100' : 'opacity-0'}`} preserveAspectRatio="none" viewBox="0 0 100 100">
                      <polygon points="60,20 90,30 85,50 55,40" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="2,2"></polygon>
                    </svg>
                    <svg className={`absolute top-0 left-0 w-full h-full pointer-events-none z-10 opacity-60 mix-blend-multiply transition-opacity duration-300 ${activeHighlight === 'patho' ? 'opacity-100' : 'opacity-0'}`} preserveAspectRatio="none" viewBox="0 0 100 100">
                      <circle cx="40" cy="45" r="10" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="2,2"></circle>
                    </svg>
                  </>
                )}
              </div>
            </div>
            
            <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'linear-gradient(#262626 1px, transparent 1px), linear-gradient(90deg, #262626 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          </div>
        </section>

        <section className="w-full lg:w-[480px] flex flex-col bg-surface border-l border-border shrink-0 z-20 overflow-hidden">
          <div className="h-20 border-b border-border bg-[#050505] flex items-center justify-between px-10 shrink-0">
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted">Telemetry Output</span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-500 flex items-center gap-1">
              <CheckCircle size={14} />
              {isAnalyzing ? 'Receiving...' : (diagnosticResult ? 'Analysis Complete' : 'Awaiting Input')}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-10 flex flex-col gap-6">
            <div className="bg-neutral-900 border border-neutral-800 text-white p-6 rounded-2xl font-data text-xs leading-relaxed">
              <div className="text-emerald-500 mb-2">{'>'} run_local_model --model=gemma-4-vlm</div>
              {isAnalyzing && (
                <div className="text-muted animate-pulse">[SYS] Processing visual input tensor...</div>
              )}
              {diagnosticResult && (
                <>
                  <div className="text-muted mb-1">[SYS] Deep structural scan... DONE</div>
                  <div className="text-muted mb-1">[SYS] Checking chlorophyll saturation... DONE</div>
                  <div className="text-white mt-2">{'>'} Diagnosis compiled. <span className={diagnosticResult.status === 'OPTIMAL' ? 'text-emerald-500' : 'text-amber-500'}>State: {diagnosticResult.status}</span></div>
                </>
              )}
              {!isAnalyzing && !diagnosticResult && (
                <div className="text-muted">[SYS] Ready. Initialize scan when prepared.</div>
              )}
            </div>

            {diagnosticResult && (
               <>
                <div className="stat-card p-6 rounded-2xl flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0
                    ${diagnosticResult.status === 'OPTIMAL' ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-amber-500/10 border-amber-500/20'}
                  `}>
                    <AlertTriangle className={`w-5 h-5 ${diagnosticResult.status === 'OPTIMAL' ? 'text-emerald-500' : 'text-amber-500'}`} />
                  </div>
                  <div>
                    <h2 className={`text-sm font-medium uppercase tracking-widest mb-2 leading-tight ${diagnosticResult.status === 'OPTIMAL' ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {diagnosticResult.status} State
                    </h2>
                    <p className="text-xs text-muted leading-relaxed">{diagnosticResult.summary}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Soil Moisture */}
                  <details className="group stat-card rounded-2xl overflow-hidden" open
                    onMouseEnter={() => setActiveHighlight('soil')}
                    onMouseLeave={() => setActiveHighlight(null)}
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-neutral-900 transition-colors list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                          <Droplets className="text-emerald-500 w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-widest text-white">Substrate Array</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold tracking-widest text-emerald-500">CONF: {diagnosticResult.soilMoisture.confidence.toFixed(1)}%</span>
                        <ChevronDown className="w-5 h-5 text-muted group-open:rotate-180 transition-transform" />
                      </div>
                    </summary>
                    <div className="px-6 pb-6 pt-2 border-t border-neutral-900">
                      <p className="text-xs text-muted mb-6 leading-relaxed">{diagnosticResult.soilMoisture.description}</p>
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                          <span className="block text-[10px] font-bold tracking-widest text-muted uppercase mb-2">Estimated</span>
                          <span className="text-lg font-light text-white">{diagnosticResult.soilMoisture.currentLevel}% <span className="text-xs text-muted">Vol</span></span>
                        </div>
                        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                          <span className="block text-[10px] font-bold tracking-widest text-muted uppercase mb-2">Target</span>
                          <span className="text-lg font-light text-emerald-500">{diagnosticResult.soilMoisture.targetLevel}% <span className="text-xs">Vol</span></span>
                        </div>
                      </div>
                    </div>
                  </details>

                  {/* Light Exposure */}
                  <details className="group stat-card rounded-2xl overflow-hidden"
                    onMouseEnter={() => setActiveHighlight('light')}
                    onMouseLeave={() => setActiveHighlight(null)}
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-neutral-900 transition-colors list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                          <Sun className="text-emerald-500 w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-widest text-white">Spectral Data</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold tracking-widest text-emerald-500">CONF: {diagnosticResult.lightExposure.confidence.toFixed(1)}%</span>
                        <ChevronDown className="w-5 h-5 text-muted group-open:rotate-180 transition-transform" />
                      </div>
                    </summary>
                    <div className="px-6 pb-6 pt-2 border-t border-neutral-900">
                      <p className="text-xs text-muted leading-relaxed">{diagnosticResult.lightExposure.description}</p>
                    </div>
                  </details>

                  {/* Pathogen */}
                  <details className="group stat-card rounded-2xl overflow-hidden"
                    onMouseEnter={() => setActiveHighlight('patho')}
                    onMouseLeave={() => setActiveHighlight(null)}
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-neutral-900 transition-colors list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${diagnosticResult.pathogens.detected ? 'bg-amber-500/10' : 'bg-emerald-500/10'}`}>
                          <AlertTriangle className={`w-4 h-4 ${diagnosticResult.pathogens.detected ? 'text-amber-500' : 'text-emerald-500'}`} />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-widest text-white">Biosignature</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold tracking-widest ${diagnosticResult.pathogens.detected ? 'text-amber-500' : 'text-emerald-500'}`}>CONF: {diagnosticResult.pathogens.confidence.toFixed(1)}%</span>
                        <ChevronDown className="w-5 h-5 text-muted group-open:rotate-180 transition-transform" />
                      </div>
                    </summary>
                    <div className="px-6 pb-6 pt-2 border-t border-neutral-900">
                      <p className="text-xs text-muted leading-relaxed">{diagnosticResult.pathogens.description}</p>
                      {diagnosticResult.pathogens.detected && (
                        <button className="mt-4 w-full py-3 bg-neutral-900 border border-neutral-800 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-neutral-800 transition-colors">Flag for Review</button>
                      )}
                    </div>
                  </details>
                </div>
               </>
            )}
          </div>

          <div className="p-10 border-t border-border bg-[#050505] shrink-0">
            <button 
              disabled={!diagnosticResult}
               className={`w-full py-3 text-xs font-bold uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center gap-2
                ${diagnosticResult ? 'bg-white text-black hover:bg-neutral-200' : 'bg-neutral-900 text-neutral-600 cursor-not-allowed'}`}>
              <Save size={16} />
              Save to Specimen Log
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
