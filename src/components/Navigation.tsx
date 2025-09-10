import { Cog6ToothIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navigation() {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg fixed top-0 left-0 right-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 로고 */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Concept Studio</h1>
            </div>
          </div>

          {/* 메뉴 */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <button className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <QuestionMarkCircleIcon className="h-6 w-6" />
            </button>
            <button className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Cog6ToothIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}