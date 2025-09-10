import { useState } from 'react';
import { generateImage, GenerateImageRequest, GenerateImageResponse } from '@/services/geminiApi';

export interface ImageGenerationResult {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

export function useImageGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ImageGenerationResult | null>(null);
  const [generationComplete, setGenerationComplete] = useState(false);

  const generateImageFromFiles = async (
    inputImage: File,
    referenceImageUrls: string[],
    prompt: string
  ): Promise<void> => {
    if (!inputImage) {
      setResult({
        success: false,
        error: 'Input image is required'
      });
      return;
    }

    setIsGenerating(true);
    setResult(null);
    setGenerationComplete(false);

    try {
      const request: GenerateImageRequest = {
        inputImage,
        referenceImages: referenceImageUrls,
        prompt
      };

      const response: GenerateImageResponse = await generateImage(request);
      
      setResult({
        success: response.success,
        imageUrl: response.imageUrl,
        error: response.error
      });
    } catch (error) {
      console.error('Error in generateImageFromFiles:', error);
      setResult({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      });
    } finally {
      setIsGenerating(false);
      setGenerationComplete(true);
    }
  };

  const reset = () => {
    setResult(null);
    setIsGenerating(false);
    setGenerationComplete(false);
  };

  return {
    isGenerating,
    result,
    generationComplete,
    generateImageFromFiles,
    reset
  };
}
