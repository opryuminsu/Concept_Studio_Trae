import { useState } from 'react';
import { PencilIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface PromptInputSectionProps {
  customPrompt: string;
  onPromptChange: (prompt: string) => void;
}

export default function PromptInputSection({ customPrompt, onPromptChange }: PromptInputSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClear = () => {
    onPromptChange('');
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-700 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            추가 프롬프트 입력
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            원하는 스타일이나 세부사항을 추가로 설명해주세요
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <PencilIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                커스텀 프롬프트
              </span>
            </div>
            {customPrompt && (
              <button
                onClick={handleClear}
                className="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
              >
                <XMarkIcon className="h-4 w-4" />
                <span>지우기</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            <textarea
              value={customPrompt}
              onChange={(e) => onPromptChange(e.target.value)}
              placeholder="예: 밝은 조명으로, 미소를 지으며, 캐주얼한 분위기로..."
              className="w-full h-32 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none transition-colors"
              onFocus={() => setIsExpanded(true)}
              onBlur={() => setIsExpanded(false)}
            />
            
            {(isExpanded || customPrompt) && (
              <div className="text-xs text-gray-500 dark:text-gray-400">
                <p>💡 팁: 구체적이고 상세한 설명일수록 더 정확한 결과를 얻을 수 있습니다.</p>
                <p>예시: "자연스러운 미소", "따뜻한 조명", "캐주얼한 의상" 등</p>
              </div>
            )}
          </div>

          {customPrompt && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start space-x-2">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                    입력된 프롬프트:
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 whitespace-pre-wrap">
                    {customPrompt}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}