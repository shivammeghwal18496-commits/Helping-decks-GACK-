import React, { useState } from 'react';
import { TeamMember, Suggestion } from '../types';
import { initialTeamMembers } from '../data';
import { Phone, MessageSquare, Instagram, HeartHandshake, Award, ShieldAlert, Check, HelpCircle, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { GackLogo } from './GackLogo';

interface TeamCenterProps {
  onAddSuggestion: (text: string, name?: string, mobile?: string) => void;
}

export function TeamCenter({ onAddSuggestion }: TeamCenterProps) {
  const [suggText, setSuggText] = useState('');
  const [suggName, setSuggName] = useState('');
  const [suggMobile, setSuggMobile] = useState('');
  const [suggSubmitted, setSuggSubmitted] = useState(false);

  const stats = [
    { label: 'वार्षिक मदद प्राप्त छात्र', value: '1,500+' },
    { label: 'छात्रवृत्ति समाधान दर', value: '98%' },
    { label: 'डिजिटल शिकायत निपटान', value: '300+' },
    { label: 'सहायता डेस्क सदस्य', value: '15+' }
  ];

  const handleSuggSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggText.trim()) return;

    onAddSuggestion(suggText.trim(), suggName.trim(), suggMobile.trim());
    setSuggSubmitted(true);
    setSuggText('');
    setSuggName('');
    setSuggMobile('');
    setTimeout(() => setSuggSubmitted(false), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Helpline banner & Brand intro */}
      <div className="bg-gradient-to-br from-gack-blue-900 to-gack-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        {/* Abstract absolute graphics */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-gack-gold opacity-10 rounded-full blur-xl" />
        <div className="absolute -left-10 -top-10 w-44 h-44 bg-team-orange-500 opacity-10 rounded-full blur-xl" />

        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="bg-white/10 backdrop-blur-xs p-4 rounded-2xl shrink-0 border border-white/10">
            <GackLogo size="sm" showText={false} />
          </div>

          <div className="space-y-3 text-center md:text-left flex-1">
            <span className="bg-team-orange-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest inline-block border border-team-orange-600">
              त्वरित सहायता केंद्र (Emergency Helpline Hub)
            </span>
            <h3 className="text-xl sm:text-2xl font-black">राजकीय कला महाविद्यालय, कोटा (GACK)</h3>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed max-w-2xl">
              "आपकी समस्या, हमारी ज़िम्मेदारी — एक मंच, सभी समस्याओं का समाधान" टीम निखिल सिंह राजकीय कला महाविद्यालय, कोटा (GACK) में सदैव छात्रों के हित में संघर्षशील है। किसी भी समस्या के समाधान के लिए सीधे हमारे हेल्प डेस्क से जुड़ें।
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="tel:+917073336273"
                className="flex items-center justify-center gap-2 bg-gack-gold text-gack-blue-900 font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm hover:scale-103 transition-transform cursor-pointer"
              >
                <Phone className="w-4.5 h-4.5 shrink-0" />
                <span>कॉल करें: 70733 36273</span>
              </a>

              <a
                href="https://wa.me/917073336273?text=नमस्ते%20टीम%20निखिल%20सिंह,%20मुझे%20GACK%20कॉलेज%20सम्बन्धी%20सहायता%20चाहिए।"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm hover:scale-103 transition-transform cursor-pointer"
              >
                <MessageSquare className="w-4.5 h-4.5 shrink-0" />
                <span>व्हाट्सऐप पर जुड़ें</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats counter */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((st, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-100 text-center shadow-xs">
            <span className="text-2xl sm:text-3xl font-extrabold font-mono text-gack-blue-600 block">{st.value}</span>
            <span className="text-[11px] text-gray-400 mt-1 block font-semibold">{st.label}</span>
          </div>
        ))}
      </div>

      {/* Team profiles */}
      <div className="space-y-5">
        <div className="text-center space-y-1">
          <h3 className="text-lg font-bold text-gray-900 flex items-center justify-center gap-1.5 uppercase">
            <Users className="w-5 h-5 text-team-orange-500" />
            <span>टीम निखिल सिंह के प्रमुख सदस्य</span>
          </h3>
          <p className="text-xs text-gray-400">कॉलेज परिसर में हमेशा छात्रों के लिए खड़े रहने वाले आपके सहयोगी</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialTeamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border border-gray-150 p-6 flex flex-col justify-between hover:shadow-md hover:border-gack-blue-200 transition-all shadow-xs"
            >
              <div className="space-y-4">
                {/* Simulated profile avatar */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-linear-to-tr from-gack-blue-600 to-team-orange-500 text-white font-extrabold flex items-center justify-center text-sm shadow-inner shrink-0 select-none">
                    {member.name.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-900">{member.name}</h4>
                    <span className="text-[10px] text-team-orange-600 font-extrabold uppercase tracking-wide">
                      {member.designationInHindi}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed min-h-[96px]">
                  {member.description}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-2">
                <a
                  href={`tel:+91${member.phone}`}
                  className="flex-1 py-2 bg-gack-blue-50 hover:bg-gack-blue-100/80 text-gack-blue-700 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>कॉल करें</span>
                </a>

                {member.instagram && (
                  <a
                    href={`https://instagram.com/${member.instagram}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-pink-50 hover:bg-pink-100 text-pink-600 rounded-lg transition-colors cursor-pointer"
                    title="Instagram Profile"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}

                {member.whatsapp && (
                  <a
                    href={`https://wa.me/${member.whatsapp}?text=नमस्ते%20${member.name},%20मुझे%20सहायता%20चाहिए।`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors cursor-pointer"
                    title="WhatsApp Chat"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Suggestion form */}
      <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-150 max-w-2xl mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-team-orange-100 text-team-orange-600 rounded-xl flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-gray-900">सुझाव या सीधा संपर्क पत्र (Suggestion Box)</h4>
            <p className="text-xs text-gray-400">यदि आपके पास कॉलेज सुधार संबंधी कोई सकारात्मक सुझाव है, तो सीधे साझा करें।</p>
          </div>
        </div>

        {suggSubmitted ? (
          <div className="bg-green-50 text-green-700 border border-green-150 rounded-xl p-4 text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-green-600 shrink-0" />
            <span>सुझाव प्राप्त हुआ! छात्र कल्याण समिति इस पर विचार करेगी। धन्यवाद।</span>
          </div>
        ) : (
          <form onSubmit={handleSuggSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="आपका नाम (वैकल्पिक)"
                value={suggName}
                onChange={(e) => setSuggName(e.target.value)}
                className="px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-team-orange-500"
              />
              <input
                type="tel"
                maxLength={10}
                placeholder="मोबाइल नंबर (वैकल्पिक)"
                value={suggMobile}
                onChange={(e) => setSuggMobile(e.target.value.replace(/\D/g, ''))}
                className="px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-team-orange-500 font-mono"
              />
            </div>

            <textarea
              required
              rows={3}
              placeholder="आपका बहुमूल्य सुझाव यहाँ लिखें (उदा. कॉलेज में पेयजल की समस्या, बेंच सुधार, स्पोर्ट्स आइटम वितरण)..."
              value={suggText}
              onChange={(e) => setSuggText(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-team-orange-500 resize-y min-h-[90px]"
            />

            <button
              type="submit"
              className="w-full py-2.5 bg-team-orange-500 hover:bg-team-orange-600 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer uppercase tracking-wider"
            >
              सुझाव पेटी में डालें (Submit Suggestion)
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
