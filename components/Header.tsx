
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="p-4 md:p-6 text-center border-b border-slate-700 shadow-lg">
      <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        AI Video Creator
      </h1>
      <p className="text-slate-400 mt-2">Bring your ideas to life with generative video</p>
    </header>
  );
};
