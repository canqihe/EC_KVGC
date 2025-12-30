import React, { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';

interface ResultViewProps {
  content: string;
  onReset: () => void;
  posterImages: Record<number, string>;
  loadingImages: Record<number, boolean>;
  onGeneratePosterImage: (index: number, content: string) => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ 
  content, 
  onReset, 
  posterImages, 
  loadingImages,
  onGeneratePosterImage 
}) => {
  const [copied, setCopied] = React.useState(false);

  const sections = useMemo(() => {
    if (!content) return [];
    return content.split("---POSTER_START---");
  }, [content]);

  const introContent = sections[0];
  const posterSections = sections.slice(1);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col h-[calc(100vh-140px)]">
      {/* Control Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6 flex justify-between items-center backdrop-blur-md bg-white/80 sticky top-0 z-10">
         <div className="flex items-center space-x-4 pl-2">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white"></div>
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 leading-none">全案视觉提示词系统</h2>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-semibold">Campaign Prompt System v2.0</p>
            </div>
         </div>
         <div className="flex space-x-2">
            <button 
              onClick={onReset}
              className="px-4 py-2 text-xs font-semibold text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all border border-transparent hover:border-gray-200"
            >
              放弃并重置
            </button>
            <button 
              onClick={handleCopy}
              className={`px-5 py-2 text-xs font-bold text-white rounded-xl transition-all shadow-lg flex items-center ${
                copied ? 'bg-emerald-500 shadow-emerald-500/20' : 'bg-gray-900 hover:bg-black shadow-gray-900/20'
              }`}
            >
              {copied ? '内容已复制' : '复制全案文字'}
            </button>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pb-24 pr-1 space-y-10">
        
        {/* Summary Card */}
        {introContent.trim() && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <div className="prose prose-blue max-w-none prose-headings:text-gray-900 prose-p:text-gray-500 prose-li:text-gray-500">
               <ReactMarkdown>{introContent}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* Poster Grid - One column for focus */}
        <div className="space-y-12">
          {posterSections.map((posterText, index) => {
            const posterId = index + 1;
            const image = posterImages[index];
            const isLoading = loadingImages[index];
            
            return (
              <div key={index} className="bg-white rounded-[32px] shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden flex flex-col lg:flex-row transition-all hover:shadow-2xl hover:shadow-gray-200/60">
                
                {/* Left side: Specification */}
                <div className="flex-1 p-10 lg:p-12">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="px-4 py-1.5 rounded-full bg-gray-900 text-white text-[10px] font-black tracking-widest uppercase">
                      Poster {posterId < 10 ? `0${posterId}` : posterId}
                    </div>
                    <div className="h-[1px] flex-1 bg-gray-100"></div>
                  </div>
                  
                  <div className="prose prose-slate max-w-none 
                    prose-headings:text-gray-900 prose-headings:font-black 
                    prose-p:text-gray-600 prose-p:leading-relaxed prose-p:text-sm
                    prose-strong:text-gray-900 prose-strong:font-bold
                    prose-pre:bg-gray-50 prose-pre:text-gray-600 prose-pre:text-xs prose-pre:rounded-2xl">
                     <ReactMarkdown 
                        components={{
                          h2: ({node, ...props}) => <h3 className="text-2xl mb-6 font-black" {...props} />,
                        }}
                     >
                       {posterText}
                     </ReactMarkdown>
                  </div>
                </div>

                {/* Right side: Preview Area (Fixed 3:4 Ratio) */}
                <div className="w-full lg:w-[480px] bg-[#F9FAFB] p-10 lg:p-12 flex flex-col border-t lg:border-t-0 lg:border-l border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Visual Preview</span>
                    {image && !isLoading && (
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
                        Render Ready
                      </span>
                    )}
                  </div>

                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-white border border-gray-200 group">
                    {image ? (
                      <>
                        <img 
                          src={`data:image/jpeg;base64,${image}`} 
                          alt={`Poster ${posterId}`} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm flex flex-col items-center justify-center space-y-4">
                           <a 
                             href={`data:image/jpeg;base64,${image}`} 
                             download={`campaign_poster_${posterId}.jpg`}
                             className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold text-xs shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center"
                           >
                             <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                             下载作品
                           </a>
                           <button 
                             onClick={() => onGeneratePosterImage(index, posterText)}
                             className="text-white text-[10px] font-bold uppercase tracking-widest hover:underline"
                           >
                             重新绘制此方案
                           </button>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                        {isLoading ? (
                          <div className="flex flex-col items-center">
                            <div className="relative w-16 h-16 mb-6">
                              <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                              <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            </div>
                            <h4 className="text-blue-600 font-bold text-sm mb-1">正在构思画面...</h4>
                            <p className="text-[10px] text-gray-400 leading-relaxed">正在解析中文提示词并还原产品质感</p>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                              <svg className="w-8 h-8 text-gray-200 group-hover:text-blue-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                            <h4 className="text-gray-900 font-bold text-sm mb-2">生成视觉初稿</h4>
                            <p className="text-[10px] text-gray-400 mb-8 max-w-[180px]">点击下方按钮，AI将根据左侧方案生成一张 3:4 比例的高保真预览海报。</p>
                            <button 
                              onClick={() => onGeneratePosterImage(index, posterText)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl font-bold text-xs shadow-xl shadow-blue-500/20 transition-all hover:-translate-y-1 active:translate-y-0 flex items-center"
                            >
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                              立即生成图片
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {/* Metadata labels */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <p className="text-[8px] text-gray-400 uppercase font-black">Aspect Ratio</p>
                      <p className="text-xs font-bold text-gray-800">3:4 Portrait</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <p className="text-[8px] text-gray-400 uppercase font-black">Model Version</p>
                      <p className="text-xs font-bold text-gray-800">Gemini 2.5 Flash</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Tip */}
        <div className="text-center text-gray-400 text-[10px] py-10">
          <p>© 2024 E-Com Prompt Architect. Powered by Gemini AI.</p>
        </div>
      </div>
    </div>
  );
};
