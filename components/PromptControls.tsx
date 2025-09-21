
import React from 'react';
import { ImageUploader } from './ImageUploader';

interface PromptControlsProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  imageBase64: string | null;
  onImageUpload: (base64: string, mimeType: string) => void;
  onImageRemove: () => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const PromptControls: React.FC<PromptControlsProps> = ({
  prompt,
  setPrompt,
  imageBase64,
  onImageUpload,
  onImageRemove,
  onGenerate,
  isLoading,
}) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-xl flex flex-col gap-6">
      <div>
        <label htmlFor="prompt" className="block text-lg font-semibold mb-2 text-slate-300">
          1. Describe your video
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A neon hologram of a cat driving a sports car at top speed"
          className="w-full h-32 p-3 bg-slate-900 border border-slate-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-200 placeholder-slate-500"
          disabled={isLoading}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2 text-slate-300">
          2. Add a starting image (Optional)
        </h2>
        <ImageUploader
          imageBase64={imageBase64}
          onImageUpload={onImageUpload}
          onImageRemove={onImageRemove}
          disabled={isLoading}
        />
      </div>
      
      <button
        onClick={onGenerate}
        disabled={!prompt || isLoading}
        className="w-full py-3 px-6 bg-blue-600 text-white font-bold text-lg rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 ease-in-out flex items-center justify-center gap-2 shadow-lg"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : '✨ Generate Video'}
      </button>
    </div>
  );
};
