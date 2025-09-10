import { useState, useEffect } from 'react';
import { PlayIcon, ArrowDownTrayIcon, ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { PhotoIcon } from '@heroicons/react/24/solid';
import { useImageGeneration } from '@/hooks/useImageGeneration';

interface ResultPreviewSectionProps {
  inputImage: File | null;
  selectedReferenceImages: string[];
  customPrompt: string;
  onNewProject: () => void;
}

// 참조 이미지 URL 매핑 (ReferenceImageSelector와 동일한 데이터)
const REFERENCE_IMAGE_URLS: Record<string, string> = {
  '1': '/images/references/Kpop.jpeg',
  '2': '/images/references/Korean_Actor.jpeg',
  '3': '/images/references/Fashion_Influencer.jpeg',
  '4': '/images/references/Beauty_Influencer.jpeg',
  '5': '/images/references/Lifestyle_Bloger.jpeg',
  '6': '/images/references/Street_Fashion.jpeg',
  '7': '/images/references/Business_Casual.jpeg',
  '8': '/images/references/Wedding_Style.jpeg',
  '9': '/images/references/Sports_Casual.jpeg',
  '10': '/images/references/Vintage_Style.jpeg',
  '11': '/images/references/Minimal_Style.jpeg',
  '12': '/images/references/Party_Look.jpeg'
};

export default function ResultPreviewSection({ 
  inputImage, 
  selectedReferenceImages, 
  customPrompt,
  onNewProject 
}: ResultPreviewSectionProps) {
  const {
    isGenerating,
    result,
    generateImageFromFiles,
    generationComplete,
    reset
  } = useImageGeneration();

  // 생성 가능 여부 확인
  const canGenerate = inputImage && selectedReferenceImages.length > 0 && !isGenerating;

  // 결과가 변경될 때 완료 상태는 훅에서 관리됨

  const handleGenerate = async () => {
    if (!inputImage || selectedReferenceImages.length === 0) {
      return;
    }

    const referenceUrls = selectedReferenceImages.map(id => REFERENCE_IMAGE_URLS[id]).filter(Boolean);
    
    // Google 베스트 프랙티스에 따른 서술적 프롬프트 생성
    const stylePrompts = {
      '1': 'Transform the person in the input image to match the K-pop idol style shown in the reference image. Create a vibrant, energetic portrait featuring colorful hair with trendy highlights, bold stage makeup with dramatic eye makeup and glossy lips, and a fashionable performance outfit with metallic or sequined details. The person should have a confident, charismatic pose with dynamic lighting that creates a professional studio atmosphere. The overall mood should be youthful, trendy, and full of star quality.',
      '2': 'Recreate the person in the input image with the sophisticated Korean actor aesthetic from the reference image. Design an elegant portrait featuring the person in a perfectly tailored formal suit with clean lines and premium fabric. The styling should emphasize refined masculinity or femininity with subtle, professional makeup and perfectly groomed hair. Set against a clean, minimalist background with soft, even lighting that creates a timeless, sophisticated atmosphere suitable for a high-end portrait session.',
      '3': 'Transform the person in the input image to embody the trendy Korean fashion influencer style shown in the reference image. Create a stylish street fashion look with carefully curated trendy clothing, layered accessories, and contemporary styling. The person should be posed naturally as if for an Instagram photo, with confident body language and a fashionable expression. Use natural outdoor lighting or urban background elements that complement the modern, social media-ready aesthetic.',
      '4': 'Recreate the person in the input image with the flawless Korean beauty influencer look from the reference image. Focus on creating perfect, glowing skin with a dewy finish, expertly applied makeup that enhances natural features, and beautifully styled hair. The lighting should be soft and flattering, creating a luminous, ethereal quality. The overall composition should emphasize natural beauty enhanced by skillful makeup artistry, suitable for beauty content creation.',
      '5': 'Transform the person in the input image to match the cozy Korean lifestyle blogger aesthetic from the reference image. Create a warm, approachable look with comfortable, casual clothing that feels authentic and relatable. Set the scene in a cozy environment like a cafe or home setting with warm, natural lighting that creates an intimate, welcoming atmosphere. The person should have a genuine, friendly expression that conveys the authentic lifestyle content creator vibe.',
      '6': 'Recreate the person in the input image with the bold Korean street fashion style from the reference image. Design a unique, creative outfit that showcases individual style and fashion-forward thinking. Include interesting textures, unexpected color combinations, or avant-garde silhouettes. Set against an urban backdrop with confident, artistic posing that demonstrates personal style and creative expression. The lighting should enhance the edgy, contemporary mood.',
      '7': 'Transform the person in the input image to embody the polished Korean business casual style from the reference image. Create a professional yet approachable look with modern business attire that balances formality with contemporary style. The person should exude confidence and competence, positioned in a modern office environment or clean professional setting. Use crisp, even lighting that conveys professionalism and success.',
      '8': 'Recreate the person in the input image with the elegant Korean wedding style from the reference image. Design a romantic, sophisticated bridal or formal look that blends traditional Korean elements with modern elegance. Include beautiful, flowing fabrics, delicate details, and soft, romantic styling. The lighting should be warm and dreamy, creating a fairy-tale atmosphere that captures the joy and beauty of a special celebration.',
      '9': 'Transform the person in the input image to match the active Korean sports casual style from the reference image. Create an energetic, healthy lifestyle look with high-quality athletic wear that combines functionality with style. The person should appear vibrant and fit, positioned in a gym or outdoor fitness setting. Use dynamic lighting that emphasizes energy, health, and an active lifestyle.',
      '10': 'Recreate the person in the input image with the nostalgic Korean vintage style from the reference image. Design a timeless look that evokes classic fashion eras with carefully chosen retro clothing, vintage-inspired hair and makeup, and classic styling elements. The atmosphere should feel nostalgic and romantic, with warm, film-like lighting that creates the aesthetic of vintage photography.',
      '11': 'Transform the person in the input image to embody the clean Korean minimal style from the reference image. Create a sophisticated, understated look with simple, high-quality clothing in neutral colors and clean lines. The styling should emphasize elegance through simplicity, with perfect fit and subtle details. Use clean, even lighting against a minimal background that reinforces the aesthetic of refined simplicity.',
      '12': 'Recreate the person in the input image with the glamorous Korean party style from the reference image. Design an elegant evening look with sophisticated formal wear, dramatic makeup, and polished styling suitable for upscale events. The person should exude confidence and elegance, with lighting that creates a luxurious, celebratory atmosphere perfect for special occasions.'
    };
    
    let prompt = selectedReferenceImages.map(id => stylePrompts[id as keyof typeof stylePrompts] || 'Based on the style of the reference image, redraw the input image in artistic style').join('. ');
    
    // 커스텀 프롬프트가 있으면 추가
    if (customPrompt.trim()) {
      prompt += `. Additionally: ${customPrompt.trim()}`;
    }
    
    await generateImageFromFiles(inputImage, referenceUrls, prompt);
  };

  const handleDownload = () => {
    if (!result?.imageUrl) return;
    
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `concept-studio-result-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNewProject = () => {
    reset();
    // 생성 완료 상태는 훅에서 관리됨
    onNewProject();
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">결과 미리보기</h2>
          <p className="text-lg text-gray-600">
            인풋 이미지와 참조 이미지를 조합하여 새로운 이미지를 생성합니다.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* 생성 버튼 */}
          <div className="text-center mb-8">

            
            <button
              onClick={handleGenerate}
              disabled={!canGenerate || isGenerating}
              className={`inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all ${
                canGenerate && !isGenerating
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isGenerating ? (
                <>
                  <ArrowPathIcon className="animate-spin h-6 w-6 mr-2" />
                  생성 중...
                </>
              ) : (
                <>
                  <PlayIcon className="h-6 w-6 mr-2" />
                  이미지 생성하기
                </>
              )}
            </button>
            
            {!canGenerate && (
              <p className="text-red-500 text-sm mt-2">
                {!inputImage && '인풋 이미지를 업로드해주세요.'}
                {inputImage && selectedReferenceImages.length === 0 && '참조 이미지를 선택해주세요.'}
              </p>
            )}
          </div>

          {/* 진행률 표시 */}
          {isGenerating && (
            <div className="mb-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-center">
                  <ArrowPathIcon className="animate-spin h-8 w-8 text-blue-600 mr-3" />
                  <span className="text-lg font-medium text-gray-700">이미지를 생성하고 있습니다...</span>
                </div>
              </div>
            </div>
          )}

          {/* 결과 이미지 */}

          {result && result.success && result.imageUrl && (
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                생성된 결과 이미지
              </h3>
              
              <div className="mb-6">
                <img
                  src={result.imageUrl}
                  alt="생성된 결과 이미지"
                  className="w-full max-h-96 object-contain rounded-lg border mx-auto"
                />

              </div>
              
              {/* 액션 버튼들 */}
              <div className="flex justify-center space-x-4">
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                  다운로드
                </button>
                
                <button
                  onClick={handleNewProject}
                  className="inline-flex items-center px-6 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <ArrowPathIcon className="h-5 w-5 mr-2" />
                  새 작업 시작
                </button>
              </div>
            </div>
          )}

          {/* 완료 메시지 */}
          {generationComplete && (
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                <CheckIcon className="h-4 w-4 mr-2" />
                이미지 생성이 완료되었습니다!
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// CheckIcon 컴포넌트 추가
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}