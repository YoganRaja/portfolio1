import { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, CheckCircle, ExternalLink, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function AIOverview() {
  const [loading, setLoading] = useState(true);
  const [dots, setDots] = useState('');

  useEffect(() => {
    // Replicate AI generating animation
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);

    const timer = setTimeout(() => {
      setLoading(false);
      clearInterval(interval);
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="mb-8 p-5 bg-[#1e1f20] rounded-2xl border border-indigo-500/20 shadow-lg max-w-[652px] font-sans transition-all duration-300">
      {/* AI Overview Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-950 p-1.5 rounded-lg border border-indigo-500/30">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          </div>
          <span className="font-medium text-[15px] bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            AI Overview for Raja Chera Kesaree
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-indigo-400/80 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/10">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
          Interactive AI Mode
        </div>
      </div>

      {loading ? (
        <div className="py-6 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />
          <p className="text-xs text-gray-400 font-mono">
            Gemini engine synthesis{dots}
          </p>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in text-[14px] text-[#e8eaed] leading-relaxed">
          <p>
            <strong>Raja Chera Kesaree</strong> is a precision-driven <strong>SEO Specialist and Digital Marketer</strong> with a strong academic background in Marketing (MBA) and Computer Science &amp; Engineering (BE). He bridges the gap between clean code architectures and organic/paid audience growth engines.
          </p>

          {/* Core Insights */}
          <div className="space-y-2.5 bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>SEO & Crawl Architecture:</strong> Managed, audited, and optimized over <strong>2,200+ core URLs</strong> across international market regions at <strong>Pickyourtrail</strong>, focusing on crawl speed and indexability.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Conversion Growth:</strong> Redesigned multi-stage call-to-actions, schema entity map grids, and lead capture setups, lifting bottom-of-funnel lead conversions by <strong>+22%</strong>.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Technical Marketing Stack:</strong> Expert configuration of data collection engines including <strong>GA4, Google Search Console, Screaming Frog, Microsoft Clarity, and Semrush</strong> for zero-click visibility.
              </span>
            </div>
          </div>

          {/* Quick Footer action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-gray-400 border-t border-white/5">
            <span className="italic">Data compiled from verified Pickyourtrail SEO audits, Popcouñe campaign logs & LinkedIn metadata.</span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-1 text-indigo-400 hover:underline cursor-pointer font-medium"
            >
              Verify on LinkedIn <ExternalLink size={12} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
