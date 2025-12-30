import React, { useState, useRef } from 'react';
import { AppStep, ProductAnalysis, StyleOption, TypographyOption } from './types';
import { analyzeProductImage, generateCampaignPrompts, generateSpecificImage } from './services/geminiService';
import { StepIndicator } from './components/StepIndicator';
import { AnalysisView } from './components/AnalysisView';
import { StyleSelection } from './components/StyleSelection';
import { ResultView } from './components/ResultView';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<ProductAnalysis | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption | null>(null);
  const [selectedTypo, setSelectedTypo] = useState<TypographyOption | null>(null);
  const [finalOutput, setFinalOutput] = useState<string>('');
  
  // Multiple Image Generation States: index -> base64
  const [posterImages, setPosterImages] = useState<Record<number, string>>({});
  const [loadingImages, setLoadingImages] = useState<Record<number, boolean>>({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size too large. Please upload under 5MB.");
        return;
      }
      setImageFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        const base64Data = base64.split(',')[1];
        setImageBase64(base64Data);
        processImage(base64Data, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (base64: string, mimeType: string) => {
    setStep(AppStep.ANALYZING);
    setLoading(true);
    try {
      const data = await analyzeProductImage(base64, mimeType);
      setAnalysisData(data);
      setStep(AppStep.REVIEW_ANALYSIS);
    } catch (err) {
      setError("AI Analysis failed. Please try again or use a clearer image.");
      setStep(AppStep.UPLOAD);
    } finally {
      setLoading(false);
    }
  };

  const handleStyleSelection = async (style: StyleOption, typo: TypographyOption) => {
    setSelectedStyle(style);
    setSelectedTypo(typo);
    setStep(AppStep.GENERATING);
    setLoading(true);
    setFinalOutput(''); 
    setPosterImages({}); // Reset images

    try {
      if (!analysisData || !imageBase64) throw new Error("Missing data");
      
      const prompts = await generateCampaignPrompts(analysisData, style, typo, imageBase64);
      setFinalOutput(prompts);
      setStep(AppStep.RESULT);
    } catch (err) {
      setError("Failed to generate prompts. Please try again.");
      setStep(AppStep.SELECT_STYLE);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSinglePoster = async (index: number, promptText: string) => {
    if (!imageBase64) return;
    
    setLoadingImages(prev => ({ ...prev, [index]: true }));
    try {
      const image = await generateSpecificImage(promptText, imageBase64);
      setPosterImages(prev => ({ ...prev, [index]: image }));
    } catch (err) {
      console.error("Failed to generate image for poster " + index);
      // Optional: Show a toast error
    } finally {
      setLoadingImages(prev => ({ ...prev, [index]: false }));
    }
  };

  const handleReset = () => {
    setStep(AppStep.UPLOAD);
    setImageFile(null);
    setImageBase64(null);
    setAnalysisData(null);
    setFinalOutput('');
    setSelectedStyle(null);
    setSelectedTypo(null);
    setPosterImages({});
    setLoadingImages({});
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans selection:bg-blue-100 pb-10">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              P
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              E-Com Prompt <span className="text-blue-600">Architect</span>
            </h1>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            AI-Powered Campaign Generator
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StepIndicator currentStep={step} />

        {error && (
          <div className="max-w-3xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center">
            <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
            {error}
          </div>
        )}

        <div className="transition-opacity duration-300 ease-in-out">
          
          {(step === AppStep.UPLOAD || step === AppStep.ANALYZING) && (
            <div className="max-w-2xl mx-auto mt-12 text-center">
              <div 
                className={`border-4 border-dashed rounded-3xl p-12 transition-all duration-300 ${
                  loading 
                    ? 'border-blue-200 bg-blue-50' 
                    : 'border-gray-200 bg-white hover:border-blue-400 hover:bg-gray-50'
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (loading) return;
                  const file = e.dataTransfer.files[0];
                  if (file && fileInputRef.current) {
                    fileInputRef.current.files = e.dataTransfer.files;
                    const event = { target: { files: e.dataTransfer.files } } as React.ChangeEvent<HTMLInputElement>;
                    handleFileUpload(event);
                  }
                }}
              >
                <div className="flex flex-col items-center justify-center">
                  {loading ? (
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-6"></div>
                      <h3 className="text-xl font-bold text-gray-800">AI 正在深度分析产品...</h3>
                      <p className="text-gray-500 mt-2">识别品牌、卖点、材质与受众画像</p>
                    </div>
                  ) : (
                    <>
                      <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">上传产品图片</h3>
                      <p className="text-gray-500 mb-8 max-w-md">支持 JPG, PNG 格式。拖拽文件到这里，或点击按钮选择。</p>
                      
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        accept="image/*" 
                        onChange={handleFileUpload} 
                        className="hidden" 
                      />
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                      >
                        选择文件
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === AppStep.REVIEW_ANALYSIS && analysisData && (
             <AnalysisView 
               analysis={analysisData} 
               onConfirm={() => setStep(AppStep.SELECT_STYLE)}
               onRetake={handleReset}
             />
          )}

          {(step === AppStep.SELECT_STYLE || (step === AppStep.GENERATING && !finalOutput)) && (
            <>
              {loading ? (
                <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-purple-600 mb-8"></div>
                  <h3 className="text-2xl font-bold text-gray-900">正在构建 Prompt 系统...</h3>
                  <p className="text-gray-500 mt-2">生成中英双语、排版布局、场景描述（约需 20 秒）</p>
                </div>
              ) : (
                <StyleSelection onNext={handleStyleSelection} onBack={() => setStep(AppStep.REVIEW_ANALYSIS)} />
              )}
            </>
          )}

          {step === AppStep.RESULT && (
            <ResultView 
              content={finalOutput} 
              onReset={handleReset} 
              posterImages={posterImages}
              loadingImages={loadingImages}
              onGeneratePosterImage={handleGenerateSinglePoster}
            />
          )}

        </div>
      </main>
    </div>
  );
};

export default App;