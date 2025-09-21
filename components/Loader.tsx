
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Warming up the digital director...",
  "Setting up the virtual cameras...",
  "Compositing pixels into scenes...",
  "Applying special effects...",
  "Rendering the final cut...",
  "This can take a few minutes...",
  "Polishing the final frames...",
  "Almost there, adding the finishing touches..."
];

export const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-blue-400"></div>
      <p className="mt-6 text-lg font-semibold text-slate-300">Generating Your Masterpiece</p>
      <p className="mt-2 text-slate-400 min-h-[2rem]">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};
