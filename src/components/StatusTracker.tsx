import React, { useState, useMemo } from 'react';
import { Grievance, ProgressUpdate } from '../types';
import { Search, Loader2, Circle, Clock, CheckCircle, MessageSquare, AlertCircle, RefreshCw, Send, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StatusTrackerProps {
  grievances: Grievance[];
  onUpdateGrievance: (id: string, updated: Grievance) => void;
  selectedTicketId?: string;
}

export function StatusTracker({ grievances, onUpdateGrievance, selectedTicketId = '' }: StatusTrackerProps) {
  const [searchQuery, setSearchQuery] = useState(selectedTicketId);
  const [activeTicket, setActiveTicket] = useState<Grievance | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Live comment box state
  const [commentText, setCommentText] = useState('');
  const [isSimulatingReply, setIsSimulatingReply] = useState(false);

  // Execute query search
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setErrorMsg('');
    setIsSearching(true);
    setActiveTicket(null);

    setTimeout(() => {
      setIsSearching(false);
      const query = searchQuery.trim().toUpperCase();

      // Find by Ticket ID or Mobile Number
      const match = grievances.find(g => 
        g.id.toUpperCase() === query || 
        g.mobileNumber === query
      );

      if (match) {
        setActiveTicket(match);
      } else {
        setErrorMsg('दर्ज कोड या मोबाइल नंबर वाली कोई शिकायत नहीं मिली। कृपया दोबारा जांचें।');
      }
    }, 450);
  };

  // Search instantly on load if deep linked
  React.useEffect(() => {
    if (selectedTicketId) {
      setSearchQuery(selectedTicketId);
      // Wait a frame for initialization
      const matched = grievances.find(g => g.id.toUpperCase() === selectedTicketId.toUpperCase());
      if (matched) {
        setActiveTicket(matched);
      }
    }
  }, [selectedTicketId, grievances]);

  // Insert a message/comment from the student
  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !activeTicket) return;

    const newUpdate: ProgressUpdate = {
      timestamp: new Date().toISOString(),
      statusText: activeTicket.status === 'resolved' ? 'सुलझी हुई' : activeTicket.status === 'progress' ? 'प्रक्रियाधीन' : 'स्वीकृत',
      updatedByLabel: 'विद्यार्थी (Student)',
      message: commentText.trim()
    };

    const updatedTicket: Grievance = {
      ...activeTicket,
      progressUpdates: [...activeTicket.progressUpdates, newUpdate]
    };

    onUpdateGrievance(activeTicket.id, updatedTicket);
    setActiveTicket(updatedTicket);
    setCommentText('');

    // Trigger mock response after a small interval
    triggerSimulatedTeamReply(updatedTicket);
  };

  // Fun simulated response system for live presentation
  const triggerSimulatedTeamReply = (ticket: Grievance) => {
    setIsSimulatingReply(true);
    
    setTimeout(() => {
      // Pick a suitable answer based on current status
      let replyMessage = `नमस्ते ${ticket.studentName}! आपकी टिप्पणी प्राप्त हुई है। टीम निखिल सिंह के सदस्य राजकीय कला कॉलेज परिसर के प्रशासनिक अधिकारियों से लगातार संपर्क बनाए हुए हैं। हम जल्द ही आपके विषय के मुख्य वेरिफिकेशन काउंटर पर जाकर इसके संबंध में प्रत्यक्ष जानकारी लेंगे।`;
      let replierName = 'शिवम मेघवाल (सहयोगी)';
      let transitionStatus: 'pending' | 'progress' | 'resolved' = ticket.status;
      let statusLabel = 'प्रक्रियाधीन (In Progress)';

      if (ticket.status === 'pending') {
        transitionStatus = 'progress';
        statusLabel = 'स्वीकृत एवं अग्रसारित';
        replyMessage = `नमस्ते ${ticket.studentName}! आपकी शिकायत को टीम निखिल सिंह ने मुख्य शिकायत रजिस्टर में क्रमांक ${ticket.id} पर दर्ज कर लिया है। छात्र संघ कार्यालय के अमित मीणा बी.ए. सेक्शन के काउंटर नंबर 1 पर जाकर आपके फॉर्म की वेरिफिकेशन हेतु कॉलेज ऑपरेटर से बात करेंगे।`;
      } else if (ticket.status === 'progress') {
        transitionStatus = 'resolved';
        statusLabel = 'सुलझाया गया (Resolved)';
        replyMessage = `बधाई हो ${ticket.studentName}! आपके फॉर्म से संबंधित आक्षेप/समस्या का समाधान करवा दिया गया है। कॉलेज रिकॉर्ड रजिस्टर तथा छात्र पोर्टल ऑनलाइन अपडेट कर दिया गया है। भविष्य में किसी अन्य समस्या के लिए दोबारा संपर्क करें।`;
        replierName = 'निखिल सिंह (मार्गदर्शक)';
      } else {
        replyMessage = `आपकी प्रतिक्रिया के लिए धन्यवाद! आपकी शिकायत क्रमांक ${ticket.id} पहले ही सुलझाई जा चुकी है। यदि आपको कॉलेज में फिर भी कोई दिक्कत आ रही है तो आप हेल्पलाइन नंबर 70733 36273 पर तुरंत कॉल या व्हाट्सऐप कर सकते हैं।`;
        replierName = 'शिवम मेघवाल (समन्वयक)';
      }

      const teamReply: ProgressUpdate = {
        timestamp: new Date().toISOString(),
        statusText: statusLabel,
        updatedByLabel: replierName,
        message: replyMessage
      };

      const finalTicket: Grievance = {
        ...ticket,
        status: transitionStatus,
        progressUpdates: [...ticket.progressUpdates, teamReply]
      };

      onUpdateGrievance(ticket.id, finalTicket);
      setActiveTicket(finalTicket);
      setIsSimulatingReply(false);
    }, 2800);
  };

  const statusColors = {
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', label: 'जांच बाकी (Pending)' },
    progress: { bg: 'bg-emerald-50 text-emerald-800', text: 'text-emerald-700', border: 'border-emerald-200', label: 'प्रक्रियाधीन (In Progress)' },
    resolved: { bg: 'bg-blue-50 text-blue-800', text: 'text-blue-700', border: 'border-blue-200', label: 'समाधान संपन्न (Resolved)' }
  };

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return `${d.toLocaleDateString('hi-IN')}, ${d.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' })}`;
    } catch (e) {
      return isoStr;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search complaint container */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-gray-100 max-w-2xl mx-auto">
        <h3 className="text-base font-bold text-gray-900 mb-3 text-center">अपनी शिकायत की स्थिति ट्रैक करें</h3>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              required
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="GACK-2026-XXXX या 10 अंकों का मोबाइल दर्ज करें"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold uppercase tracking-wider text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="px-5 py-2.5 bg-gack-blue-600 hover:bg-gack-blue-700 disabled:bg-gray-400 text-white font-bold rounded-xl text-sm shadow-xs transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            {isSearching ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>खोजें</span>
            )}
          </button>
        </form>

        {errorMsg && (
          <p className="text-xs text-red-600 mt-2 text-center font-medium">{errorMsg}</p>
        )}

        <div className="text-[11px] text-gray-400 mt-3 text-center">
          उदाहरण के लिए टाइप करें: <button onClick={() => { setSearchQuery('GACK-2026-1002'); setTimeout(() => handleSearch(), 100); }} className="text-gack-blue-600 hover:underline font-bold font-mono">GACK-2026-1002</button> या <button onClick={() => { setSearchQuery('8888888888'); setTimeout(() => handleSearch(), 100); }} className="text-gack-blue-600 hover:underline font-bold font-mono">8888888888</button>
        </div>
      </div>

      {activeTicket && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {/* Ticket Information summary */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-150 shadow-xs space-y-4">
              <div className="pb-3 border-b border-gray-50 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase font-bold">शिकायत सं.</span>
                <span className="font-mono font-bold text-gray-800 text-sm bg-gray-50 px-2.5 py-1 rounded-sm">{activeTicket.id}</span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase">विद्यार्थी का नाम</h4>
                <p className="text-base font-bold text-gray-800 mt-0.5">{activeTicket.studentName}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase">संकाय / सेमेस्टर</h4>
                <p className="text-sm font-semibold text-gray-700 mt-0.5">{activeTicket.department === 'Arts' ? 'कला संकाय (B.A.)' : activeTicket.department === 'Fine Arts' ? 'ललित कला' : 'अन्य संकाय'} • {activeTicket.year}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase">विषय</h4>
                <p className="text-sm font-bold text-gack-blue-800 mt-0.5">{activeTicket.subject}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase">समस्या का पूरा विवरण</h4>
                <p className="text-xs text-gray-650 mt-1 leading-relaxed bg-gray-50 rounded-lg p-3 border border-gray-100 max-h-40 overflow-y-auto whitespace-pre-line custom-scrollbar">
                  {activeTicket.issueDetails}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-50">
                <span className="text-xs font-semibold text-gray-400 block mb-1.5">अंतिम स्थिति</span>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${statusColors[activeTicket.status].bg} ${statusColors[activeTicket.status].text}`}>
                  {statusColors[activeTicket.status].label}
                </span>
              </div>
            </div>

            {/* Test Simulation Hint */}
            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200/60 shadow-xs">
              <h4 className="text-xs font-bold text-amber-800 flex items-center gap-1.5 uppercase tracking-wide">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-600" />
                <span>लाइव सिम्युलेटर उपलब्ध है</span>
              </h4>
              <p className="text-[11px] text-amber-700 mt-1.5 leading-relaxed">
                यह एक फुली-फंक्शनल स्थानीय प्रोटोटाइप है। टीम निखिल की तरफ से लाइव परीक्षा समाधान या जवाब की जांच करने के लिए नीचे चैट में अपनी टिप्पणी पोस्ट करें! एक ऑटोमैटिक जवाब ट्रिगर होगा और स्टेटस बढ़ेगा।
              </p>
            </div>
          </div>

          {/* Timeline and Chat Stream */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-150 shadow-xs overflow-hidden flex flex-col min-h-[480px]">
              
              {/* Header */}
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-sm font-bold text-gray-800">प्रगति टाइमलाइन एवं संवाद</span>
                </div>
                <span className="text-xs font-mono text-gray-400">{activeTicket.progressUpdates.length} अपडेट्स</span>
              </div>

              {/* Message Core Body */}
              <div className="p-6 flex-1 overflow-y-auto space-y-5 max-h-[380px] custom-scrollbar">
                {activeTicket.progressUpdates.map((update, idx) => {
                  const isStudent = update.updatedByLabel.includes('विद्यार्थी') || update.updatedByLabel.includes('Student');
                  return (
                    <div
                      key={idx}
                      className={`flex gap-3 items-start ${isStudent ? 'flex-row-reverse' : ''}`}
                    >
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 select-none ${
                        isStudent 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'bg-gack-blue-100 text-gack-blue-700'
                      }`}>
                        {isStudent ? 'S' : 'T'}
                      </div>

                      {/* Msg Panel */}
                      <div className={`max-w-[80%] rounded-2xl p-4 border shadow-2xs ${
                        isStudent
                          ? 'bg-team-orange-50/60 border-team-orange-100/80 rounded-tr-xs'
                          : 'bg-gack-blue-50/40 border-gack-blue-500/20 rounded-tl-xs'
                      }`}>
                        <div className="flex items-center justify-between gap-4 mb-1">
                          <span className={`text-xs font-extrabold ${isStudent ? 'text-team-orange-700' : 'text-gack-blue-700'}`}>
                            {update.updatedByLabel}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono">
                            {formatDate(update.timestamp)}
                          </span>
                        </div>
                        
                        <p className="text-xs text-gray-700 leading-relaxed font-medium whitespace-pre-line">
                          {update.message}
                        </p>

                        {!isStudent && (
                          <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
                            <span className="text-[9px] font-bold text-gray-400 uppercase">अपडेटेड स्टेटस</span>
                            <span className="text-[9px] font-extrabold bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-600">
                              {update.statusText}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Simulated typing state */}
                {isSimulatingReply && (
                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-gack-blue-100 text-gack-blue-700 flex items-center justify-center font-bold text-xs animate-bounce shrink-0">
                      T
                    </div>
                    <div className="bg-gray-100/70 border border-gray-200 rounded-2xl rounded-tl-xs p-4 max-w-[70%]">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-bold mb-1">
                        <span>टीम निखिल सिंह जवाब लिख रही है...</span>
                      </div>
                      <div className="flex items-center gap-1 py-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Send Input Box */}
              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <form onSubmit={handleSendComment} className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={commentText}
                    disabled={isSimulatingReply}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="कोई और जानकारी देना चाहते हैं? यहाँ लिखकर भेजें..."
                    className="flex-1 bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isSimulatingReply || !commentText.trim()}
                    className="p-2.5 bg-gack-blue-600 hover:bg-gack-blue-700 text-white rounded-xl disabled:bg-gray-300 transition-colors cursor-pointer shrink-0"
                    title="Send comment"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
