import React, { useState, useMemo } from 'react';
import { FAQ } from '../types';
import { initialFAQs } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, Search, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function FaqSection() {
  const [faqs, setFaqs] = useState<FAQ[]>(initialFAQs);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'सभी सवाल' },
    { id: 'admission', label: 'प्रवेश (Admission)' },
    { id: 'exam', label: 'परीक्षा (Exams)' },
    { id: 'scholarship', label: 'छात्रवृत्ति (Scholarships)' },
    { id: 'facilities', label: 'कॉलेज सुविधाएं / अन्य' }
  ];

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => {
      const matchCat = activeCategory === 'all' || faq.category === activeCategory;
      const matchSearch = faq.question.toLowerCase().includes(search.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [faqs, activeCategory, search]);

  const toggleFaq = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* FAQ Search and Filter Header */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
          <input
            type="text"
            placeholder="अक्सर पूछे जाने वाले सवाल खोजें..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto py-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setExpandedFaqId(null);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-gack-blue-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-xl border border-gray-150 overflow-hidden shadow-2xs hover:border-gray-350 transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-gray-50/50"
                  >
                    <div className="flex gap-2.5">
                      <HelpCircle className="w-5 h-5 text-team-orange-500 shrink-0 mt-0.5" />
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base leading-snug">
                        {faq.question}
                      </h4>
                    </div>

                    <div className="w-6 h-6 bg-gray-50 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-500" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-gray-50 bg-gray-50/40"
                      >
                        <div className="p-4 sm:p-5 text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line border-l-4 border-gack-blue-600">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          ) : (
            <div className="bg-white rounded-xl p-10 text-center border border-gray-100">
              <span className="text-sm text-gray-400 font-medium">कोई मेल खाते सवाल-जवाब नहीं मिले।</span>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer warning helper */}
      <div className="p-4 bg-orange-50 rounded-xl text-xs text-orange-850 flex items-start gap-2 border border-orange-100/80">
        <Info className="w-4 h-4 text-team-orange-500 shrink-0 mt-0.5" />
        <p>
          <strong>सूचना:</strong> कॉलेज गाइडलाइन्स अथवा कोटा विश्वविद्यालय (UOK) के ऑर्डिनेंस हर साल अपडेट होते हैं। संशयास्पद परिस्थितियों में सही व्याख्या हेतु हमेशा छात्र संघ कार्यालय या मुख्य कार्यालय परामर्श डेस्क पर आकर संपर्क करें।
        </p>
      </div>
    </div>
  );
}
