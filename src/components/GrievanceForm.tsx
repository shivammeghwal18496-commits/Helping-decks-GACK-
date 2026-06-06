import React, { useState } from 'react';
import { Grievance } from '../types';
import { PenTool, Smartphone, BookOpen, AlertCircle, FileText, CheckCircle2, Copy, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface GrievanceFormProps {
  onAddGrievance: (g: Grievance) => void;
  onSelectTrackingTab: (ticketId: string) => void;
}

export function GrievanceForm({ onAddGrievance, onSelectTrackingTab }: GrievanceFormProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [department, setDepartment] = useState<'Arts' | 'Fine Arts' | 'Other'>('Arts');
  const [year, setYear] = useState('B.A. 1st Year');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');

  // Submit states
  const [submittedGrievance, setSubmittedGrievance] = useState<Grievance | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const yearOptions = [
    'B.A. 1st Year (प्रथम वर्ष)',
    'B.A. 2nd Year (द्वितीय वर्ष)',
    'B.A. 3rd Year (तृतीय वर्ष)',
    'B.F.A. / Fine Arts (ललित कला)',
    'Post Graduate (M.A. Previous/Final)',
    'Other / अन्य नियमित छात्र'
  ];

  const commonSubjects = [
    'छात्रवृत्ति आक्षेप (Scholarship Objection / DBT)',
    'एडमिट कार्ड / परीक्षा फॉर्म त्रुटि (Admit Card / Exam Form Error)',
    'लाइब्रेरी कार्ड / पुस्तक वितरण (Library Card Issuing)',
    'प्रवेश सत्यापन (Document Verification / Admission)',
    'महाविद्यालय पेयजल / स्वच्छता (Campus Facilities / Sanitation)',
    'अन्य विषय (Other Academic Support)'
  ];

  const handleCopyCode = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field Validations
    if (!name.trim()) return setErrorMsg('कृपया अपना पूरा नाम दर्ज करें।');
    if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
      return setErrorMsg('कृपया 10 अंकों का मान्य भारतीय मोबाइल नंबर दर्ज करें।');
    }
    if (!subject.trim()) return setErrorMsg('कृपया शिकायत का मुख्य विषय चुनें या दर्ज करें।');
    if (details.trim().length < 15) {
      return setErrorMsg('कृपया अपनी समस्या का विवरण कम से कम 15 शब्दों में विस्तार से लिखें।');
    }

    // Generate neat unique ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `GACK-2026-${randomNum}`;

    const newGrievance: Grievance = {
      id: newId,
      studentName: name.trim(),
      mobileNumber: mobile,
      department,
      year,
      subject: subject.trim(),
      issueDetails: details.trim(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      progressUpdates: [
        {
          timestamp: new Date().toISOString(),
          statusText: 'स्वीकृत (Received)',
          updatedByLabel: 'सिस्टम डेस्क',
          message: 'आपकी शिकायत ऑनलाइन प्राप्त हो गई है। हमारी टीम निखिल सिंह जल्द ही इसका सत्यापन करके आपसे संपर्क करेगी।'
        }
      ]
    };

    onAddGrievance(newGrievance);
    setSubmittedGrievance(newGrievance);
  };

  const handleResetForm = () => {
    setName('');
    setMobile('');
    setDepartment('Arts');
    setYear('B.A. 1st Year');
    setSubject('');
    setDetails('');
    setSubmittedGrievance(null);
    setErrorMsg('');
  };

  if (submittedGrievance) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-8 shadow-xs border border-green-100 max-w-2xl mx-auto text-center space-y-6"
      >
        <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto scale-110">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">आपकी शिकायत सफलतापूर्वक दर्ज कर ली गई है!</h3>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            टीम निखिल सिंह आपकी समस्या का समाधान करने के लिए लगातार कार्यरत है। आप नीचे दिए गए ग्रीवेंस कोड से इसकी स्थिति ट्रैक कर सकते हैं।
          </p>
        </div>

        {/* Tracking Code Panel */}
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-150 inline-block w-full max-w-md">
          <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-widest">शिकायत ट्रैकिंग कोड</span>
          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-gray-200 mt-2 font-mono text-lg font-bold text-gack-blue-600">
            <span>{submittedGrievance.id}</span>
            <button
              onClick={() => handleCopyCode(submittedGrievance.id)}
              className="text-gray-400 hover:text-gack-blue-600 transition-colors p-1 rounded-sm hover:bg-gray-50 relative"
              title="Copy to clipboard"
            >
              {copied ? (
                <span className="text-xs text-green-600 font-sans font-semibold">Copied!</span>
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>
          
          <div className="mt-3 text-left space-y-1.5 text-xs text-gray-500">
            <p>• <strong>विद्यार्थी:</strong> {submittedGrievance.studentName}</p>
            <p>• <strong>मोबाइल नंबर:</strong> {submittedGrievance.mobileNumber}</p>
            <p>• <strong>दिनांक:</strong> {new Date(submittedGrievance.createdAt).toLocaleDateString('hi-IN')}</p>
          </div>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 sm:px-6">
          <button
            onClick={handleResetForm}
            className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all cursor-pointer text-sm"
          >
            नई शिकायत दर्ज करें
          </button>
          
          <button
            onClick={() => onSelectTrackingTab(submittedGrievance.id)}
            className="flex-1 py-3 bg-team-orange-500 hover:bg-team-orange-600 text-white font-semibold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer text-sm"
          >
            <span>स्थिति ट्रैक करें</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-150 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 pb-5 border-b border-gray-100 mb-6">
        <div className="w-10 h-10 bg-gack-blue-50 text-gack-blue-600 rounded-xl flex items-center justify-center shrink-0">
          <PenTool className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">डिजिटल शिकायत पेटी (Grievance Box)</h3>
          <p className="text-xs text-gray-500">अपनी समस्या को यहाँ दर्ज करें, टीम निखिल सिंह सहायता के लिए तुरंत कदम उठाएगी।</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {errorMsg && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl text-xs flex items-center gap-2 border border-red-100 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name Field */}
          <div className="space-y-1.5">
            <label htmlFor="studentName" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
              <span>आपका नाम *</span>
              <span className="text-[10px] text-gray-400 font-normal">(Student Name)</span>
            </label>
            <div className="relative">
              <input
                type="text"
                id="studentName"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="अपना पूरा नाम दर्ज करें"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all text-sm"
              />
            </div>
          </div>

          {/* Mobile Field */}
          <div className="space-y-1.5">
            <label htmlFor="mobileNumber" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-gray-400" />
              <span>मोबाइल नंबर *</span>
              <span className="text-[10px] text-gray-400 font-normal">(Mobile)</span>
            </label>
            <input
              type="tel"
              id="mobileNumber"
              required
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
              placeholder="10 अंकों का चालू मोबाइल नंबर दर्ज करें"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all text-sm font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Faculty Select */}
          <div className="space-y-1.5">
            <label htmlFor="department" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-gray-400" />
              <span>विभाग / संकाय *</span>
              <span className="text-[10px] text-gray-400 font-normal">(Department)</span>
            </label>
            <select
              id="department"
              required
              value={department}
              onChange={(e) => setDepartment(e.target.value as any)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all text-sm cursor-pointer"
            >
              <option value="Arts">कला संकाय (BA / Arts)</option>
              <option value="Fine Arts">ललित कला संकाय (Fine Arts / BFA)</option>
              <option value="Other">अन्य विभाग (Other Academics)</option>
            </select>
          </div>

          {/* Year Select */}
          <div className="space-y-1.5">
            <label htmlFor="year" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
              <span>अध्ययनरत वर्ष / पाठ्यक्रम *</span>
              <span className="text-[10px] text-gray-400 font-normal">(Class/Year)</span>
            </label>
            <select
              id="year"
              required
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all text-sm cursor-pointer"
            >
              {yearOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Subject of Grievance */}
        <div className="space-y-1.5">
          <label htmlFor="subject" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-gray-400" />
            <span>शिकायत का मुख्य विषय *</span>
            <span className="text-[10px] text-gray-400 font-normal">(Subject)</span>
          </label>
          
          {/* Quick subject buttons */}
          <div className="flex flex-wrap gap-1.5 pb-1">
            {commonSubjects.slice(0, 4).map((sub) => {
              const cleaned = sub.split('(')[0].trim();
              return (
                <button
                  type="button"
                  key={sub}
                  onClick={() => setSubject(cleaned)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                    subject === cleaned
                      ? 'bg-team-orange-50 border-team-orange-500 text-team-orange-700'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {cleaned}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            id="subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="जैसे: समाज कल्याण छात्रवृत्ति आक्षेप, परीक्षा रोल नंबर नॉट फाउंड..."
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all text-sm"
          />
        </div>

        {/* Issue Details Box */}
        <div className="space-y-1.5">
          <label htmlFor="issueDetails" className="text-sm font-semibold text-gray-700 flex items-center justify-between gap-1.5">
            <span className="flex items-center gap-1.5">
              <span>समस्या का विस्तृत विवरण *</span>
              <span className="text-[10px] text-gray-400 font-normal">(Description)</span>
            </span>
            <span className="text-[10px] text-gray-400 font-medium">न्यूनतम 15 शब्द</span>
          </label>
          <textarea
            id="issueDetails"
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="अपनी समस्या का पूरा विवरण यहाँ लिखें। उदाहरण के लिए, अपने फॉर्म का संख्या, आपके कॉलेज काउंटर का नंबर, या समस्या आने की तारीख अवश्य लिखें..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gack-blue-600 focus:border-transparent transition-all text-sm min-h-[140px] resize-y"
          />
        </div>

        {/* Warning Badge */}
        <div className="p-3 bg-blue-50/60 rounded-xl text-[11px] text-blue-800 leading-normal flex items-start gap-2.5 border border-blue-100">
          <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <p>
            <strong>सूचना:</strong> दर्ज की गई शिकायत सीधे <strong>टीम निखिल सिंह (GACK हेल्प डेस्क)</strong> के पैनल में जाएगी। हम कॉलेज प्रशासन के सहयोग से इसके समाधान का निःशुल्क प्रयास करेंगे तथा व्यक्तिगत जानकारी को बिल्कुल गुप्त रखा जाएगा।
          </p>
        </div>

        {/* Submit Action Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gack-blue-600 hover:bg-gack-blue-700 text-white font-bold rounded-xl shadow-xs transition-all hover:shadow-md cursor-pointer flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
        >
          <span>शिकायत दर्ज करें (Register Grievance)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
