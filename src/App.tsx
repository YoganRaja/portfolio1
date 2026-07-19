import { useState } from 'react';
import SearchHomepage from './components/SearchHomepage';
import SearchResultsPage from './components/SearchResultsPage';

export default function App() {
  const [view, setView] = useState<'homepage' | 'results'>('homepage');
  const [initialTab, setInitialTab] = useState<string>('all');

  const handleSearch = (query: string) => {
    // Determine if the search query relates to a specific section shortcut
    const queryLower = query.toLowerCase();
    if (queryLower === 'experience' || queryLower.includes('work') || queryLower.includes('experience')) {
      setInitialTab('experience');
    } else if (queryLower === 'projects' || queryLower.includes('project') || queryLower.includes('case')) {
      setInitialTab('projects');
    } else if (queryLower === 'skills' || queryLower.includes('skill') || queryLower.includes('tool')) {
      setInitialTab('skills');
    } else if (queryLower === 'education' || queryLower.includes('college') || queryLower.includes('easwari')) {
      setInitialTab('education');
    } else if (queryLower === 'contact' || queryLower.includes('hire') || queryLower.includes('email')) {
      setInitialTab('contact');
    } else {
      setInitialTab('all');
    }
    setView('results');
  };

  const handleReset = () => {
    setInitialTab('all');
    setView('homepage');
  };

  return (
    <div className="min-h-screen bg-[#1f1f1f]">
      {view === 'homepage' ? (
        <SearchHomepage onSearch={handleSearch} />
      ) : (
        <SearchResultsPage initialTab={initialTab} onReset={handleReset} />
      )}
    </div>
  );
}
