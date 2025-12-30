import React, { useState } from 'react';
import { VISUAL_STYLES, TYPOGRAPHY_STYLES } from '../constants';
import { StyleOption, TypographyOption } from '../types';

interface StyleSelectionProps {
  onNext: (style: StyleOption, typo: TypographyOption) => void;
  onBack: () => void;
}

export const StyleSelection: React.FC<StyleSelectionProps> = ({ onNext, onBack }) => {
  const [selectedStyle, setSelectedStyle] = useState<StyleOption | null>(null);
  const [selectedTypo, setSelectedTypo] = useState<TypographyOption | null>(null);

  const handleNext = () => {
    if (selectedStyle && selectedTypo) {
      onNext(selectedStyle, selectedTypo);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      
      {/* Visual Style Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
          选择视觉风格 (Visual Style)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {VISUAL_STYLES.map((style) => (
            <div
              key={style.id}
              onClick={() => setSelectedStyle(style)}
              className={`cursor-pointer rounded-xl p-5 border-2 transition-all duration-200 relative group
                ${selectedStyle?.id === style.id 
                  ? 'border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-200' 
                  : 'border-gray-100 hover:border-blue-300 hover:shadow-sm'}`}
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">{style.icon}</div>
              <h4 className="font-bold text-gray-900 mb-1">{style.name}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{style.description}</p>
              {selectedStyle?.id === style.id && (
                <div className="absolute top-3 right-3 text-blue-500">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Typography Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="bg-purple-100 text-purple-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
          选择文字排版 (Typography)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {TYPOGRAPHY_STYLES.map((typo) => (
            <div
              key={typo.id}
              onClick={() => setSelectedTypo(typo)}
              className={`cursor-pointer rounded-xl p-5 border-2 transition-all duration-200 relative group
                ${selectedTypo?.id === typo.id 
                  ? 'border-purple-500 bg-purple-50 shadow-md ring-2 ring-purple-200' 
                  : 'border-gray-100 hover:border-purple-300 hover:shadow-sm'}`}
            >
              <div className="flex items-center justify-between mb-2">
                 <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center font-serif font-bold text-gray-700">{typo.icon}</div>
              </div>
              <h4 className="font-bold text-gray-900 mb-1">{typo.name}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{typo.description}</p>
              {selectedTypo?.id === typo.id && (
                <div className="absolute top-3 right-3 text-purple-500">
                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center pt-4">
        <button 
          onClick={onBack}
          className="text-gray-500 hover:text-gray-800 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
        >
          ← 返回分析
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedStyle || !selectedTypo}
          className={`px-10 py-3 rounded-xl font-bold shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0
            ${selectedStyle && selectedTypo 
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-blue-500/30' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'}`}
        >
          开始生成提示词系统 ✨
        </button>
      </div>
    </div>
  );
};