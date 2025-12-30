import React from 'react';
import { ProductAnalysis } from '../types';

interface AnalysisViewProps {
  analysis: ProductAnalysis;
  onConfirm: () => void;
  onRetake: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis, onConfirm, onRetake }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-blue-50 px-8 py-6 border-b border-blue-100">
        <h2 className="text-2xl font-bold text-gray-800">📦 产品识别报告</h2>
        <p className="text-gray-600 text-sm mt-1">AI已自动提取产品关键信息，请确认无误后继续。</p>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">品牌信息</label>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-xl font-bold text-gray-900">{analysis.brandName.chinese}</span>
              <span className="text-lg text-gray-600 font-medium">{analysis.brandName.english}</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">产品类型 & 规格</label>
            <p className="mt-1 text-gray-800 font-medium">{analysis.productType}</p>
            <p className="text-gray-500 text-sm">{analysis.specs}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">核心卖点</label>
            <ul className="mt-2 space-y-2">
              {analysis.sellingPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">配色方案</label>
            <div className="mt-2 flex flex-wrap gap-3">
              {analysis.colors.main.map((color, i) => (
                <span key={`main-${i}`} className="inline-flex items-center px-3 py-1 rounded-full border border-gray-200 text-xs font-medium bg-gray-50 text-gray-800">
                  <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: color.match(/#[0-9a-f]{6}|#[0-9a-f]{3}/i)?.[0] || '#ccc' }}></span>
                  {color} (主)
                </span>
              ))}
              {analysis.colors.auxiliary.map((color, i) => (
                <span key={`aux-${i}`} className="inline-flex items-center px-3 py-1 rounded-full border border-gray-200 text-xs font-medium bg-gray-50 text-gray-600">
                   <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: color.match(/#[0-9a-f]{6}|#[0-9a-f]{3}/i)?.[0] || '#ccc' }}></span>
                  {color} (辅)
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">设计分析</label>
            <div className="mt-2 bg-gray-50 p-4 rounded-lg text-sm space-y-2 border border-gray-100">
              <p><span className="font-semibold text-gray-700">风格：</span> {analysis.designStyle}</p>
              <p><span className="font-semibold text-gray-700">受众：</span> {analysis.targetAudience}</p>
              <p><span className="font-semibold text-gray-700">调性：</span> {analysis.brandTone}</p>
              <p><span className="font-semibold text-gray-700">亮点：</span> {analysis.packagingHighlights}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 px-8 py-5 border-t border-gray-100 flex justify-between items-center">
        <button 
          onClick={onRetake}
          className="text-gray-500 hover:text-gray-700 text-sm font-medium px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ← 重新上传
        </button>
        <button 
          onClick={onConfirm}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          确认并选择风格 →
        </button>
      </div>
    </div>
  );
};