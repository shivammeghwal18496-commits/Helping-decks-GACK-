import React, { useState, useMemo } from 'react';
import { Notice } from '../types';
import { initialNotices } from '../data';
import { Search, Bell, Filter, Calendar, Tag, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NoticeBoardProps {
  onSelectGrievanceTab?: () => void;
}

export function NoticeBoard({ onSelectGrievanceTab }: NoticeBoardProps) {
  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('gack_notices');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return initialNotices; }
    }
    return initialNotices;
  });

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'सभी सूचनाएं', count: notices.length },
    { id: 'admission', label: 'प्रवेश (Admission)', count: notices.filter(n => n.category === 'admission').length },
    { id: 'exam', label: 'परीक्षा (Exams)', count: notices.filter(n => n.category === 'exam').length },
    { id: 'scholarship', label: 'छात्रवृत्ति (Scholarships)', count: notices.filter(n => n.category === 'scholarship').length },
    { id: 'facilities', label: 'सुविधाएं & लायब्रेरी', count: notices.filter(n => n.category === 'facilities').length },
    { id: 'general', label: 'सामान्य सूचना', count: notices.filter(n => n.category === 'general').length }
  ];

  const filteredNotices = useMemo(() => {
    return notices.filter(notice => {
      const matchCategory = activeCategory === 'all' || notice.category === activeCategory;
      const matchSearch = notice.title.toLowerCase().includes(search.toLowerCase()) || 
                          notice.content.toLowerCase().includes(search.toLowerCase()) ||
                          notice.publishedBy.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [notices, activeCategory, search]);

  const formatDate = (dateStr: string) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        return `${parts[2]} ${months[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
      }
      return dateStr;
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Quick Filters */}
      <div className="bg-white rounded-2xl p-5 shadow-xs border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="सूचना खोजें (उदा. प्रवेश, छात्रवृत्ति, परीक्षा)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto py-1 no-scrollbar scroll-smooth">
            <Filter className="w-4 h-4 text-gray-500 shrink-0 hidden sm:block" />
            <div className="flex gap-1.5 shrink-0">
              {categories.slice(0, 4).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-gack-blue-600 text-white shadow-xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full row category filter for wide screen */}
        <div className="hidden sm:flex gap-2 mt-3 pt-3 border-t border-gray-100 flex-wrap">
          {categories.slice(4).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gack-blue-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Urgent Announcements Bar */}
      {filteredNotices.some(n => n.isUrgent) && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-4 flex items-start gap-3">
          <Bell className="w-5 h-5 text-red-600 animate-bounce shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-red-800">अति आवश्यक सूचना (Urgent Announcement)</h4>
            <p className="text-xs text-red-700 mt-0.5">
              प्रवेश पत्र तथा छात्रवृत्ति के आवेदन हेतु नीचे दी गई सूचनाओं को विस्तार से पढ़ें और समय रहते सबमिट करें।
            </p>
          </div>
        </div>
      )}

      {/* Notices Grid */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <motion.div
                key={notice.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`bg-white rounded-2xl p-6 shadow-xs border transition-all ${
                  notice.isUrgent 
                    ? 'border-red-100 hover:border-red-300 shadow-sm bg-linear-to-br from-white to-red-[2px]' 
                    : 'border-gray-100 hover:border-gack-blue-200 hover:shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      notice.category === 'admission' ? 'bg-blue-50 text-blue-700' :
                      notice.category === 'exam' ? 'bg-amber-50 text-amber-700' :
                      notice.category === 'scholarship' ? 'bg-emerald-50 text-emerald-700' :
                      notice.category === 'facilities' ? 'bg-purple-50 text-purple-700' :
                      'bg-gray-50 text-gray-700'
                    }`}>
                      {notice.category === 'admission' && 'प्रवेश (Admission)'}
                      {notice.category === 'exam' && 'परीक्षा (Exam)'}
                      {notice.category === 'scholarship' && 'छात्रवृत्ति (Scholar)'}
                      {notice.category === 'facilities' && 'पुस्तकालय / परिसर'}
                      {notice.category === 'general' && 'सामान्य (General)'}
                    </span>
                    
                    {notice.isUrgent && (
                      <span className="bg-red-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded animate-pulse">
                        अति आवश्यक
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatDate(notice.date)}</span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight leading-snug">
                  {notice.title}
                </h3>
                
                <p className="text-sm text-gray-600 mt-2.5 leading-relaxed whitespace-pre-line">
                  {notice.content}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-50 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                    <ShieldCheck className="w-4 h-4 text-gack-blue-600" />
                    <span>जारीकर्ता: <strong className="text-gray-700 font-semibold">{notice.publishedBy}</strong></span>
                  </div>

                  {onSelectGrievanceTab && notice.category !== 'general' && (
                    <button
                      onClick={onSelectGrievanceTab}
                      className="text-team-orange-600 hover:text-team-orange-700 font-bold transition-all flex items-center gap-1"
                    >
                      <span>इस संबंध में शिकायत दर्ज करें</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-400 mb-3">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-gray-500 font-medium">कोई सूचना नहीं मिली</p>
              <p className="text-xs text-gray-400 mt-1">कृपया कोई अन्य कीवर्ड ट्राई करें।</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
