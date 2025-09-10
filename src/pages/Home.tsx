import { useState, useRef } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ImageUploadSection from '@/components/ImageUploadSection';
import ReferenceImageSelector from '@/components/ReferenceImageSelector';
import PromptInputSection from '@/components/PromptInputSection';
import ResultPreviewSection from '@/components/ResultPreviewSection';

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [selectedReferenceImages, setSelectedReferenceImages] = useState<string[]>([]);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  
  // 섹션 참조를 위한 ref들
  const uploadSectionRef = useRef<HTMLDivElement>(null);
  const referenceSectionRef = useRef<HTMLDivElement>(null);
  const promptSectionRef = useRef<HTMLDivElement>(null);
  const resultSectionRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageUpload = (file: File) => {
    setUploadedImage(file);
    // 이미지 업로드 후 참조 이미지 선택 섹션으로 스크롤
    setTimeout(() => {
      referenceSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  const handleImageRemove = () => {
    setUploadedImage(null);
  };

  const handleReferenceImageSelect = (imageId: string) => {
    setSelectedReferenceImages(prev => [...prev, imageId]);
    // 첫 번째 참조 이미지 선택 후 프롬프트 섹션으로 스크롤
    if (selectedReferenceImages.length === 0) {
      setTimeout(() => {
        promptSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  };

  const handleReferenceImageDeselect = (imageId: string) => {
    setSelectedReferenceImages(prev => prev.filter(id => id !== imageId));
  };

  const handleNewProject = () => {
    setUploadedImage(null);
    setSelectedReferenceImages([]);
    setCustomPrompt('');
    // 페이지 상단으로 스크롤
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navigation />
      
      <HeroSection onGetStarted={handleGetStarted} />
      
      <div ref={uploadSectionRef}>
        <ImageUploadSection
          uploadedImage={uploadedImage}
          onImageUpload={handleImageUpload}
          onImageRemove={handleImageRemove}
        />
      </div>
      
      <div ref={referenceSectionRef}>
        <ReferenceImageSelector
          selectedImages={selectedReferenceImages}
          onImageSelect={handleReferenceImageSelect}
          onImageDeselect={handleReferenceImageDeselect}
        />
      </div>
      
      <div ref={promptSectionRef}>
        <PromptInputSection
          customPrompt={customPrompt}
          onPromptChange={setCustomPrompt}
        />
      </div>
      
      <div ref={resultSectionRef}>
        <ResultPreviewSection
          inputImage={uploadedImage}
          selectedReferenceImages={selectedReferenceImages}
          customPrompt={customPrompt}
          onNewProject={handleNewProject}
        />
      </div>
    </div>
  );
}