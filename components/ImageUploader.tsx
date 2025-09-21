
import React, { useCallback } from 'react';

interface ImageUploaderProps {
  imageBase64: string | null;
  onImageUpload: (base64: string, mimeType: string) => void;
  onImageRemove: () => void;
  disabled: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  imageBase64,
  onImageUpload,
  onImageRemove,
  disabled,
}) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        const [header, base64Data] = dataUrl.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
        onImageUpload(base64Data, mimeType);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  return (
    <div className="w-full">
      {!imageBase64 ? (
        <label
          className={`flex justify-center w-full h-32 px-4 transition bg-slate-900 border-2 border-slate-700 border-dashed rounded-md appearance-none ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-slate-500'}`}
        >
          <span className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-4-4V6a4 4 0 014-4h10a4 4 0 014 4v6a4 4 0 01-4 4H7z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16" />
            </svg>
            <span className="font-medium text-gray-400">
              Drop an image or{' '}
              <span className="text-blue-400 underline">browse</span>
            </span>
          </span>
          <input
            type="file"
            name="file_upload"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
            disabled={disabled}
          />
        </label>
      ) : (
        <div className="relative group">
          <img
            src={`data:image/jpeg;base64,${imageBase64}`}
            alt="Upload preview"
            className="w-full h-auto max-h-48 object-contain rounded-md"
          />
          <button
            onClick={onImageRemove}
            disabled={disabled}
            className="absolute top-2 right-2 p-1.5 bg-black bg-opacity-60 rounded-full text-white hover:bg-opacity-80 transition-opacity opacity-0 group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Remove image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
