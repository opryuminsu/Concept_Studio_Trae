import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { CloudArrowUpIcon, XMarkIcon, PhotoIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface ImageUploadSectionProps {
  uploadedImage: File | null;
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
}

export default function ImageUploadSection({ 
  uploadedImage, 
  onImageUpload, 
  onImageRemove 
}: ImageUploadSectionProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setError(null);
    
    // 거부된 파일이 있는 경우 에러 처리
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.errors.some((e: any) => e.code === 'file-too-large')) {
        setError('파일 크기가 너무 큽니다. 10MB 이하의 파일을 선택해주세요.');
      } else if (rejection.errors.some((e: any) => e.code === 'file-invalid-type')) {
        setError('지원하지 않는 파일 형식입니다. 이미지 파일만 업로드 가능합니다.');
      } else {
        setError('파일 업로드 중 오류가 발생했습니다.');
      }
      return;
    }
    
    const file = acceptedFiles[0];
    if (file) {
      setIsLoading(true);
      
      // 파일 크기 검증 (10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('파일 크기가 너무 큽니다. 10MB 이하의 파일을 선택해주세요.');
        setIsLoading(false);
        return;
      }
      
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result as string);
        onImageUpload(file);
        setIsLoading(false);
      };
      reader.onerror = () => {
        setError('파일을 읽는 중 오류가 발생했습니다.');
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled: isLoading
  });

  const handleRemove = () => {
    onImageRemove();
    setPreview(null);
    setError(null);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">인풋 이미지 업로드</h2>
          <p className="text-lg text-gray-600">
            처리하고 싶은 이미지를 업로드해주세요. 드래그 앤 드롭 또는 클릭하여 선택할 수 있습니다.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* 에러 메시지 */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <ExclamationTriangleIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-red-800 mb-1">업로드 오류</p>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}
          
          {!uploadedImage ? (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
                isLoading
                  ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
                  : isDragActive
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400 hover:bg-gray-100'
              }`}
            >
              <input {...getInputProps()} />
              {isLoading ? (
                <>
                  <div className="w-16 h-16 mx-auto mb-4">
                    <div className="w-full h-full border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
                  </div>
                  <p className="text-xl font-medium text-gray-700 mb-2">파일을 처리하고 있습니다...</p>
                </>
              ) : (
                <>
                  <CloudArrowUpIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                  <p className="text-xl font-medium text-gray-700 mb-2">
                    {isDragActive ? '이미지를 여기에 놓아주세요' : '이미지를 드래그하거나 클릭하여 업로드'}
                  </p>
                  <p className="text-gray-500 mb-2">
                    JPEG, PNG, GIF, BMP, WebP 형식을 지원합니다
                  </p>
                  <p className="text-sm text-gray-400">
                    최대 파일 크기: 10MB
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <PhotoIcon className="h-5 w-5 mr-2" />
                  업로드된 이미지
                </h3>
                <button
                  onClick={handleRemove}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>
              
              {preview && (
                <div className="mb-4">
                  <img
                    src={preview}
                    alt="업로드된 이미지"
                    className="w-full max-h-96 object-contain rounded-lg border"
                  />
                </div>
              )}
              
              <div className="text-sm text-gray-600">
                <p><strong>파일명:</strong> {uploadedImage.name}</p>
                <p><strong>크기:</strong> {(uploadedImage.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}