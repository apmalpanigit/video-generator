
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptControls } from './components/PromptControls';
import { VideoDisplay } from './components/VideoDisplay';
import { generateVideo } from './services/geminiService';
import { GenerationState } from './types';

function App() {
  const [prompt, setPrompt] = useState<string>('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);

  const [generationState, setGenerationState] = useState<GenerationState>(GenerationState.IDLE);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback((newImageBase64: string, newMimeType: string) => {
    setImageBase64(newImageBase64);
    setMimeType(newMimeType);
  }, []);

  const handleImageRemove = useCallback(() => {
    setImageBase64(null);
    setMimeType(null);
  }, []);

  const handleGenerate = async () => {
    if (!prompt || generationState === GenerationState.GENERATING) {
      return;
    }

    setGenerationState(GenerationState.GENERATING);
    setError(null);
    setVideoUrl(null);

    try {
      const url = await generateVideo(prompt, imageBase64, mimeType);
      setVideoUrl(url);
      setGenerationState(GenerationState.SUCCESS);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(err);
      setError(errorMessage);
      setGenerationState(GenerationState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <PromptControls
            prompt={prompt}
            setPrompt={setPrompt}
            imageBase64={imageBase64}
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
            onGenerate={handleGenerate}
            isLoading={generationState === GenerationState.GENERATING}
          />
          <VideoDisplay
            state={generationState}
            videoUrl={videoUrl}
            error={error}
          />
        </div>
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Powered by Google Gemini API</p>
      </footer>
    </div>
  );
}

export default App;
