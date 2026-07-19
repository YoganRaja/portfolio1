import React, { useState } from 'react';
import { 
  BarChart2, TrendingUp, CheckCircle, ArrowUpRight, Globe, AlertCircle, 
  Search, ExternalLink, Calendar, Filter, Grid, Info, ChevronDown, 
  Settings, Check, Smartphone, Monitor, Sparkles
} from 'lucide-react';

interface ProjectDashboardProps {
  type: 'gsc_core' | 'gsc_switzerland' | 'semrush_gap' | 'ga4_pyt' | 'ppc_ads' | 'aeo_geo' | 'orm_rep' | 'cro_conv';
}

export default function ProjectDashboard({ type }: ProjectDashboardProps) {
  const [gscTab, setGscTab] = useState<'queries' | 'pages'>('queries');
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'mobile' | 'desktop'>('all');

  if (type === 'gsc_core') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Google Search Console Mock Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-[#ea4335]/10 p-1.5 rounded text-[#ea4335]">
              <BarChart2 size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Google Search Console</div>
              <div className="text-[10px] text-gray-400 font-mono">Performance Report &bull; pickyourtrail.com</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-[#303134] px-2.5 py-1 rounded text-[10px] border border-[#3c4043]">
            <Calendar size={12} className="text-gray-400" />
            <span>Last 3 Months</span>
          </div>
        </div>

        {/* GSC Metric Panels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
          <div className="bg-[#303134] p-2.5 rounded-lg border-l-4 border-[#4285f4] border-t border-r border-b border-[#3c4043] shadow-sm">
            <div className="text-[10px] text-gray-400 flex items-center justify-between">
              <span>Total Clicks</span>
              <input type="checkbox" defaultChecked className="accent-[#4285f4] cursor-not-allowed scale-75" disabled />
            </div>
            <div className="text-lg font-bold text-white mt-1">459K</div>
            <div className="text-[9px] text-emerald-400 font-mono mt-0.5 font-bold">▲ +24% vs Prev</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded-lg border-l-4 border-[#8ab4f8] border-t border-r border-b border-[#3c4043] shadow-sm">
            <div className="text-[10px] text-gray-400 flex items-center justify-between">
              <span>Total Impressions</span>
              <input type="checkbox" defaultChecked className="accent-[#8ab4f8] cursor-not-allowed scale-75" disabled />
            </div>
            <div className="text-lg font-bold text-white mt-1">64M</div>
            <div className="text-[9px] text-emerald-400 font-mono mt-0.5 font-bold">▲ +18.7M growth</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded-lg border-l-4 border-amber-500 border-t border-r border-b border-[#3c4043] shadow-sm opacity-90">
            <div className="text-[10px] text-gray-400 flex items-center justify-between">
              <span>Average CTR</span>
              <input type="checkbox" className="accent-amber-500 cursor-not-allowed scale-75" disabled />
            </div>
            <div className="text-lg font-bold text-white mt-1">0.7%</div>
            <div className="text-[9px] text-gray-400 font-mono mt-0.5">Aligned with scale</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded-lg border-l-4 border-emerald-500 border-t border-r border-b border-[#3c4043] shadow-sm">
            <div className="text-[10px] text-gray-400 flex items-center justify-between">
              <span>Average Position</span>
              <input type="checkbox" defaultChecked className="accent-emerald-500 cursor-not-allowed scale-75" disabled />
            </div>
            <div className="text-lg font-bold text-white mt-1">8.5</div>
            <div className="text-[9px] text-emerald-400 font-mono mt-0.5 font-bold">▼ 20.2 to 8.5 (Better)</div>
          </div>
        </div>

        {/* High-fidelity custom SVG Chart representing organic growth */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-gray-400">Search Click/Impression Growth Timeline</span>
            <div className="flex gap-2 text-[9px] font-mono">
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#4285f4] rounded-full"></span> Clicks</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#8ab4f8] rounded-full"></span> Impressions</span>
            </div>
          </div>
          <div className="h-28 relative">
            <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="25" x2="400" y2="25" stroke="#3c4043" strokeDasharray="2,2" strokeWidth="0.5" />
              <line x1="0" y1="50" x2="400" y2="50" stroke="#3c4043" strokeDasharray="2,2" strokeWidth="0.5" />
              <line x1="0" y1="75" x2="400" y2="75" stroke="#3c4043" strokeDasharray="2,2" strokeWidth="0.5" />
              
              {/* Impressions area/path (purple/light blue) */}
              <path 
                d="M 0 85 Q 40 78 80 72 T 160 55 T 240 38 T 320 22 T 400 15 L 400 100 L 0 100 Z" 
                fill="rgba(138, 180, 248, 0.08)" 
              />
              <path 
                d="M 0 85 Q 40 78 80 72 T 160 55 T 240 38 T 320 22 T 400 15" 
                fill="none" 
                stroke="#8ab4f8" 
                strokeWidth="1.5" 
                strokeLinecap="round"
              />

              {/* Clicks Path (bright blue) */}
              <path 
                d="M 0 90 Q 40 85 80 82 T 160 68 T 240 45 T 320 28 T 400 19" 
                fill="none" 
                stroke="#4285f4" 
                strokeWidth="2" 
                strokeLinecap="round"
              />

              {/* Data points */}
              <circle cx="400" cy="19" r="3" fill="#4285f4" />
              <circle cx="400" cy="15" r="3" fill="#8ab4f8" />
            </svg>
            {/* Absolute positioning tags */}
            <span className="absolute left-1 bottom-1 text-[8px] text-gray-500 font-mono">Oct 2025</span>
            <span className="absolute right-1 bottom-1 text-[8px] text-gray-500 font-mono">Current (Jul 2026)</span>
            <div className="absolute right-3 top-3 bg-[#303134] px-1.5 py-0.5 rounded border border-[#3c4043] text-[8px] text-white font-mono flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              Crawl Bottlenecks Suppressed
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-[#1f1f1f] rounded-lg border border-[#3c4043] overflow-hidden">
          <div className="flex border-b border-[#3c4043] bg-[#303134]">
            <button 
              onClick={() => setGscTab('queries')}
              className={`px-3 py-2 font-bold font-mono text-[10px] uppercase border-b-2 transition-all ${gscTab === 'queries' ? 'border-[#8ab4f8] text-white bg-[#1f1f1f]/40' : 'border-transparent text-gray-400'}`}
            >
              Top Queries
            </button>
            <button 
              onClick={() => setGscTab('pages')}
              className={`px-3 py-2 font-bold font-mono text-[10px] uppercase border-b-2 transition-all ${gscTab === 'pages' ? 'border-[#8ab4f8] text-white bg-[#1f1f1f]/40' : 'border-transparent text-gray-400'}`}
            >
              Top Pages
            </button>
          </div>

          <div className="p-2 space-y-1 font-mono text-[10px]">
            {gscTab === 'queries' ? (
              <>
                <div className="grid grid-cols-3 text-gray-400 pb-1.5 border-b border-white/5 font-sans font-semibold">
                  <span>Search Query</span>
                  <span className="text-right">Clicks</span>
                  <span className="text-right">Impressions</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span>pick your trail</span>
                  <span className="text-right text-[#8ab4f8]">33,100</span>
                  <span className="text-right">412,000</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span>maldives package from india</span>
                  <span className="text-right text-[#8ab4f8]">18,400</span>
                  <span className="text-right">245,000</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span>switzerland tour package</span>
                  <span className="text-right text-[#8ab4f8]">11,900</span>
                  <span className="text-right">2,370,000</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span>europe tour packages</span>
                  <span className="text-right text-[#8ab4f8]">9,200</span>
                  <span className="text-right">1,180,000</span>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-3 text-gray-400 pb-1.5 border-b border-white/5 font-sans font-semibold">
                  <span>Page Path</span>
                  <span className="text-right">Clicks</span>
                  <span className="text-right">Avg. Pos</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span className="truncate pr-1">/ (Homepage)</span>
                  <span className="text-right text-[#8ab4f8]">210,000</span>
                  <span className="text-right text-emerald-400">1.2</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span className="truncate pr-1">/packages</span>
                  <span className="text-right text-[#8ab4f8]">112,000</span>
                  <span className="text-right text-emerald-400">4.5</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span className="truncate pr-1">/packages/switzerland</span>
                  <span className="text-right text-[#8ab4f8]">11,900</span>
                  <span className="text-right text-emerald-400">9.1</span>
                </div>
                <div className="grid grid-cols-3 text-white py-1 hover:bg-white/5 rounded px-1 transition-colors">
                  <span className="truncate pr-1">/packages/maldives</span>
                  <span className="text-right text-[#8ab4f8]">48,000</span>
                  <span className="text-right text-emerald-400">3.8</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'gsc_switzerland') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Google Search Console Mock Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 p-1.5 rounded text-emerald-400">
              <Filter size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">GSC Destination Audit</div>
              <div className="text-[10px] text-[#8ab4f8] font-mono">Page contains: /packages/switzerland</div>
            </div>
          </div>
          <div className="bg-emerald-950/20 px-2 py-0.5 rounded text-[10px] text-emerald-400 border border-emerald-500/20">
            Organic Campaign Success
          </div>
        </div>

        {/* Campaign Growth Metrics comparison block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043]">
            <div className="font-bold text-gray-400 mb-2 font-mono text-[9px] uppercase tracking-wider">Before Destination SEO Campaign</div>
            <div className="grid grid-cols-3 gap-1 text-center">
              <div className="p-1.5 bg-[#303134]/40 rounded">
                <div className="text-[9px] text-gray-400">Clicks</div>
                <div className="text-sm font-bold text-gray-300 font-mono">3.99K</div>
              </div>
              <div className="p-1.5 bg-[#303134]/40 rounded">
                <div className="text-[9px] text-gray-400">Impressions</div>
                <div className="text-sm font-bold text-gray-300 font-mono">871K</div>
              </div>
              <div className="p-1.5 bg-[#303134]/40 rounded">
                <div className="text-[9px] text-gray-400">Position</div>
                <div className="text-sm font-bold text-gray-300 font-mono">9.1</div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-950/20 p-3 rounded-lg border border-emerald-500/30">
            <div className="font-bold text-emerald-400 mb-2 font-mono text-[9px] uppercase tracking-wider flex items-center justify-between">
              <span>Post-Campaign (Verified Proof)</span>
              <span className="bg-emerald-500 text-black text-[8px] font-bold px-1.5 rounded">Growth</span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-center">
              <div className="p-1.5 bg-emerald-900/30 rounded">
                <div className="text-[9px] text-emerald-400/80">Clicks</div>
                <div className="text-sm font-extrabold text-white font-mono">11.9K</div>
                <div className="text-[8px] text-emerald-400 font-bold font-mono">📈 +198%</div>
              </div>
              <div className="p-1.5 bg-emerald-900/30 rounded">
                <div className="text-[9px] text-emerald-400/80">Impressions</div>
                <div className="text-sm font-extrabold text-white font-mono">2.37M</div>
                <div className="text-[8px] text-emerald-400 font-bold font-mono">📈 +172%</div>
              </div>
              <div className="p-1.5 bg-emerald-900/30 rounded">
                <div className="text-[9px] text-emerald-400/80">Position</div>
                <div className="text-sm font-extrabold text-white font-mono">9.1</div>
                <div className="text-[8px] text-emerald-400 font-mono">High Vol</div>
              </div>
            </div>
          </div>
        </div>

        {/* Keyword mappings from Semrush */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-white text-[10px]">Semrush Top Keyword Expansion (285 High-Yield Terms)</span>
            <span className="text-[9px] text-gray-400 font-mono">Subfolder mapping active</span>
          </div>
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="grid grid-cols-4 text-gray-400 pb-1 border-b border-white/5 font-sans">
              <span>Target Keyword</span>
              <span className="text-right">Volume</span>
              <span className="text-right">KD%</span>
              <span className="text-right">Rank</span>
            </div>
            <div className="grid grid-cols-4 text-white py-0.5 hover:bg-white/5 rounded">
              <span className="truncate">switzerland packages</span>
              <span className="text-right">22,200</span>
              <span className="text-right text-amber-400">58%</span>
              <span className="text-right text-emerald-400 font-bold">#3</span>
            </div>
            <div className="grid grid-cols-4 text-white py-0.5 hover:bg-white/5 rounded">
              <span className="truncate">switzerland tour from india</span>
              <span className="text-right">14,800</span>
              <span className="text-right text-amber-400">52%</span>
              <span className="text-right text-emerald-400 font-bold">#4</span>
            </div>
            <div className="grid grid-cols-4 text-white py-0.5 hover:bg-white/5 rounded">
              <span className="truncate">switzerland packages honeymoon</span>
              <span className="text-right">8,100</span>
              <span className="text-right text-emerald-400">42%</span>
              <span className="text-right text-emerald-400 font-bold">#5</span>
            </div>
            <div className="grid grid-cols-4 text-white py-0.5 hover:bg-white/5 rounded">
              <span className="truncate">trip to switzerland cost</span>
              <span className="text-right">9,900</span>
              <span className="text-right text-amber-400">60%</span>
              <span className="text-right text-emerald-400 font-bold">#7</span>
            </div>
          </div>
          <div className="mt-3 text-[9px] text-emerald-400 flex items-center gap-1.5 bg-emerald-950/20 p-2 rounded border border-emerald-500/10 font-sans">
            <CheckCircle size={12} />
            <span>Eliminated duplicate page-level cannibalization across neighboring travel paths.</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'semrush_gap') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Semrush Keyword Gap Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-[#ea4335]/10 p-1.5 rounded text-[#ea4335]">
              <Search size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Semrush Keyword Gap Analyzer</div>
              <div className="text-[10px] text-[#bdc1c6]">Competitive overlap matrix of top high-volume terms</div>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 bg-[#ea4335]/10 text-[#ea4335] rounded font-bold border border-[#ea4335]/20">Competitor Intelligence</span>
        </div>

        {/* Competitor list chips */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          <span className="px-2 py-0.5 bg-emerald-950/40 text-emerald-400 rounded border border-emerald-500/20 font-semibold font-mono text-[9px]">pickyourtrail.com (You)</span>
          <span className="px-2 py-0.5 bg-[#303134] text-gray-300 rounded border border-[#3c4043] font-mono text-[9px]">makemytrip.com</span>
          <span className="px-2 py-0.5 bg-[#303134] text-gray-300 rounded border border-[#3c4043] font-mono text-[9px]">traveltriangle.com</span>
          <span className="px-2 py-0.5 bg-[#303134] text-gray-300 rounded border border-[#3c4043] font-mono text-[9px]">thomascook.in</span>
          <span className="px-2 py-0.5 bg-[#303134] text-gray-300 rounded border border-[#3c4043] font-mono text-[9px]">thrillophilia.com</span>
        </div>

        {/* Semrush top opportunities table */}
        <div className="bg-[#1f1f1f] rounded-lg border border-[#3c4043] overflow-hidden">
          <div className="bg-[#303134] p-2 text-[10px] font-bold text-white font-mono flex items-center justify-between border-b border-[#3c4043]">
            <span>Missing & Weak Keywords Opportunities</span>
            <span className="text-[#8ab4f8] text-[9px] font-normal">Filtered: Vol &gt; 300,000/mo</span>
          </div>
          <div className="p-2 space-y-1.5 font-mono text-[10px]">
            <div className="grid grid-cols-5 text-gray-400 pb-1 border-b border-white/5 font-sans">
              <span className="col-span-2">Organic Search Term</span>
              <span className="text-right">Vol/Mo</span>
              <span className="text-right">KD%</span>
              <span className="text-right">PYT Status</span>
            </div>

            <div className="grid grid-cols-5 text-white py-1 hover:bg-white/5 rounded px-1">
              <span className="col-span-2 text-white font-medium flex items-center gap-1">
                baga beach <Sparkles size={10} className="text-[#fbbc05]" />
              </span>
              <span className="text-right">550,000</span>
              <span className="text-right text-orange-400">62%</span>
              <span className="text-right text-[#ea4335] font-bold bg-[#ea4335]/10 rounded px-1 truncate">Missing (N/A)</span>
            </div>

            <div className="grid grid-cols-5 text-white py-1 hover:bg-white/5 rounded px-1">
              <span className="col-span-2 text-white font-medium flex items-center gap-1">
                gateway of india mumbai
              </span>
              <span className="text-right">550,000</span>
              <span className="text-right text-orange-400">58%</span>
              <span className="text-right text-[#ea4335] font-bold bg-[#ea4335]/10 rounded px-1 truncate">Missing (N/A)</span>
            </div>

            <div className="grid grid-cols-5 text-white py-1 hover:bg-white/5 rounded px-1">
              <span className="col-span-2 text-white font-medium flex items-center gap-1">
                hawa mahal
              </span>
              <span className="text-right">550,000</span>
              <span className="text-right text-orange-400">55%</span>
              <span className="text-right text-amber-500 font-bold bg-amber-500/10 rounded px-1 truncate">Weak (#48)</span>
            </div>

            <div className="grid grid-cols-5 text-white py-1 hover:bg-white/5 rounded px-1">
              <span className="col-span-2 text-white font-medium flex items-center gap-1">
                udupi
              </span>
              <span className="text-right">550,000</span>
              <span className="text-right text-emerald-400">48%</span>
              <span className="text-right text-[#ea4335] font-bold bg-[#ea4335]/10 rounded px-1 truncate">Missing (N/A)</span>
            </div>

            <div className="grid grid-cols-5 text-white py-1 hover:bg-white/5 rounded px-1">
              <span className="col-span-2 text-white font-medium flex items-center gap-1">
                anjuna beach
              </span>
              <span className="text-right">301,000</span>
              <span className="text-right text-orange-400">60%</span>
              <span className="text-right text-[#ea4335] font-bold bg-[#ea4335]/10 rounded px-1 truncate">Missing (N/A)</span>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-[#303134] p-2.5 rounded border border-[#3c4043] space-y-1.5 text-[10px]">
          <div className="font-bold text-white flex items-center gap-1 font-sans">
            <Info size={12} className="text-[#8ab4f8]" />
            <span>Targeting Roadmap</span>
          </div>
          <p className="text-gray-300 leading-relaxed font-sans">
            Created customized, highly relevant travel landing pages mapped directly to these high-volume informational terms, building transactional funnels to capture and divert competitor market share.
          </p>
        </div>
      </div>
    );
  }

  if (type === 'ga4_pyt') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* GA4 Property Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500/10 p-1.5 rounded text-orange-400">
              <Grid size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Google Analytics 4 setup</div>
              <div className="text-[10px] text-gray-400 font-mono">Property: PYT-GA4 &bull; All Web/App Streams</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-950/40 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/20 text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            DATA FLOWING
          </div>
        </div>

        {/* Analytics Checklist blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] space-y-2">
            <div className="font-bold text-white text-[10px] border-b border-white/5 pb-1 font-mono uppercase tracking-wider text-orange-400">Properties Configured</div>
            <div className="space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between text-white">
                <span>Google Signals</span>
                <span className="text-emerald-400 font-bold bg-emerald-950/30 px-1.5 py-0.5 rounded text-[9px] border border-emerald-500/10">SIGNAL ON</span>
              </div>
              <div className="flex items-center justify-between text-white">
                <span>Key Conversion Events</span>
                <span className="text-[#8ab4f8] font-bold font-sans">28 KEY EVENTS</span>
              </div>
              <div className="flex items-center justify-between text-white">
                <span>Custom Audiences</span>
                <span className="text-[#8ab4f8] font-bold font-sans">16 AUDIENCES</span>
              </div>
              <div className="flex items-center justify-between text-white">
                <span>Google Ads Account Links</span>
                <span className="text-[#8ab4f8] font-bold font-sans">11 ADS LINKS</span>
              </div>
            </div>
          </div>

          <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="font-bold text-white text-[10px] border-b border-white/5 pb-1 font-mono uppercase tracking-wider text-orange-400">High Fidelity Tracking Checks</div>
              <ul className="space-y-1 text-gray-300 font-sans text-[11px]">
                <li className="flex items-center gap-1.5 text-xs text-white">
                  <Check size={12} className="text-emerald-400 font-bold" />
                  <span>Enhanced measurement verified</span>
                </li>
                <li className="flex items-center gap-1.5 text-xs text-white">
                  <Check size={12} className="text-emerald-400 font-bold" />
                  <span>Cross-domain attribution setup</span>
                </li>
                <li className="flex items-center gap-1.5 text-xs text-white">
                  <Check size={12} className="text-emerald-400 font-bold" />
                  <span>User ID stitching configured</span>
                </li>
              </ul>
            </div>
            <div className="text-[8px] font-mono text-gray-500 mt-2">
              GDPR Consent Settings &bull; Checked
            </div>
          </div>
        </div>

        {/* Live event stream representation */}
        <div className="bg-[#1e1f20] p-2.5 rounded-lg border border-[#3c4043] font-mono text-[9px]">
          <div className="text-gray-400 font-sans font-semibold pb-1.5 border-b border-white/5 mb-1.5 flex justify-between items-center">
            <span>Fidelity Event Stream (GTM Handlers)</span>
            <span className="text-emerald-400 animate-pulse text-[8px] font-bold uppercase">Streaming live</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center text-white">
              <span>event: <strong className="text-emerald-400">purchase</strong></span>
              <span className="text-gray-500">attributes: &#123; value: "2400.00", currency: "EUR" &#125;</span>
            </div>
            <div className="flex justify-between items-center text-white">
              <span>event: <strong className="text-orange-400">customize_itinerary</strong></span>
              <span className="text-gray-500">attributes: &#123; destination: "Switzerland" &#125;</span>
            </div>
            <div className="flex justify-between items-center text-white">
              <span>event: <strong className="text-amber-400">lead_submission</strong></span>
              <span className="text-gray-500">attributes: &#123; form_id: "eu_special_nov" &#125;</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ppc_ads') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Paid Search Mock Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-[#4285f4]/10 p-1.5 rounded text-[#8ab4f8]">
              <TrendingUp size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Popcouñe Paid Search Dashboard</div>
              <div className="text-[10px] text-gray-400 font-mono">Google Ads Campaign Performance</div>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded font-bold border border-emerald-500/20">Optimal ROI</span>
        </div>

        {/* PPC Metric Panel Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-center">
          <div className="bg-[#303134] p-2 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">CTR</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">4.8%</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ Industry Avg: 3.1%</div>
          </div>

          <div className="bg-[#303134] p-2 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Avg. CPC</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">$0.32</div>
            <div className="text-[8px] text-emerald-400 font-mono">▼ Reduced by 18%</div>
          </div>

          <div className="bg-[#303134] p-2 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Conversion Rate</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">3.1%</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ High engagement</div>
          </div>

          <div className="bg-[#303134] p-2 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Quality Score</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">9/10</div>
            <div className="text-[8px] text-emerald-400 font-mono">Max ad rank discount</div>
          </div>
        </div>

        {/* Highlights checkboxes checklist */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] space-y-2">
          <div className="font-bold text-white text-[10px] border-b border-white/5 pb-1 font-mono uppercase tracking-wider text-[#8ab4f8]">Optimizations Deployed</div>
          <ul className="space-y-1.5 text-gray-300 text-[11px]">
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Strict Negative Keyword Exclusions:</strong> Removed broad intent keywords to protect daily budgets from uncommercial clicks.</span>
            </li>
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Localized Campaign Bid Modifiers:</strong> Raised bids in key demographic regions yielding high purchase power.</span>
            </li>
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>A/B Test Ad copy variables:</strong> Tested copy styles for value propositions resulting in lower CPA metrics.</span>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  if (type === 'aeo_geo') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-purple-500/10 p-1.5 rounded text-purple-400">
              <Sparkles size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Generative Engine Optimization (GEO/AEO) Analytics</div>
              <div className="text-[10px] text-gray-400 font-mono">Large Language Model (LLM) Citation Radar</div>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 bg-purple-500/10 text-purple-300 rounded font-bold border border-purple-500/20">AI Engine Ready</span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-center">
          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">LLM Share of Voice</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">42.4%</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ +12.3% MoM</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">AI Citations / Mo</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">12.4K</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ Verified links</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Entity Sentiment Score</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">9.4/10</div>
            <div className="text-[8px] text-purple-400 font-mono">Pre-eminent category</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Schema Index Match</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">98.1%</div>
            <div className="text-[8px] text-emerald-400 font-mono">Excellent entity integrity</div>
          </div>
        </div>

        {/* LLM Citation Share Visualizer */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] mb-4">
          <div className="text-[10px] font-mono text-gray-400 mb-2">Category Authority across Main AI Engines</div>
          <div className="space-y-2.5 font-sans">
            <div>
              <div className="flex justify-between text-[10px] text-white font-mono mb-1">
                <span>ChatGPT (OpenAI Search)</span>
                <span>45% visibility</span>
              </div>
              <div className="w-full bg-[#303134] h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white font-mono mb-1">
                <span>Google Gemini</span>
                <span>38% visibility</span>
              </div>
              <div className="w-full bg-[#303134] h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: '38%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white font-mono mb-1">
                <span>Perplexity AI</span>
                <span>46% visibility</span>
              </div>
              <div className="w-full bg-[#303134] h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: '46%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white font-mono mb-1">
                <span>Microsoft Copilot</span>
                <span>39% visibility</span>
              </div>
              <div className="w-full bg-[#303134] h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-400 rounded-full" style={{ width: '39%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategy Breakdown */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] space-y-2">
          <div className="font-bold text-white text-[10px] border-b border-white/5 pb-1 font-mono uppercase tracking-wider text-purple-400">Deployed AI Content Alignments</div>
          <ul className="space-y-1.5 text-gray-300 text-[11px]">
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
              <span><strong>Entity Graph Stitching:</strong> Formulated structured JSON-LD entity schema maps linking Raja Chera Kesaree directly with key industry categories and search terms.</span>
            </li>
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-purple-400 shrink-0 mt-0.5" />
              <span><strong>Pre-empting LLM Context Windows:</strong> Designed long-form comprehensive answers resolving direct consumer and technical SEO topics, which AI crawler bots prioritize for references.</span>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  if (type === 'orm_rep') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 p-1.5 rounded text-emerald-400">
              <Globe size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Online Reputation Management (ORM) Strategy</div>
              <div className="text-[10px] text-gray-400 font-mono">Brand Sentiment Monitoring & Suppression Controls</div>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded font-bold border border-emerald-500/20">Sentiment Secured</span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-center">
          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Aggregate Sentiment</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">94.2%</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ Highly Positive</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Suppression Index</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">25/25 Links</div>
            <div className="text-[8px] text-emerald-400 font-mono">Pushed to page 2+</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Review Aggregate</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">4.88 / 5.0</div>
            <div className="text-[8px] text-emerald-400 font-mono">Across high-domain listings</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Brand Authority</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">91/100</div>
            <div className="text-[8px] text-emerald-400 font-mono">Highly authentic entities</div>
          </div>
        </div>

        {/* SERP Search Page 1 Sentiment Map */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] mb-4">
          <div className="text-[10px] font-mono text-gray-400 mb-2">Google SERP Page 1 URL Sentiment Distribution</div>
          <div className="grid grid-cols-10 gap-1.5 h-6">
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help animate-pulse" title="Pos 1: Official Website (Positive)">1</div>
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help" title="Pos 2: LinkedIn Profile (Positive)">2</div>
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help" title="Pos 3: Medium Publication (Positive)">3</div>
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help" title="Pos 4: Tech Showcase Portals (Positive)">4</div>
            <div className="bg-[#303134] rounded border border-gray-500 text-[9px] text-white font-bold flex items-center justify-center cursor-help" title="Pos 5: Public Directory (Neutral)">5</div>
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help" title="Pos 6: PR Press Release (Positive)">6</div>
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help" title="Pos 7: Github Project Showcases (Positive)">7</div>
            <div className="bg-[#303134] rounded border border-gray-500 text-[9px] text-white font-bold flex items-center justify-center cursor-help" title="Pos 8: Forum Discussions (Neutral)">8</div>
            <div className="bg-emerald-500 rounded border border-emerald-400 text-[9px] text-black font-bold flex items-center justify-center cursor-help" title="Pos 9: SRM Easwari Spotlight (Positive)">9</div>
            <div className="bg-[#303134] rounded border border-gray-500 text-[9px] text-white font-bold flex items-center justify-center cursor-help" title="Pos 10: Industry Interview (Neutral)">10</div>
          </div>
          <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono mt-1.5">
            <span>Left: Search Rank 1</span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-sm"></span> Positive
              <span className="w-2 h-2 bg-[#303134] rounded-sm ml-2"></span> Neutral
            </span>
            <span>Right: Search Rank 10</span>
          </div>
        </div>

        {/* ORM Optimizations list */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] space-y-2">
          <div className="font-bold text-white text-[10px] border-b border-white/5 pb-1 font-mono uppercase tracking-wider text-emerald-400">ORM Strategies Implemented</div>
          <ul className="space-y-1.5 text-gray-300 text-[11px]">
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Demoting Unverified Forum Content:</strong> Utilized target citation-boosting to push down negative or outdated third-party threads beyond Page 2.</span>
            </li>
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Dynamic review schema integrations:</strong> Deployed AggregateRating structured data tags, displaying bright stars in search results to draw clicks.</span>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  if (type === 'cro_conv') {
    return (
      <div className="bg-[#202124] text-[#bdc1c6] rounded-xl border border-[#3c4043] p-4 font-sans text-xs mt-3 animate-fade-in shadow-inner">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3c4043] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-cyan-500/10 p-1.5 rounded text-cyan-400">
              <ArrowUpRight size={16} />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Conversion Rate Optimization (CRO) Dashboard</div>
              <div className="text-[10px] text-gray-400 font-mono">Landing Page Funnel & Speed Optimization Metrics</div>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded font-bold border border-cyan-500/20">CRO Secured</span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-center">
          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Conversion Rate</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">2.41%</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ +34.2% Growth</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Cart Abandonment</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">55.7%</div>
            <div className="text-[8px] text-emerald-400 font-mono">▼ -18% Decrease</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Avg Session Duration</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">3m 45s</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ +25% Attention Span</div>
          </div>

          <div className="bg-[#303134] p-2.5 rounded border border-[#3c4043]">
            <div className="text-[9px] text-gray-400">Core Web Vitals LCP</div>
            <div className="text-sm font-extrabold text-white font-mono mt-0.5">1.4s</div>
            <div className="text-[8px] text-emerald-400 font-mono">▲ Good Rating</div>
          </div>
        </div>

        {/* Interactive Funnel Steps */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] mb-4">
          <div className="text-[10px] font-mono text-gray-400 mb-2">E-Commerce Search-to-Booking Conversion Funnel</div>
          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between text-[10px] text-white mb-1 font-mono">
                <span>1. Landing Page Session</span>
                <span>100% (120K users)</span>
              </div>
              <div className="w-full bg-[#303134] h-2 rounded overflow-hidden">
                <div className="h-full bg-cyan-500" style={{ width: '100%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white mb-1 font-mono">
                <span>2. View Package Details</span>
                <span>45% (54K users)</span>
              </div>
              <div className="w-full bg-[#303134] h-2 rounded overflow-hidden">
                <div className="h-full bg-cyan-500/80" style={{ width: '45%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white mb-1 font-mono">
                <span>3. Customize Itinerary</span>
                <span>18% (21.6K users)</span>
              </div>
              <div className="w-full bg-[#303134] h-2 rounded overflow-hidden">
                <div className="h-full bg-cyan-500/60" style={{ width: '18%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white mb-1 font-mono">
                <span>4. Complete Booking Checkout</span>
                <span>2.41% (2.89K users)</span>
              </div>
              <div className="w-full bg-[#303134] h-2 rounded overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: '2.41%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* CRO Optimizations List */}
        <div className="bg-[#1f1f1f] p-3 rounded-lg border border-[#3c4043] space-y-2">
          <div className="font-bold text-white text-[10px] border-b border-white/5 pb-1 font-mono uppercase tracking-wider text-cyan-400">Deployed Funnel Optimizations</div>
          <ul className="space-y-1.5 text-gray-300 text-[11px]">
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-cyan-400 shrink-0 mt-0.5" />
              <span><strong>Form Simplification Strategy:</strong> Trimmed the initial customization questionnaire from 9 fields to 4 fields, resulting in a +28% step conversion progression.</span>
            </li>
            <li className="flex items-start gap-2 text-white">
              <CheckCircle size={14} className="text-cyan-400 shrink-0 mt-0.5" />
              <span><strong>Layout Shift Reduction:</strong> Implemented static dimensions on CSS media properties, eliminating visual jumps on page load and ensuring a smooth user experience.</span>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  return null;
}
