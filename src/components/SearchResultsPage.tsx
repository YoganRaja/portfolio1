import React, { useState, useEffect } from 'react';
import { Search, Mic, Camera, X, Menu, Settings, Grid, Sparkles, AlertCircle, ArrowUpRight, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import { SEARCH_RESULTS, PERSONAL_INFO, EXPERIENCE_DATA, PROJECTS_DATA, SKILLS_DATA, SUGGESTIONS } from '../data';
import { SearchTab, SearchResult } from '../types';
import SearchResultItem from './SearchResultItem';
import AIOverview from './AIOverview';
import KnowledgePanel from './KnowledgePanel';
import ContactForm from './ContactForm';
import ProjectDashboard from './ProjectDashboard';
import EducationSite from './EducationSite';

interface SearchResultsPageProps {
  initialTab: string;
  onReset: () => void;
}

export default function SearchResultsPage({ initialTab, onReset }: SearchResultsPageProps) {
  const [activeTab, setActiveTab] = useState<SearchTab>(SearchTab.ALL);
  const [searchQuery, setSearchQuery] = useState('RAJA CHERA KESAREE');
  const [showSettingsBanner, setShowSettingsBanner] = useState(true);
  const [searchTime, setSearchTime] = useState('0.42');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>('proj-1');
  const [activeEducationSite, setActiveEducationSite] = useState<'mba' | 'be' | null>(null);

  // Sync initial search tab if passed from home shortcuts
  useEffect(() => {
    if (initialTab && Object.values(SearchTab).includes(initialTab as SearchTab)) {
      setActiveTab(initialTab as SearchTab);
      // If user clicked a direct shortcut, we can update the query to make it feel organic
      if (initialTab !== SearchTab.ALL) {
        setSearchQuery(`raja chera kesaree ${initialTab}`);
      }
    }
  }, [initialTab]);

  if (activeEducationSite) {
    return (
      <EducationSite 
        program={activeEducationSite} 
        onBack={() => {
          setActiveEducationSite(null);
          setActiveTab(SearchTab.EDUCATION);
          setSearchQuery('raja chera kesaree education');
        }} 
      />
    );
  }

  const handleTabChange = (tab: SearchTab) => {
    setActiveTab(tab);
    // Update the search bar input based on tab to mimic actual search engine updates
    if (tab === SearchTab.ALL) {
      setSearchQuery('RAJA CHERA KESAREE');
    } else {
      setSearchQuery(`raja chera kesaree ${tab}`);
    }
    // Randomize search time to look authentic
    setSearchTime((Math.random() * 0.3 + 0.2).toFixed(2));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Detect keywords to change tabs automatically
    const queryLower = searchQuery.toLowerCase();
    if (queryLower.includes('experience') || queryLower.includes('work') || queryLower.includes('job')) {
      setActiveTab(SearchTab.EXPERIENCE);
    } else if (queryLower.includes('project') || queryLower.includes('portfolio') || queryLower.includes('case')) {
      setActiveTab(SearchTab.PROJECTS);
    } else if (queryLower.includes('skill') || queryLower.includes('tool') || queryLower.includes('stack')) {
      setActiveTab(SearchTab.SKILLS);
    } else if (queryLower.includes('education') || queryLower.includes('college') || queryLower.includes('easwari')) {
      setActiveTab(SearchTab.EDUCATION);
    } else if (queryLower.includes('contact') || queryLower.includes('hire') || queryLower.includes('email')) {
      setActiveTab(SearchTab.CONTACT);
    } else {
      setActiveTab(SearchTab.ALL);
    }
    setSearchTime((Math.random() * 0.3 + 0.2).toFixed(2));
  };

  const handleClearQuery = () => {
    setSearchQuery('');
  };

  // Filter main results based on active tab
  const getFilteredResults = (): SearchResult[] => {
    if (activeTab === SearchTab.ALL) {
      return SEARCH_RESULTS;
    }
    return SEARCH_RESULTS.filter(res => res.tab === activeTab);
  };

  return (
    <div className="min-h-screen bg-[#202124] text-[#bdc1c6] font-sans">
      {/* Top Header & Search Bar Bar */}
      <header className="sticky top-0 bg-[#202124] border-b border-[#3c4043] z-30 pt-4 pb-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-grow max-w-3xl">
            {/* Logo */}
            <div
              onClick={onReset}
              className="flex select-none text-2xl font-semibold tracking-tight cursor-pointer pr-2 shrink-0"
              title="Go to Homepage"
            >
              <span className="text-[#4285f4]">G</span>
              <span className="text-[#ea4335]">o</span>
              <span className="text-[#fbbc05]">o</span>
              <span className="text-[#4285f4]">g</span>
              <span className="text-[#34a853]">l</span>
              <span className="text-[#ea4335]">e</span>
            </div>

            {/* Search Input Box */}
            <form onSubmit={handleSearchSubmit} className="flex-grow">
              <div className="relative flex items-center bg-[#303134] hover:bg-[#3c4043] focus-within:bg-[#303134] border border-[#3c4043] focus-within:border-[#8ab4f8] rounded-full h-11 px-4 transition-all">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-grow bg-transparent outline-none border-none text-white text-[15px] pr-12 placeholder-gray-500"
                />

                {/* Right side operations */}
                <div className="flex items-center space-x-2 text-gray-400">
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={handleClearQuery}
                      className="hover:text-white p-1"
                      title="Clear"
                    >
                      <X size={18} />
                    </button>
                  )}
                  <span className="h-5 w-[1px] bg-gray-600"></span>
                  <button type="button" className="text-[#8ab4f8] hover:text-[#9fc3f9] p-1" title="Search by voice">
                    <Mic size={18} />
                  </button>
                  <button type="button" className="text-[#8ab4f8] hover:text-[#9fc3f9] p-1" title="Search with lens">
                    <Camera size={18} />
                  </button>
                  <button type="submit" className="text-[#8ab4f8] hover:text-[#9fc3f9] p-1" title="Submit Search">
                    <Search size={18} />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* User icons right */}
          <div className="hidden md:flex items-center space-x-3 text-[#e8eaed] shrink-0">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors" title="Settings">
              <Settings size={20} />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors" title="Google apps">
              <Grid size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-[#ea4335] text-white font-bold text-sm flex items-center justify-center cursor-pointer shadow-md">
              A
            </div>
          </div>
        </div>

        {/* Search Categories / Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 md:px-44 mt-4 flex items-center overflow-x-auto whitespace-nowrap scrollbar-none gap-6 text-[14px]">
          {Object.values(SearchTab).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`pb-3 px-1 border-b-2 font-medium capitalize flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#8ab4f8] text-[#8ab4f8]'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab === SearchTab.ALL && <Sparkles size={14} className={isActive ? 'text-[#8ab4f8]' : 'text-gray-400'} />}
                {tab}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Results Body */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        {/* Search Statistics */}
        <p className="text-xs text-gray-500 font-mono mb-4 md:pl-36">
          About {getFilteredResults().length + 2} results ({searchTime} seconds)
        </p>

        <div className="flex flex-col lg:flex-row gap-8 justify-between md:pl-36">
          {/* Left Column: Search Results */}
          <div className="flex-grow max-w-[652px] space-y-6">


            {/* Render AI Overview at the top of ALL queries */}
            {activeTab === SearchTab.ALL && <AIOverview />}

            {/* CV SPECIFIC SECTIONS based on the active tab */}
            {activeTab === SearchTab.EXPERIENCE && (
              <div className="space-y-5 bg-[#303134]/10 p-5 rounded-xl border border-[#3c4043]/40">
                <h2 className="text-lg font-bold text-white mb-2">Detailed Work History Timeline</h2>
                <div className="space-y-8 relative before:absolute before:inset-y-2 before:left-[11px] before:w-0.5 before:bg-[#3c4043]">
                  {EXPERIENCE_DATA.map((exp) => (
                    <div key={exp.id} className="relative pl-8">
                      {/* Timeline node */}
                      <span className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-[#303134] border-2 border-[#8ab4f8] flex items-center justify-center text-xs"></span>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-bold text-white text-[16px]">{exp.role}</h3>
                          <span className="text-xs font-mono px-2.5 py-0.5 bg-[#303134] text-gray-300 rounded-full">{exp.period}</span>
                        </div>
                        <p className="text-sm text-[#8ab4f8] font-semibold">{exp.company} &bull; <span className="text-xs text-gray-400 font-normal">{exp.location}</span></p>
                        <ul className="list-disc list-inside space-y-1.5 text-xs text-gray-300 pt-2 pl-1 leading-relaxed">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 pt-3">
                          {exp.skills.map((skill, sIdx) => (
                            <span key={sIdx} className="text-[10px] px-2 py-0.5 bg-white/5 rounded text-gray-400 border border-white/5">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === SearchTab.PROJECTS && (
              <div className="space-y-5">
                <div className="bg-[#303134]/10 p-5 rounded-xl border border-[#3c4043]/40">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-1">
                    <h2 className="text-lg font-bold text-white">Verified Performance Marketing Campaigns</h2>
                    <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/10 font-mono font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                      Real GSC &amp; Semrush Proof
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-6">Click any campaign card to expand and interact with actual Search Console, GA4 &amp; Semrush proof metrics.</p>

                  <div className="space-y-4">
                    {PROJECTS_DATA.map((proj) => {
                      const isExpanded = expandedProjectId === proj.id;
                      return (
                        <div 
                          key={proj.id} 
                          onClick={() => setExpandedProjectId(isExpanded ? null : proj.id)}
                          className={`p-5 bg-[#1f1f1f] rounded-xl border transition-all cursor-pointer flex flex-col justify-between group ${
                            isExpanded 
                              ? 'border-[#8ab4f8] bg-[#1f1f1f]' 
                              : 'border-[#3c4043] hover:border-gray-500'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[10px] font-semibold font-mono text-[#8ab4f8] bg-[#8ab4f8]/10 px-2.5 py-0.5 rounded-full">{proj.category}</span>
                                {proj.dashboardType && (
                                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-500/10">
                                    <BarChart3 size={10} /> Interactive Proof
                                  </span>
                                )}
                              </div>
                              <div className="text-gray-400 group-hover:text-white transition-colors">
                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                              </div>
                            </div>
                            <h3 className="font-bold text-white text-[15px] group-hover:text-[#8ab4f8] transition-colors">{proj.title}</h3>
                            <p className="text-[11px] text-emerald-400 font-mono font-bold bg-emerald-950/20 px-2.5 py-1 rounded inline-block">{proj.metrics}</p>
                            <p className="text-xs text-gray-300 leading-relaxed pt-1">{proj.description}</p>
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5 mt-3">
                            {proj.technologies.map((tech, tIdx) => (
                              <span key={tIdx} className="text-[9px] px-2 py-0.5 bg-white/5 rounded text-gray-400 border border-white/5">
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Render the custom high-fidelity metrics dashboard if expanded */}
                          {isExpanded && proj.dashboardType && (
                            <div onClick={(e) => e.stopPropagation()} className="mt-4 pt-1">
                              <ProjectDashboard type={proj.dashboardType} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === SearchTab.SKILLS && (
              <div className="space-y-5 bg-[#303134]/10 p-5 rounded-xl border border-[#3c4043]/40">
                <h2 className="text-lg font-bold text-white mb-4">Channel & Technical Tool proficiency</h2>
                <div className="space-y-6">
                  {SKILLS_DATA.map((cat, idx) => (
                    <div key={idx} className="space-y-3">
                      <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#8ab4f8] border-b border-white/5 pb-1">{cat.category}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {cat.skills.map((skill, sIdx) => (
                          <div key={sIdx} className="bg-[#1f1f1f] p-3 rounded-lg border border-[#303134] space-y-1.5">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-semibold text-white">{skill.name}</span>
                              <span className="text-[10px] font-mono text-gray-400">{skill.level}%</span>
                            </div>
                            <div className="w-full bg-[#303134] h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-gradient-to-r from-[#4285f4] to-[#8ab4f8] h-full rounded-full transition-all duration-1000"
                                style={{ width: `${skill.level}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === SearchTab.EDUCATION && (
              <div className="space-y-5 bg-[#303134]/10 p-5 rounded-xl border border-[#3c4043]/40 text-[#e8eaed]">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-3 border-b border-white/5 pb-2">
                  <h2 className="text-lg font-bold text-white">Academic Timeline & Research</h2>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/10 font-mono font-semibold flex items-center gap-1.5 animate-pulse">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    Portals Online
                  </span>
                </div>
                
                <p className="text-xs text-gray-400 mb-4">Click either credential card to enter and explore Raja&apos;s interactive institutional portal websites directly.</p>

                <div className="space-y-5">
                  {/* MBA section */}
                  <div 
                    onClick={() => setActiveEducationSite('mba')}
                    className="space-y-2 border-l-2 border-[#4285f4] pl-4 py-3 hover:bg-white/5 rounded-r-xl transition-all cursor-pointer group border-t border-r border-b border-transparent hover:border-[#3c4043]/40"
                  >
                    <span className="text-xs font-mono text-gray-400 flex items-center justify-between">
                      <span>2023 - 2025</span>
                      <span className="text-[10px] text-[#8ab4f8] bg-[#4285f4]/10 px-2.5 py-0.5 rounded-full border border-[#4285f4]/20 opacity-85 group-hover:opacity-100 transition-opacity font-bold">Explore Program Site ↗</span>
                    </span>
                    <h3 className="text-md font-bold text-white group-hover:text-[#8ab4f8] transition-colors">Master of Business Administration (MBA)</h3>
                    <p className="text-sm font-semibold text-[#8ab4f8]">SRM Easwari Engineering College, Chennai</p>
                    <p className="text-xs text-emerald-400 font-mono">Major in Marketing &bull; First Class with Distinction</p>
                    <p className="text-xs text-gray-300 leading-relaxed pt-1">
                      <strong>Thesis:</strong> &ldquo;SIGNIFICANCE OF DIGITAL MARKETING TOOLS IN THE PROMOTION OF E-COMMERCE WEBSITES&rdquo;. Understudied search engine mechanics, on-page visibility factors, and consumer behavior mapping across commercial commerce platforms.
                    </p>
                  </div>

                  {/* BE section */}
                  <div 
                    onClick={() => setActiveEducationSite('be')}
                    className="space-y-2 border-l-2 border-[#34a853] pl-4 py-3 hover:bg-white/5 rounded-r-xl transition-all cursor-pointer group border-t border-r border-b border-transparent hover:border-[#3c4043]/40"
                  >
                    <span className="text-xs font-mono text-gray-400 flex items-center justify-between">
                      <span>2019 - 2023</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950/20 px-2.5 py-0.5 rounded-full border border-emerald-500/10 opacity-85 group-hover:opacity-100 transition-opacity font-bold">Explore Program Site ↗</span>
                    </span>
                    <h3 className="text-md font-bold text-white group-hover:text-emerald-400 transition-colors">Bachelor of Engineering (B.E.)</h3>
                    <p className="text-sm font-semibold text-emerald-400">Anna University Regional Campus - Tirunelveli</p>
                    <p className="text-xs text-gray-400 font-mono">Computer Science and Engineering &bull; First Class</p>
                    <p className="text-xs text-gray-300 leading-relaxed pt-1">
                      President of the Department&apos;s Tech Society. Acquired deep technical base including HTML/CSS, rendering pathways, crawl behaviors, and program logic that facilitates Technical SEO and JavaScript SEO troubleshooting.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === SearchTab.CONTACT && (
              <div className="space-y-5">
                <ContactForm />
              </div>
            )}

            {/* Standard Search Result List Items */}
            <div className="space-y-2 pt-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">Web Search Results</h3>
              {getFilteredResults().map((result) => (
                <SearchResultItem
                  key={result.id}
                  result={result}
                  onTabChange={handleTabChange}
                  onSelectResultDetail={(id) => {
                    if (id === 'res-edu-mba') setActiveEducationSite('mba');
                    if (id === 'res-edu-be') setActiveEducationSite('be');
                  }}
                />
              ))}
            </div>

            {/* Bottom Google OOOOOGLE Pagination styled section */}
            <div className="pt-10 pb-8 flex flex-col items-center space-y-4 border-t border-[#3c4043] select-none">
              <div className="flex text-2xl font-bold tracking-tight">
                <span className="text-[#4285f4]">G</span>
                <span className="text-[#ea4335]">o</span>
                <span className="text-[#fbbc05]">o</span>
                <span className="text-[#fbbc05]">o</span>
                <span className="text-[#fbbc05]">o</span>
                <span className="text-[#fbbc05]">o</span>
                <span className="text-[#fbbc05]">o</span>
                <span className="text-[#4285f4]">g</span>
                <span className="text-[#34a853]">l</span>
                <span className="text-[#ea4335]">e</span>
              </div>
              <div className="flex gap-2 text-xs text-gray-400">
                <span className="hover:underline cursor-pointer text-[#8ab4f8]">1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>Next</span>
              </div>
            </div>
          </div>

          {/* Right Column: Google Knowledge Graph Panel */}
          <div className="shrink-0 lg:w-[368px] hidden lg:block">
            <KnowledgePanel onSearchConcept={(concept) => {
              if (concept === 'experience') handleTabChange(SearchTab.EXPERIENCE);
              else if (concept === 'projects') handleTabChange(SearchTab.PROJECTS);
              else if (concept === 'skills') handleTabChange(SearchTab.SKILLS);
              else if (concept === 'education') handleTabChange(SearchTab.EDUCATION);
            }} />
          </div>
        </div>
      </main>

      {/* Footer (Matches desktop results footer) */}
      <footer className="bg-[#171717] border-t border-[#3c4043] text-xs text-gray-400 py-4 px-6 mt-16">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex items-center gap-1.5 text-gray-500 font-mono text-[11px]">
            <AlertCircle size={12} className="text-gray-600" />
            <span>Search query mapped dynamically to portfolio data structure.</span>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-[#303134] pt-3">
            <div className="flex space-x-4">
              <span>Chennai, Tamil Nadu, India</span>
              <span className="text-[#8ab4f8] hover:underline cursor-pointer" onClick={onReset}>From your IP address</span>
            </div>
            <div className="flex space-x-5">
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">Contact</a>
              <span>Privacy</span>
              <span>Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
