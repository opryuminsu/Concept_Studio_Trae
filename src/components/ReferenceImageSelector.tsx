import { useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface ReferenceImage {
  id: string;
  name: string;
  imageUrl: string;
  category: string;
  prompt: string;
}

interface ReferenceImageSelectorProps {
  selectedImages: string[];
  onImageSelect: (imageId: string) => void;
  onImageDeselect: (imageId: string) => void;
}

const sampleReferenceImages: ReferenceImage[] = [
  {
    id: '1',
    name: 'K-pop 아이돌 스타일',
    category: 'K-pop',
    imageUrl: '/images/references/Kpop.jpeg',
    prompt: 'K-pop 아이돌 스타일의 화려한 헤어와 메이크업, 무대 의상'
  },
  {
    id: '2',
    name: '한국 배우 스타일',
    category: '배우',
    imageUrl: '/images/references/Korean_Actor.jpeg',
    prompt: '한국 배우의 우아하고 세련된 정장 스타일'
  },
  {
    id: '3',
    name: '패션 인플루언서',
    category: '인플루언서',
    imageUrl: '/images/references/Fashion_Influencer.jpeg',
    prompt: '패션 인플루언서의 트렌디한 스트리트 스타일'
  },
  {
    id: '4',
    name: '뷰티 인플루언서',
    category: '인플루언서',
    imageUrl: '/images/references/Beauty_Influencer.jpeg',
    prompt: '뷰티 인플루언서의 완벽한 메이크업과 글로우 스킨'
  },
  {
    id: '5',
    name: '라이프스타일 블로거',
    category: '블로거',
    imageUrl: '/images/references/Lifestyle_Bloger.jpeg',
    prompt: '라이프스타일 블로거의 편안하고 자연스러운 일상 스타일'
  },
  {
    id: '6',
    name: '스트리트 패션',
    category: '패션',
    imageUrl: '/images/references/Street_Fashion.jpeg',
    prompt: '한국 스트리트 패션의 독창적이고 창의적인 스타일'
  },
  {
    id: '7',
    name: '비즈니스 캐주얼',
    category: '비즈니스',
    imageUrl: '/images/references/Business_Casual.jpeg',
    prompt: '한국 비즈니스 캐주얼의 전문적이고 모던한 스타일'
  },
  {
    id: '8',
    name: '웨딩 스타일',
    category: '웨딩',
    imageUrl: '/images/references/Wedding_Style.jpeg',
    prompt: '한국 웨딩 스타일의 우아하고 로맨틱한 신부 룩'
  },
  {
    id: '9',
    name: '스포츠 캐주얼',
    category: '스포츠',
    imageUrl: '/images/references/Sports_Casual.jpeg',
    prompt: '한국 스포츠 캐주얼의 건강하고 활동적인 스타일'
  },
  {
    id: '10',
    name: '빈티지 스타일',
    category: '빈티지',
    imageUrl: '/images/references/Vintage_Style.jpeg',
    prompt: '한국 빈티지 스타일의 레트로하고 클래식한 패션'
  },
  {
    id: '11',
    name: '미니멀 스타일',
    category: '미니멀',
    imageUrl: '/images/references/Minimal_Style.jpeg',
    prompt: '한국 미니멀 스타일의 깔끔하고 심플한 패션'
  },
  {
    id: '12',
    name: '파티 룩',
    category: '파티',
    imageUrl: '/images/references/Party_Look.jpeg',
    prompt: '한국 파티 룩의 화려하고 세련된 이브닝 스타일'
  }
];

export default function ReferenceImageSelector({ 
  selectedImages, 
  onImageSelect, 
  onImageDeselect 
}: ReferenceImageSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const categories = ['전체', ...Array.from(new Set(sampleReferenceImages.map(img => img.category)))];
  
  const filteredImages = selectedCategory === '전체' 
    ? sampleReferenceImages 
    : sampleReferenceImages.filter(img => img.category === selectedCategory);

  const handleImageClick = (imageId: string) => {
    if (selectedImages.includes(imageId)) {
      onImageDeselect(imageId);
    } else {
      onImageSelect(imageId);
    }
  };

  const handleImageLoad = (imageId: string) => {
    setLoadingImages(prev => {
      const newSet = new Set(prev);
      newSet.delete(imageId);
      return newSet;
    });
  };

  const handleImageError = (imageId: string) => {
    setLoadingImages(prev => {
      const newSet = new Set(prev);
      newSet.delete(imageId);
      return newSet;
    });
    setFailedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(imageId);
      return newSet;
    });
  };

  const handleImageLoadStart = (imageId: string) => {
    setLoadingImages(prev => {
      const newSet = new Set(prev);
      newSet.add(imageId);
      return newSet;
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">참조 이미지 선택</h2>
          <p className="text-lg text-gray-600 mb-6">
            원하는 스타일의 참조 이미지를 선택해주세요. 최소 1개 이상 선택해야 합니다.
          </p>
          
          {/* 카테고리 필터 */}
          <div className="flex justify-center space-x-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 선택된 이미지 수 표시 */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-600">
            선택된 이미지: <span className="font-semibold text-blue-600">{selectedImages.length}</span>개
            {selectedImages.length === 0 && (
              <span className="text-red-500 ml-2">(최소 1개 이상 선택해주세요)</span>
            )}
          </p>
        </div>

        {/* 이미지 그리드 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((image) => {
            const isSelected = selectedImages.includes(image.id);
            const isLoading = loadingImages.has(image.id);
            const hasFailed = failedImages.has(image.id);
            
            return (
              <div
                key={image.id}
                onClick={() => handleImageClick(image.id)}
                className={`relative cursor-pointer rounded-lg overflow-hidden transition-all duration-200 ${
                  isSelected
                    ? 'ring-4 ring-blue-500 shadow-lg transform scale-105'
                    : 'hover:shadow-md hover:transform hover:scale-102'
                }`}
              >
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                      <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                  )}
                  
                  {hasFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <ExclamationTriangleIcon className="w-12 h-12 mb-2" />
                      <span className="text-xs text-center px-2">이미지를 불러올 수 없습니다</span>
                    </div>
                  ) : (
                    <img
                      src={image.imageUrl}
                      alt={image.name}
                      className="w-full h-full object-cover"
                      onLoadStart={() => handleImageLoadStart(image.id)}
                      onLoad={() => handleImageLoad(image.id)}
                      onError={() => handleImageError(image.id)}
                      loading="lazy"
                    />
                  )}
                </div>
                
                {/* 선택 표시 */}
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-blue-600 rounded-full p-1">
                    <CheckIcon className="h-4 w-4 text-white" />
                  </div>
                )}
                
                {/* 이미지 정보 */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <h3 className="text-white text-sm font-medium">{image.name}</h3>
                  <p className="text-white/80 text-xs">{image.category}</p>
                </div>
                
                {/* 호버 오버레이 */}
                <div className={`absolute inset-0 bg-blue-600/20 transition-opacity ${
                  isSelected ? 'opacity-100' : 'opacity-0 hover:opacity-100'
                }`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}