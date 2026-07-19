import React, { useState } from 'react';
import { 
  ArrowLeft, GraduationCap, Calendar, MapPin, BookOpen, Award, 
  FileText, Briefcase, ChevronRight, BarChart3, Globe, Code, 
  Settings, CheckCircle, Database, Shield, Zap, TrendingUp, Compass
} from 'lucide-react';

interface EducationSiteProps {
  program: 'mba' | 'be';
  onBack: () => void;
}

export default function EducationSite({ program, onBack }: EducationSiteProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'syllabus' | 'thesis' | 'skills'>('overview');

  const mbaData = {
    degree: 'Master of Business Administration (MBA)',
    specialization: 'Marketing & Digital Business Strategy',
    institution: 'SRM Easwari Engineering College',
    location: 'Chennai, Tamil Nadu, India',
    period: '2023 - 2025',
    gpa: 'First Class with Distinction',
    about: 'Easwari Engineering College, a unit of SRM Group of Institutions, is highly regarded for its rigorous academic curriculum and direct industry-aligned training programs. The MBA program combines foundational business management philosophies with progressive digital-age marketing tactics to prepare executives for high-growth landscapes.',
    thesisTitle: 'SIGNIFICANCE OF DIGITAL MARKETING TOOLS IN THE PROMOTION OF E-COMMERCE WEBSITES',
    thesisBrief: 'A comprehensive study analyzing search engine mechanics, on-page content alignment, technical search algorithms, and customer acquisition channels. This research focused on evaluating how modern search engine presence directly dictates customer lifetime value (LTV) and lowers customer acquisition costs (CAC) across e-commerce businesses.',
    thesisHighlights: [
      'Analyzed SEO audit logic across high-volume merchant platforms, focusing on indexability, site speed budgets, and canonical structural mapping.',
      'Identified a direct correlation between advanced structured data schema markup and click-through-rate (CTR) improvement.',
      'Formulated strategic frameworks for content modeling to address semantic search variations, long-tail consumer questions, and modern AI voice prompts.',
      'Evaluated conversion funnel drops, mapping cart abandonment events against site speed degradation metrics.'
    ],
    coursework: [
      { name: 'Digital Marketing & Social Media Analytics', score: 'A+' },
      { name: 'Brand Management & Positioning Strategy', score: 'A+' },
      { name: 'Marketing Research & Information Systems', score: 'A' },
      { name: 'Consumer Behavior & Search Psychology', score: 'A+' },
      { name: 'Retail Management & E-Commerce Infrastructure', score: 'A' },
      { name: 'Strategic Management & Business Intelligence', score: 'A+' }
    ],
    appliedSkills: [
      { name: 'Search Engine Optimization (SEO)', level: 95, desc: 'Advanced on-page, off-page, and technical crawler configurations.' },
      { name: 'Web Analytics (GA4 / Looker Studio)', level: 92, desc: 'High-fidelity property setup, event stitching, and data storytelling.' },
      { name: 'Brand Identity Design', level: 90, desc: 'Positioning, messaging guides, and competitive market share capture.' },
      { name: 'Paid Search (PPC / SEM)', level: 88, desc: 'Google Ads campaign structuring, negative keyword matrices, and budget protection.' }
    ]
  };

  const beData = {
    degree: 'Bachelor of Engineering (B.E.)',
    specialization: 'Computer Science and Engineering',
    institution: 'Anna University Regional Campus',
    location: 'Tirunelveli, Tamil Nadu, India',
    period: '2019 - 2023',
    gpa: 'First Class',
    about: 'The Regional Campus of Anna University in Tirunelveli is an esteemed state-run engineering department, known for strong computational research, software design, and database programming. This engineering base provides the fundamental coding and architectural background required for deep technical SEO systems.',
    thesisTitle: 'CAMPUS AUTOMATION & VISIBILITY PORTAL',
    thesisBrief: 'Developed an integrated web application for department event tracking, student registrations, and technical forum communications. Designed with semantic search crawler accessibility, quick load speeds, and server-side rendering configurations to ensure high organic rankings in administrative searches.',
    thesisHighlights: [
      'Architected relational database schemas using SQL and optimized stored query procedures for fast indexing response times.',
      'Engineered clean, responsive interfaces utilizing semantic HTML5 markup, ensuring optimal mobile-first layout rendering.',
      'Configured automated XML sitemap builders and robots.txt rules to programmatically direct search bots away from administrative data.',
      'Analyzed web performance bottlenecks, minimizing critical rendering paths to achieve high Core Web Vitals scores.'
    ],
    coursework: [
      { name: 'Database Management Systems (DBMS)', score: 'A' },
      { name: 'Web Technology & Semantic Web Architectures', score: 'A+' },
      { name: 'Data Structures and Design Algorithms', score: 'B+' },
      { name: 'Object-Oriented Software Engineering', score: 'A' },
      { name: 'Computer Networks & Server Hosting Protocols', score: 'A' },
      { name: 'Mobile Application Development', score: 'A+' }
    ],
    appliedSkills: [
      { name: 'JavaScript / HTML5 / CSS3', level: 94, desc: 'Writing clean code and fixing client-side JavaScript rendering issues.' },
      { name: 'Technical SEO & Crawl Architecture', level: 95, desc: 'Resolving indexation blocks, duplicate pathways, and page performance issues.' },
      { name: 'Database Queries (SQL / Schema)', level: 85, desc: 'Structuring relational data and managing indexing optimization.' },
      { name: 'Core Web Vitals & Performance', level: 90, desc: 'Minimizing script block times, cumulative layout shifts, and large contentful paints.' }
    ]
  };

  const data = program === 'mba' ? mbaData : beData;
  const brandColor = program === 'mba' ? 'border-[#4285f4] text-[#8ab4f8]' : 'border-[#34a853] text-[#a8dab5]';
  const accentBg = program === 'mba' ? 'bg-[#4285f4]/10' : 'bg-[#34a853]/10';

  return (
    <div className="bg-[#1f1f1f] text-[#bdc1c6] font-sans min-h-screen pb-16 animate-fade-in">
      {/* Custom Educational Site Portal Header */}
      <div className="bg-[#202124] border-b border-[#3c4043] sticky top-0 z-40 px-4 md:px-8 py-3.5 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors group px-3 py-1.5 rounded-lg hover:bg-[#303134]"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Google Search Results</span>
          </button>
          
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#303134] px-2.5 py-1 rounded-full border border-[#3c4043] text-gray-400">
            Verified Academic Profile
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-8 space-y-8">
        {/* University Main Hero Section */}
        <div className={`p-6 md:p-8 bg-gradient-to-br from-[#202124] to-[#1f1f1f] rounded-2xl border-l-4 ${brandColor} border-t border-r border-b border-[#3c4043] shadow-lg space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className={`p-3 rounded-xl ${accentBg} text-white`}>
              <GraduationCap size={32} className={program === 'mba' ? 'text-[#4285f4]' : 'text-[#34a853]'} />
            </div>
            <div className="text-right text-xs text-gray-400 font-mono space-y-1">
              <div className="flex items-center gap-1.5 justify-end">
                <Calendar size={13} />
                <span>{data.period}</span>
              </div>
              <div className="flex items-center gap-1.5 justify-end">
                <MapPin size={13} />
                <span>{data.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">{data.degree}</h1>
            <h2 className="text-sm font-semibold text-gray-300 font-mono">{data.specialization}</h2>
            <p className={`text-md font-bold ${program === 'mba' ? 'text-[#8ab4f8]' : 'text-[#a8dab5]'} mt-1`}>{data.institution}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <span className="px-3 py-1 bg-white/5 rounded-full border border-white/5 text-[11px] font-mono text-gray-300 flex items-center gap-1.5">
              <Award size={12} className="text-yellow-400" /> GPA: {data.gpa}
            </span>
            <span className="px-3 py-1 bg-white/5 rounded-full border border-white/5 text-[11px] font-mono text-gray-300 flex items-center gap-1.5">
              <CheckCircle size={12} className="text-emerald-400" /> Credentials Authenticated
            </span>
          </div>
        </div>

        {/* Microsite Tabs Navigation */}
        <div className="border-b border-[#3c4043] flex overflow-x-auto whitespace-nowrap bg-[#202124] p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold font-mono text-xs uppercase tracking-wider transition-all ${
              activeTab === 'overview' 
                ? 'bg-[#303134] text-white shadow-sm border border-white/5' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Compass size={14} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('syllabus')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold font-mono text-xs uppercase tracking-wider transition-all ${
              activeTab === 'syllabus' 
                ? 'bg-[#303134] text-white shadow-sm border border-white/5' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BookOpen size={14} /> Syllabus & Grades
          </button>
          <button 
            onClick={() => setActiveTab('thesis')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold font-mono text-xs uppercase tracking-wider transition-all ${
              activeTab === 'thesis' 
                ? 'bg-[#303134] text-white shadow-sm border border-white/5' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileText size={14} /> Project / Thesis
          </button>
          <button 
            onClick={() => setActiveTab('skills')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold font-mono text-xs uppercase tracking-wider transition-all ${
              activeTab === 'skills' 
                ? 'bg-[#303134] text-white shadow-sm border border-white/5' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Zap size={14} /> Core Competency
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="bg-[#202124] rounded-2xl border border-[#3c4043] p-6 shadow-inner min-h-[300px]">
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className={`w-1.5 h-3 rounded ${program === 'mba' ? 'bg-[#4285f4]' : 'bg-[#34a853]'}`}></span> About the Program
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed text-justify md:text-left">
                  {data.about}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                  <h4 className="text-xs font-bold text-white font-mono flex items-center gap-2">
                    <CheckCircle size={14} className="text-emerald-400" /> Academic Standing
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Graduated with top-tier academic standing, exhibiting strong capabilities in technical analytical subjects, performance data structures, and practical industry audits.
                  </p>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                  <h4 className="text-xs font-bold text-white font-mono flex items-center gap-2">
                    <TrendingUp size={14} className="text-[#8ab4f8]" /> Career Alignment
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Coursework was systematically tailored and applied to professional marketing. Specialized in organic audience growth, high-intent funnel designs, and search-driven business structures.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'syllabus' && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className={`w-1.5 h-3 rounded ${program === 'mba' ? 'bg-[#4285f4]' : 'bg-[#34a853]'}`}></span> Academic Coursework & Grades
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  The official transcripts highlight deep domain proficiency across core operational, coding, and analytical subject verticals:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {data.coursework.map((course, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-all font-mono text-xs">
                    <span className="text-gray-300 font-sans">{course.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      course.score.includes('+') 
                        ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/10' 
                        : 'bg-blue-950/40 text-blue-400 border border-blue-500/10'
                    }`}>
                      {course.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'thesis' && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className={`w-1.5 h-3 rounded ${program === 'mba' ? 'bg-[#4285f4]' : 'bg-[#34a853]'}`}></span> Academic Research & Dissertation
                </h3>
                <div className="p-4 bg-[#1f1f1f] rounded-xl border border-[#3c4043] space-y-1.5">
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Research Title</div>
                  <h4 className="text-xs md:text-sm font-bold text-white leading-relaxed">&ldquo;{data.thesisTitle}&rdquo;</h4>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed pt-2">
                  {data.thesisBrief}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">Key Research Milestones & Findings</h4>
                <ul className="space-y-2.5">
                  {data.thesisHighlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <span className={`w-5 h-5 rounded-full ${accentBg} ${program === 'mba' ? 'text-[#4285f4]' : 'text-[#34a853]'} flex items-center justify-center shrink-0 text-[10px] font-bold font-mono border border-white/5 mt-0.5`}>
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className={`w-1.5 h-3 rounded ${program === 'mba' ? 'bg-[#4285f4]' : 'bg-[#34a853]'}`}></span> Applied Technical Competency
                </h3>
                <p className="text-xs text-gray-400">
                  How academic learning directly correlates with applied corporate marketing strategies and channels:
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {data.appliedSkills.map((skill, idx) => (
                  <div key={idx} className="space-y-1.5 bg-[#1f1f1f] p-4 rounded-xl border border-[#3c4043]/60">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-white">{skill.name}</span>
                      <span className="text-[10px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded">{skill.level}% Proficiency</span>
                    </div>
                    <div className="w-full bg-[#303134] h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 bg-gradient-to-r ${
                          program === 'mba' ? 'from-[#4285f4] to-[#8ab4f8]' : 'from-[#34a853] to-[#a8dab5]'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-relaxed pt-1">{skill.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Banner styled like academic signoff */}
        <div className="bg-[#202124] p-5 rounded-2xl border border-[#3c4043] flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-white font-mono">Academic Verification Code</h4>
            <p className="text-[10px] text-gray-500 font-mono">REG-ID &bull; {program === 'mba' ? 'SRM-EEC-MBA-2025' : 'ANNAUNI-BE-CSE-2023'}</p>
          </div>
          <button 
            onClick={onBack}
            className={`px-4 py-2 rounded-xl font-bold font-mono text-xs uppercase tracking-wider text-black transition-all ${
              program === 'mba' ? 'bg-[#8ab4f8] hover:bg-[#a1c4fc]' : 'bg-[#a8dab5] hover:bg-[#c2ebd1]'
            }`}
          >
            Return to search
          </button>
        </div>
      </div>
    </div>
  );
}
