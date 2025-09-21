
import React from 'react';
import { GenerationState } from '../types';
import { Loader } from './Loader';

interface VideoDisplayProps {
  state: GenerationState;
  videoUrl: string | null;
  error: string | null;
}

export const VideoDisplay: React.FC<VideoDisplayProps> = ({ state, videoUrl, error }) => {
  const renderContent = () => {
    switch (state) {
      case GenerationState.IDLE:
        return (
          <div className="text-center text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <p className="mt-4 text-lg">Your generated video will appear here.</p>
          </div>
        );
      case GenerationState.GENERATING:
        return <Loader />;
      case GenerationState.SUCCESS:
        if (videoUrl) {
          return (
            <div className="flex flex-col items-center gap-4">
              <video
                src={videoUrl}
                controls
                autoPlay
                loop
                className="w-full rounded-lg shadow-2xl"
              />
              <a
                href={videoUrl}
                download="ai-generated-video.mp4"
                className="w-full md:w-auto text-center py-2 px-6 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                Download Video
              </a>
            </div>
          );
        }
        return <div className="text-red-400">Video URL is missing.</div>;
      case GenerationState.ERROR:
        return (
          <div className="text-center text-red-400 bg-red-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Generation Failed</h3>
            <p>{error || 'An unknown error occurred.'}</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-xl flex items-center justify-center min-h-[300px] lg:min-h-full">
      {renderContent()}
    </div>
  );
};
