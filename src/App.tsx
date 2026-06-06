import React, { useState, useEffect } from 'react';
import { Grievance, Notice, Suggestion } from './types';
import { initialGrievances } from './data';
import { GackLogo } from './components/GackLogo';
import { NoticeBoard } from './components/NoticeBoard';
import { GrievanceForm } from './components/GrievanceForm';
import { StatusTracker } from './components/StatusTracker';
import { TeamCenter } from './components/TeamCenter';
import { FaqSection } from './components/FaqSection';
import { 
  Bell, 
  PenTool, 
  Search, 
  HelpCircle, 
  Users, 
  Phone, 
  MessageSquare, 
  Award, 
  CheckCircle, 
  FileText, 
  HeartHandshake,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Grievance Master State
  const [grievances, setGrievances] = useState<Grievance[]>(() => {
    const saved = localStorage.getItem('gack_grievances');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialGrievances;
      }
    }
    return initialGrievances;
  });

  // Suggestion Master State
  const [suggestions, setSuggestions] = useState<Suggestion[]>(() => {
    const saved = localStorage.getItem('gack_suggestions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<'notices' | 'complain' | 'track' | 'team' | 'faqs'>('notices');
  
  // Track currently requested ticket for instant jumping
  const [selectedTicketId, setSelectedTicketId] = useState<string>('');

  // Mobile menu control
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync grievances to localStorage
  useEffect(() => {
    localStorage.setItem('gack_grievances', JSON.stringify(grievances));
  }, [grievances]);

  // Insert a new grievance
  const handleAddGrievance = (newG: Grievance) => {
    setGrievances(prev => [newG, ...prev]);
  };

  // Update a grievance (e.g. adding comment, updating status)
  const handleUpdateGrievance = (id: string, updatedG: Grievance) => {
    setGrievances(prev => prev.map(g => g.id === id ? updatedG : g));
  };

  // Add a new suggestion
  const handleAddSuggestion = (text: string, name?: string, mobile?: string) => {
    const newSug: Suggestion = {
      id: `SUG-${Date.now()}`,
      studentName: name || 'अनाम विद्यार्थी',
      mobileNumber: mobile,
      text,
      createdAt: new Date().toISOString()
    };
    const updatedSugs = [newSug, ...suggestions];
    setSuggestions(updatedSugs);
    localStorage.setItem('gack_suggestions', JSON.stringify(updatedSugs));
  };

  // Deep-link helper: Go directly to tracking tab for a newly submitted ticket
  const handleSelectTrackingTab = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setActiveTab('track');
  };

  // Total unresolved issues for counter badge
  const pendingCount = grievances.filter(g => g.status !== 'resolved').length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800 antialiased selection:bg-gack-blue-100 selection:text-gack-blue-900">
      
      {/* Top Banner Alert (Ticker element) */}
      <div className="bg-gack-blue-900 border-b border-gack-blue-800 py-2 px-4 text-center overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gack-gold opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gack-gold"></span>
          </span>
          <span className="text-[11px] sm:text-xs font-semibold text-white tracking-wide">
            <strong>महत्वपूर्ण सूचना:</strong> बी.ए. प्रथम वर्ष नियमित प्रवेश फॉर्म 2026-27 के आवेदन शुरू हो चुके हैं। सहायता के लिए हेल्प डेस्क आएं।
          </span>
        </div>
      </div>

      {/* Main Core Header navigation */}
      <header className="bg-white border-b border-gray-150 sticky top-0 z-50 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3.5 select-none cursor-pointer" onClick={() => setActiveTab('notices')}>
            {/* Logo box */}
            <div className="h-10 w-10 shrink-0">
              <GackLogo size="sm" showText={false} />
            </div>
            {/* Title */}
            <div>
              <h1 className="text-sm sm:text-base font-black text-gack-blue-900 leading-tight tracking-tight uppercase">
                राजकीय कला महाविद्यालय, कोटा <span className="text-team-orange-500">(GACK)</span>
              </h1>
              <span className="text-[10px] sm:text-xs text-gack-blue-600 font-extrabold flex items-center gap-1 mt-0.5">
                <span>टीम निखिल सिंह</span>
                <span className="text-gray-300">•</span>
                <span className="text-team-orange-600 font-bold">छात्र सहायता एवं शिकायत मंच</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('notices')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'notices'
                  ? 'bg-gack-blue-50 text-gack-blue-700 font-extrabold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              सूचनाएं (Notices)
            </button>
            <button
              onClick={() => setActiveTab('complain')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer relative ${
                activeTab === 'complain'
                  ? 'bg-gack-blue-50 text-gack-blue-700 font-extrabold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              शिकायत बॉक्स (Complaint)
            </button>
            <button
              onClick={() => {
                setSelectedTicketId('');
                setActiveTab('track');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'track'
                  ? 'bg-gack-blue-50 text-gack-blue-700 font-extrabold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              ट्रैक स्थिति (Track Ticket)
              {pendingCount > 0 && (
                <span className="ml-1.5 bg-team-orange-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full select-none">
                  {pendingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('faqs')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'faqs'
                  ? 'bg-gack-blue-50 text-gack-blue-700 font-extrabold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              अक्सर पूछे जाने वाले प्रश्न (FAQs)
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'team'
                  ? 'bg-gack-blue-50 text-gack-blue-700 font-extrabold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              मदद केंद्र (Team Nikhil)
            </button>
          </nav>

          {/* Right Action Trigger (Desktop Only) */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="tel:+917073336273"
              className="flex items-center gap-1.5 bg-team-orange-500 hover:bg-team-orange-600 text-white font-extrabold px-4 py-2 rounded-lg text-xs leading-none transition-transform cursor-pointer shadow-2xs hover:scale-103"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>हेल्पलाइन: 70733 36273</span>
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-100 bg-white lg:hidden overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                <button
                  onClick={() => {
                    setActiveTab('notices');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold font-semibold transition-all ${
                    activeTab === 'notices' ? 'bg-gack-blue-50 text-gack-blue-700' : 'text-gray-600'
                  }`}
                >
                  कॉलेज नवीनतम सूचनाएं (Notices)
                </button>
                <button
                  onClick={() => {
                    setActiveTab('complain');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold font-semibold transition-all ${
                    activeTab === 'complain' ? 'bg-gack-blue-50 text-gack-blue-700' : 'text-gray-600'
                  }`}
                >
                  शिकायत दर्ज करें (Register Complaint)
                </button>
                <button
                  onClick={() => {
                    setSelectedTicketId('');
                    setActiveTab('track');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold font-semibold transition-all ${
                    activeTab === 'track' ? 'bg-gack-blue-50 text-gack-blue-700' : 'text-gray-600'
                  }`}
                >
                  स्थिति ट्रैक करें (Track Progress)
                </button>
                <button
                  onClick={() => {
                    setActiveTab('faqs');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold font-semibold transition-all ${
                    activeTab === 'faqs' ? 'bg-gack-blue-50 text-gack-blue-700' : 'text-gray-600'
                  }`}
                >
                  सामान्य प्रश्नोत्तर (General FAQs)
                </button>
                <button
                  onClick={() => {
                    setActiveTab('team');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold font-semibold transition-all template-btn ${
                    activeTab === 'team' ? 'bg-gack-blue-50 text-gack-blue-700' : 'text-gray-600'
                  }`}
                >
                  मदद केंद्र एवं संपर्क (Team Nikhil Hub)
                </button>
                
                <div className="pt-2 border-t border-gray-100 flex items-center gap-2">
                  <a
                    href="tel:+917073336273"
                    className="flex-1 py-2.5 bg-team-orange-500 text-white rounded-lg font-bold text-center text-xs flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>कॉल हेल्पलाइन</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Core Section Card */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dynamic header / Title indicator depending on active page tab */}
        <div className="mb-6 space-y-1">
          {activeTab === 'notices' && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                <Bell className="w-5 h-5 text-team-orange-500 shrink-0" />
                <span>महाविद्यालय नवीनतम सूचनापट (Notice Board)</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                प्रवेश पत्र भरने, फीस जमा करने, स्कॉलरशिप सुधार, और परीक्षाओं से जुड़े आधिकारिक नोटिस यहाँ देखें।
              </p>
            </>
          )}

          {activeTab === 'complain' && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                <PenTool className="w-5 h-5 text-team-orange-500 shrink-0" />
                <span>डिजिटल शिकायत पेटी (Register Grievance)</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                कॉलेज सम्बंधित अपनी परीक्षा आक्षेप, लाइब्रेरी कार्ड, या छात्रवृत्ति की समस्या सीधे कॉलेज टीम को सबमिट करें।
              </p>
            </>
          )}

          {activeTab === 'track' && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                <Search className="w-5 h-5 text-team-orange-500 shrink-0" />
                <span>शिकायत निवारण अनुश्रवण केंद्र (Grievance Tracking Console)</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                अपने मोबाइल नंबर या ग्रीवेंस क्रमांक को दर्ज करके अपनी समस्या पर टीम निखिल की प्रगति रिपोर्ट देखें।
              </p>
            </>
          )}

          {activeTab === 'faqs' && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-team-orange-500 shrink-0" />
                <span>अक्सर पूछे जाने वाले सवाल (Frequently Asked Questions)</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                कॉलेज और कोटा विश्वविद्यालय से सम्बंधित सामान्य समस्याओं के प्रमाणित और सीधे हल यहाँ पढ़ें।
              </p>
            </>
          )}

          {activeTab === 'team' && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-team-orange-500 shrink-0" />
                <span>टीम निखिल सिंह संपर्क केंद्र (Student Help Desk Hub)</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                प्रशासनिक कार्य सुधार और छात्र संघर्ष समिति के पदाधिकारियों से सीधे संपर्क करने का एकल मंच।
              </p>
            </>
          )}
        </div>

        {/* Dynamic Panel rendering */}
        <div className="focus-target transition-all duration-350">
          {activeTab === 'notices' && (
            <NoticeBoard onSelectGrievanceTab={() => setActiveTab('complain')} />
          )}

          {activeTab === 'complain' && (
            <GrievanceForm 
              onAddGrievance={handleAddGrievance} 
              onSelectTrackingTab={handleSelectTrackingTab} 
            />
          )}

          {activeTab === 'track' && (
            <StatusTracker 
              grievances={grievances} 
              onUpdateGrievance={handleUpdateGrievance} 
              selectedTicketId={selectedTicketId}
            />
          )}

          {activeTab === 'faqs' && (
            <FaqSection />
          )}

          {activeTab === 'team' && (
            <TeamCenter onAddSuggestion={handleAddSuggestion} />
          )}
        </div>

      </main>

      {/* Unified professional Footer */}
      <footer className="bg-gack-blue-900 text-white mt-12 py-10 px-4 sm:px-6 lg:px-8 border-t-4 border-team-orange-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Col 1: Logo and brand tagline */}
          <div className="space-y-3.5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="bg-white/10 p-2.5 rounded-xl border border-white/5 w-14 h-14">
              <GackLogo size="sm" showText={false} />
            </div>
            <div>
              <h3 className="text-base font-bold tracking-wide">राजकीय कला महाविद्यालय, कोटा</h3>
              <p className="text-xs text-gack-gold font-bold mt-1">छात्र सहायता हेल्प डेस्क टीम निखिल सिंह</p>
            </div>
            <p className="text-[11px] text-gray-305 max-w-sm">
              हमारा उद्देश्य कोटा कला महाविद्यालय के हर एक वर्ग के नियमित व निजी विद्यार्थियों को फॉर्म सत्यापन, छात्रवृत्ति सुधार और शैक्षणिक गाइडेंस पूरी तरह निःशुल्क प्रदान करना है।
            </p>
          </div>

          {/* Col 2: High priority Links */}
          <div className="space-y-3 text-center md:text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-team-orange-100">त्वरित संपर्क कड़ियाँ</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button onClick={() => setActiveTab('notices')} className="hover:text-gack-gold transition-colors block cursor-pointer mx-auto md:mx-0">
                  • नवीनतम सूचनापट (Latest Notices)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('complain')} className="hover:text-gack-gold transition-colors block cursor-pointer mx-auto md:mx-0">
                  • डिजिटल शिकायत दर्ज करें (File Grievance)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('track')} className="hover:text-gack-gold transition-colors block cursor-pointer mx-auto md:mx-0">
                  • दर्ज शिकायत की स्थिति देखें (Track Status)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('faqs')} className="hover:text-gack-gold transition-colors block cursor-pointer mx-auto md:mx-0">
                  • छात्रवृत्ति / परीक्षा संबंधी FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Support information */}
          <div className="space-y-3.5 text-center md:text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-team-orange-100"> helpdesk संपर्क सहायता</h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-gack-gold shrink-0" />
                <span>हेल्पलाइन नंबर: <strong className="text-gack-gold">70733 36273</strong></span>
              </div>
              
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>व्हाट्सऐप समन्वयक: <strong className="text-emerald-400">82099 18496</strong></span>
              </div>

              <div className="text-[10px] text-gray-400 pt-1 leading-normal">
                📍 <strong>हेल्प डेस्क स्थल:</strong> पुराना भवन बरामदा, काउंटर नंबर 3 के समीप, राजकीय कला महाविद्यालय, कोटा (GACK), राजस्थान।
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & credit line */}
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-[10px] text-gray-400 space-y-1 font-mono">
          <p>© 2026 GACK Student-Support. All Rights Reserved.</p>
          <p>This portal is proudly maintained by Team Nikhil Singh. Not official govt college portal, but a dedicated student support platform.</p>
        </div>
      </footer>

    </div>
  );
}
