import React from 'react';
import { AppStep } from '../types';

interface StepIndicatorProps {
  currentStep: AppStep;
}

const steps = [
  { step: AppStep.UPLOAD, label: '上传' },
  { step: AppStep.REVIEW_ANALYSIS, label: '分析' },
  { step: AppStep.SELECT_STYLE, label: '风格' },
  { step: AppStep.RESULT, label: '生成' },
];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8 px-4">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
        {steps.map((s, idx) => {
          const isActive = currentStep >= s.step;
          const isCurrent = currentStep === s.step;
          
          return (
            <div key={idx} className="flex flex-col items-center bg-transparent">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 border-4 border-white ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500'
                } ${isCurrent ? 'ring-2 ring-blue-300 shadow-lg' : ''}`}
              >
                {idx + 1}
              </div>
              <span className={`mt-2 text-xs font-medium ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};