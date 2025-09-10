import { ArrowRightIcon } from '@heroicons/react/24/outline';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 text-white py-20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Concept Studio
        </h1>
        <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
          인풋 이미지와 참조 이미지를 조합하여 새로운 창작물을 만들어보세요.
          직관적인 드래그 앤 드롭 인터페이스로 쉽고 빠르게 이미지를 처리할 수 있습니다.
        </p>
        <button
          onClick={onGetStarted}
          className="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-100 text-blue-600 dark:text-blue-700 font-semibold rounded-lg hover:bg-gray-100 dark:hover:bg-gray-200 transition-colors shadow-lg"
        >
          시작하기
          <ArrowRightIcon className="ml-2 h-5 w-5" />
        </button>
      </div>
    </section>
  );
}