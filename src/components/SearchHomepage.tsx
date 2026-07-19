import React, { useState, useEffect } from 'react';
import { Search, Mic, Camera, Plus, CornerDownLeft, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface SearchHomepageProps {
  onSearch: (query: string) => void;
}

export default function SearchHomepage({ onSearch }: SearchHomepageProps) {
  const [query, setQuery] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const targetText = 'RAJA CHERA KESAREE';

  // Typing animation
  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < targetText.length) {
        setQuery((prev) => prev + targetText.charAt(index));
        index++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 120); // Natural typing speed

    return () => clearInterval(typingInterval);
  }, []);

  // No automatic search trigger. The user must manually click or press enter.

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch(query || targetText);
    }
  };

  const handleSearchClick = () => {
    onSearch(query || targetText);
  };

  const handleSkip = () => {
    onSearch(targetText);
  };

  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white flex flex-col justify-between font-sans relative overflow-hidden">
      {/* Top Header */}
      <header className="flex justify-between items-center px-6 py-4 text-sm text-[#e8eaed]">
        <div className="flex items-center space-x-2">
          {/* Subtle info label */}
          <span className="text-xs bg-[#303134] text-gray-400 px-2.5 py-1 rounded-full font-mono flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Portfolio Mode Active
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            referrerPolicy="no-referrer"
            className="hover:underline cursor-pointer"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:underline cursor-pointer"
          >
            Email
          </a>
          {/* Apps Grid Icon */}
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Google apps">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM6 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
          {/* Avatar Icon */}
          <div className="w-8 h-8 rounded-full bg-[#c2e7ff] text-[#001d35] font-bold text-sm flex items-center justify-center cursor-pointer shadow-sm">
            R
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 -mt-16">
        {/* Authentic Google styled multi-colored logo */}
        <div className="flex select-none mb-8 text-7xl md:text-8xl font-medium tracking-tight">
          <span className="text-[#4285f4]">G</span>
          <span className="text-[#ea4335]">o</span>
          <span className="text-[#fbbc05]">o</span>
          <span className="text-[#4285f4]">g</span>
          <span className="text-[#34a853]">l</span>
          <span className="text-[#ea4335]">e</span>
        </div>

        {/* Search Bar Container */}
        <div className="w-full max-w-2xl relative">
          <div className="w-full bg-[#303134] hover:bg-[#3c4043] focus-within:bg-[#303134] border border-[#303134] focus-within:border-[#5f6368] rounded-full h-[54px] px-4 flex items-center shadow-lg transition-all">
            {/* Left Plus icon resembling Chrome/Ask Google */}
            <div className="text-gray-400 mr-3">
              <Search size={20} className="text-gray-400" />
            </div>

            {/* Input Field showing the auto-typing effect */}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-grow bg-transparent outline-none border-none text-white text-[16px] placeholder-gray-500"
              placeholder="Search or type URL"
              autoFocus
            />

            {/* Right Icons */}
            <div className="flex items-center space-x-3.5 pr-2">
              <button className="text-[#8ab4f8] hover:text-[#9fc3f9] p-1.5 rounded-full hover:bg-white/5 transition-colors" title="Search by voice">
                <Mic size={20} />
              </button>
              <button className="text-[#8ab4f8] hover:text-[#9fc3f9] p-1.5 rounded-full hover:bg-white/5 transition-colors" title="Search with lens">
                <Camera size={20} />
              </button>
              {/* AI Mode badge */}
              <div className="bg-[#1e1f20] hover:bg-white/5 border border-white/10 rounded-full py-1 px-3 flex items-center space-x-1 cursor-pointer transition-colors group">
                <Sparkles size={13} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-medium text-indigo-300">AI Mode</span>
              </div>
            </div>
          </div>

          {/* Typing Cursor & Helper Text */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-14 flex flex-col items-center space-y-2 w-max">
            {!isTypingComplete ? (
              <span className="text-xs text-gray-500 font-mono flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-3 bg-indigo-400 animate-pulse"></span>
                Autotyping query...
              </span>
            ) : (
              <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 shadow-sm animate-pulse">
                Press Enter or click Google Search below <CornerDownLeft size={12} className="text-emerald-400 animate-bounce" />
              </span>
            )}
          </div>
        </div>

        {/* Search Buttons */}
        <div className="mt-20 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleSearchClick}
            className="px-4 py-2 bg-[#303134] hover:bg-[#3c4043] hover:border-[#5f6368] border border-transparent rounded-md text-sm font-medium transition-colors cursor-pointer"
          >
            Google Search
          </button>
          <button
            onClick={handleSearchClick}
            className="px-4 py-2 bg-[#303134] hover:bg-[#3c4043] hover:border-[#5f6368] border border-transparent rounded-md text-sm font-medium transition-colors cursor-pointer text-[#8ab4f8]"
          >
            I&apos;m Feeling Lucky
          </button>
        </div>

        {/* Chrome shortcuts style grid */}
        <div className="mt-12 w-full max-w-xl">
          <p className="text-center text-xs text-gray-500 mb-4 font-mono uppercase tracking-wider">Quick Resume Navigators</p>
          <div className="grid grid-cols-4 gap-4 justify-items-center">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#303134] group-hover:bg-[#3c4043] flex items-center justify-center transition-colors shadow-md border border-white/5">
                <svg className="w-5 h-5 fill-[#8ab4f8]" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </div>
              <span className="text-[11px] text-gray-400 mt-2 text-center group-hover:text-white transition-colors truncate max-w-[80px]">LinkedIn</span>
            </a>

            <div
              onClick={() => onSearch('projects')}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#303134] group-hover:bg-[#3c4043] flex items-center justify-center transition-colors shadow-md border border-white/5">
                <svg className="w-5 h-5 fill-[#8ab4f8]" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.25z"/>
                </svg>
              </div>
              <span className="text-[11px] text-gray-400 mt-2 text-center group-hover:text-white transition-colors truncate max-w-[80px]">Projects</span>
            </div>

            <div
              onClick={() => onSearch('skills')}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#303134] group-hover:bg-[#3c4043] flex items-center justify-center transition-colors shadow-md border border-white/5">
                <Plus size={20} className="text-[#8ab4f8]" />
              </div>
              <span className="text-[11px] text-gray-400 mt-2 text-center group-hover:text-white transition-colors truncate max-w-[80px]">Skills</span>
            </div>

            <div
              onClick={() => onSearch('contact')}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#303134] group-hover:bg-[#3c4043] flex items-center justify-center transition-colors shadow-md border border-white/5">
                <svg className="w-5 h-5 fill-[#8ab4f8]" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <span className="text-[11px] text-gray-400 mt-2 text-center group-hover:text-white transition-colors truncate max-w-[80px]">Contact</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#171717] border-t border-[#303134] text-xs text-gray-400 py-3 px-6 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
        <div className="flex space-x-4">
          <span>India</span>
          <span className="text-gray-600">|</span>
          <span className="text-[#8ab4f8]">Easwari Alumni Network</span>
        </div>
        <div className="flex space-x-6">
          <span>Google dark-mode portfolio theme</span>
          <span>Terms & Credits</span>
        </div>
      </footer>
    </div>
  );
}
