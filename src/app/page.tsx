'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Download, 
  Printer, 
  RefreshCcw, 
  Info, 
  ArrowRight,
  FileText,
  Globe,
  Briefcase,
  Users,
  Wallet,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { ChecklistData } from '@/lib/types';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Home() {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [formData, setFormData] = useState({
    visaType: '',
    nationality: '',
    employment: '',
    marital: '',
    children: '',
    funding: '',
    prevVisit: ''
  });
  const [checklist, setChecklist] = useState<ChecklistData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const checklistRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateChecklist = async () => {
    if (Object.values(formData).some(v => v === '')) {
      alert('Please fill in all fields to generate your personalised checklist.');
      return;
    }
    setStep('loading');
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error('Generation failed');
      const data = await response.json();
      const initializedCategories = data.categories.map((cat: any) => ({
        ...cat,
        documents: cat.documents.map((doc: any) => ({ ...doc, status: 'missing' }))
      }));
      setChecklist({ ...data, categories: initializedCategories });
      setStep('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
      alert('Unable to generate checklist. Please check your connection and try again.');
      setStep('form');
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleStatus = (catIndex: number, docIndex: number) => {
    if (!checklist) return;
    const newCategories = [...checklist.categories];
    const doc = newCategories[catIndex].documents[docIndex];
    const cycle: ('missing' | 'progress' | 'got')[] = ['missing', 'progress', 'got'];
    doc.status = cycle[(cycle.indexOf(doc.status) + 1) % cycle.length];
    setChecklist({ ...checklist, categories: newCategories });
  };

  const totalDocs = checklist?.categories.reduce((acc, cat) => acc + cat.documents.length, 0) || 0;
  const readyDocs = checklist?.categories.reduce((acc, cat) =>
    acc + cat.documents.filter(d => d.status === 'got').length, 0) || 0;
  const progressPercent = totalDocs > 0 ? Math.round((readyDocs / totalDocs) * 100) : 0;

  const downloadPDF = async () => {
    if (!checklistRef.current) return;
    const canvas = await html2canvas(checklistRef.current, { scale: 2, useCORS: true, logging: false, backgroundColor: '#F8FAFC' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`LearnReady_Checklist_${formData.visaType}.pdf`);
  };

  const SelectField = ({ label, name, icon: Icon, options, placeholder }: any) => (
    <div className="space-y-2 group">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1 group-focus-within:text-blue-500 transition-colors">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors pointer-events-none z-10">
          <Icon size={18} strokeWidth={2.5} />
        </div>
        <select
          name={name}
          value={(formData as any)[name]}
          onChange={handleInputChange}
          className="w-full h-14 bg-white border-2 border-gray-100 rounded-2xl pl-12 pr-10 text-gray-800 font-bold text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none appearance-none cursor-pointer hover:border-gray-200 shadow-sm"
        >
          <option value="">{placeholder}</option>
          {options.map((opt: string) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <ChevronDown size={18} />
        </div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen pb-20">

      {/* ─── HEADER ─── */}
      <header className="glass sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-dark rounded-lg flex items-center justify-center text-white font-black text-base shadow-sm">L</div>
            <span className="font-syne font-extrabold text-xl tracking-tight text-dark">
              Learn<span className="text-blue-600">Ready</span>
            </span>
            <span className="ml-1 text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase tracking-widest">AI Tools</span>
          </div>
        </div>
      </header>

      {/* ─── HERO (compact) ─── */}
      <section className="relative bg-dark text-white pt-16 pb-28 overflow-hidden">
        <div className="mesh-gradient opacity-40" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-blue-400 text-[10px] font-black uppercase tracking-[0.25em] mb-6"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
            </span>
            AI-Powered · 2026 UK Rules
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-syne font-extrabold mb-5 leading-tight tracking-tight"
          >
            Your UK Visa <br />
            <span className="text-gradient">Document Checklist</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-gray-400 max-w-xl mx-auto leading-relaxed font-medium mb-10"
          >
            Stop guessing. Get a personalised, categorised document list based on your exact visa type and personal situation — in seconds.
          </motion.p>

          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-50">
            {[['100%', 'Personalised'], ['Track', 'Your Progress'], ['Print', 'Ready to Use']].map(([stat, label]) => (
              <div key={label} className="flex flex-col items-center">
                <span className="text-2xl font-bold font-syne">{stat}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-500">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT ─── */}
      <div className="max-w-3xl mx-auto px-6 -mt-16 relative z-20">
        <AnimatePresence mode="wait">

          {/* FORM */}
          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-premium border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-pink-500 to-orange-500" />

              <div className="mb-10 text-center">
                <h2 className="text-2xl md:text-3xl font-syne font-extrabold mb-3 tracking-tight">Tell us about your application 📋</h2>
                <p className="text-gray-500 font-medium text-sm">Answer these quick questions and we'll generate your exact document list.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <SelectField label="Visa Type" name="visaType" icon={FileText} placeholder="Select visa type..."
                  options={['Student Visa (Tier 4)', 'Skilled Worker Visa', 'Standard Visitor Visa', 'Family Visa', 'Business Visitor Visa', 'Graduate Visa']} />

                <SelectField label="Your Nationality" name="nationality" icon={Globe} placeholder="Select country..."
                  options={['Nigerian 🇳🇬', 'Ghanaian 🇬🇭', 'Kenyan 🇰🇪', 'South African 🇿🇦', 'Indian 🇮🇳', 'Pakistani 🇵🇰', 'Filipino 🇵🇭', 'American 🇺🇸', 'Chinese 🇨🇳', 'Brazilian 🇧🇷', 'Other']} />

                <SelectField label="Employment Status" name="employment" icon={Briefcase} placeholder="Select status..."
                  options={['Employed (full-time)', 'Self-employed / Business owner', 'Currently a student', 'Not currently working', 'Retired']} />

                <SelectField label="Funding Source" name="funding" icon={Wallet} placeholder="Select funding source..."
                  options={['Self-funded (personal savings)', 'UK employer / Sponsor', 'Family member sponsoring', 'Scholarship / Institution', 'Government sponsorship']} />

                <div className="md:col-span-2">
                  <SelectField label="Marital Status" name="marital" icon={Users} placeholder="Select status..."
                    options={['Single', 'Married', 'Married & travelling with spouse', 'Divorced / Separated']} />
                </div>

                <SelectField label="Do you have children?" name="children" icon={ChevronRight} placeholder="Select..."
                  options={['No children', 'Yes, not travelling with me', 'Yes, travelling with me']} />

                <SelectField label="Previous UK Visits?" name="prevVisit" icon={Clock} placeholder="Select..."
                  options={['Never visited before', 'Yes, had a valid visa before', 'Yes, but was refused once', 'Currently in the UK']} />
              </div>

              <button
                onClick={generateChecklist}
                disabled={isGenerating}
                className="w-full bg-dark hover:bg-blue-600 text-white h-16 rounded-2xl font-syne font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 shadow-premium active:scale-95 disabled:opacity-50 group"
              >
                {isGenerating ? 'Analysing Requirements...' : (
                  <>
                    ✨ Generate My Document Checklist
                    <ArrowRight size={20} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </motion.div>
          )}

          {/* LOADING */}
          {step === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-16 shadow-premium text-center border border-gray-100"
            >
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-blue-50 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                    <Globe className="text-blue-600" size={36} strokeWidth={1.5} />
                  </motion.div>
                </div>
              </div>
              <h2 className="text-2xl font-syne font-extrabold mb-3 tracking-tight">Building Your Checklist…</h2>
              <p className="text-gray-500 font-medium max-w-xs mx-auto mb-6">
                AI is checking requirements for <span className="text-blue-600 font-bold">{formData.nationality}</span> applicants.
              </p>
              <div className="loading-dots flex justify-center gap-2">
                <span></span><span></span><span></span>
              </div>
            </motion.div>
          )}

          {/* RESULT */}
          {step === 'result' && checklist && (
            <motion.div key="result" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">

              {/* Progress Card */}
              <div className="bg-white rounded-3xl p-8 shadow-premium border border-gray-100 overflow-hidden relative hover-card">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-syne font-extrabold tracking-tight">Application Readiness</h2>
                    <p className="text-gray-500 text-sm font-medium mt-1">
                      {progressPercent === 100
                        ? '🎉 All documents ready — you can apply!'
                        : progressPercent >= 80 ? 'Almost ready — nearly there!'
                        : progressPercent >= 40 ? 'Great progress — keep going!'
                        : progressPercent > 0 ? 'Good start — keep going!'
                        : 'Start ticking off documents as you gather them.'}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-4xl font-syne font-extrabold text-blue-600">{readyDocs}</span>
                    <span className="text-xl text-gray-300 font-bold"> / {totalDocs}</span>
                    <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">ready</div>
                  </div>
                </div>

                <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    className="h-full bg-gradient-to-r from-blue-600 via-pink-500 to-orange-400 rounded-full"
                  />
                </div>

                <div className="flex flex-wrap gap-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Got it</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div> In progress</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-gray-200"></div> Missing</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button onClick={downloadPDF} className="h-14 bg-blue-600 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-blue active:scale-95">
                  <Download size={18} /> Download PDF
                </button>
                <button onClick={() => window.print()} className="h-14 bg-white border-2 border-gray-100 text-dark rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:border-blue-500 hover:text-blue-600 transition-all active:scale-95 shadow-premium">
                  <Printer size={18} /> Print Checklist
                </button>
                <button onClick={() => setStep('form')} className="h-14 bg-pink-500 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-pink-600 transition-all shadow-premium active:scale-95">
                  <RefreshCcw size={18} /> New Checklist
                </button>
              </div>

              {/* Checklist */}
              <div ref={checklistRef} className="space-y-8">
                {checklist.categories.map((category, catIdx) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: catIdx * 0.08 }}
                    className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden"
                  >
                    <div className="bg-gray-50/60 px-8 py-5 flex items-center justify-between border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm ring-1 ring-gray-100 flex items-center justify-center text-blue-600">
                          <FileText size={20} strokeWidth={2.5} />
                        </div>
                        <h3 className="font-syne font-bold text-lg tracking-tight">{category.name}</h3>
                      </div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white px-3 py-1.5 rounded-full border border-gray-100">
                        {category.documents.length} docs
                      </span>
                    </div>

                    <div className="divide-y divide-gray-50">
                      {category.documents.map((doc, docIdx) => (
                        <div
                          key={doc.name}
                          className={`px-8 py-6 flex flex-col md:flex-row md:items-start gap-5 transition-colors ${
                            doc.status === 'got' ? 'bg-green-50/20' :
                            doc.status === 'progress' ? 'bg-amber-50/20' : ''
                          }`}
                        >
                          <button
                            onClick={() => toggleStatus(catIdx, docIdx)}
                            title="Click to cycle status"
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all flex-shrink-0 relative ${
                              doc.status === 'got' ? 'bg-green-500 text-white shadow-lg shadow-green-200' :
                              doc.status === 'progress' ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' :
                              'bg-gray-100 text-gray-300 hover:bg-gray-200'
                            }`}
                          >
                            {doc.status === 'got' && <div className="absolute inset-0 rounded-2xl check-pulse border-2 border-green-400" />}
                            {doc.status === 'got' ? <CheckCircle2 size={24} strokeWidth={2.5} /> :
                             doc.status === 'progress' ? <Clock size={24} strokeWidth={2.5} /> :
                             <Circle size={24} strokeWidth={2} />}
                          </button>

                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <h4 className={`font-bold text-base transition-all ${doc.status === 'got' ? 'text-gray-400 line-through' : 'text-dark'}`}>
                                {doc.name}
                              </h4>
                              {doc.important && (
                                <span className="bg-pink-100 text-pink-600 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                                  ⭐ Required
                                </span>
                              )}
                            </div>
                            <p className={`text-sm leading-relaxed font-medium ${doc.status === 'got' ? 'text-gray-300' : 'text-gray-500'}`}>
                              {doc.tip}
                            </p>
                          </div>

                          <div className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mt-1 flex-shrink-0 ${
                            doc.status === 'got' ? 'bg-green-500 text-white' :
                            doc.status === 'progress' ? 'bg-amber-500 text-white' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {doc.status === 'got' ? '✅ Got it' : doc.status === 'progress' ? '⏳ In progress' : '❌ Missing'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Tips Box */}
                <div className="bg-dark rounded-3xl p-10 text-white relative overflow-hidden shadow-premium">
                  <div className="mesh-gradient opacity-30" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-blue">
                        <Info size={24} strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 className="font-syne font-bold text-xl">💡 Important Tips for Your Application</h3>
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mt-0.5">AI-Generated Advice</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {checklist.tips.map((tip, idx) => (
                        <div key={idx} className="flex gap-4">
                          <div className="text-blue-500 font-syne font-extrabold text-4xl opacity-20 leading-none select-none">{idx + 1}</div>
                          <p className="text-gray-400 text-sm leading-relaxed font-medium">{tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => setStep('form')}
                className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-blue-600 text-sm font-bold transition-colors py-4"
              >
                <RefreshCcw size={16} /> Start Over / Generate New Checklist
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ─── FOOTER ─── */}
      <footer className="mt-24 border-t border-gray-100 pt-12 pb-10 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-7 h-7 bg-dark rounded-lg flex items-center justify-center text-white font-black text-sm">L</div>
            <span className="font-syne font-extrabold text-xl tracking-tight text-dark">
              Learn<span className="text-blue-600">Ready</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm font-medium mb-2">© 2026 <strong>LearnReady</strong> — UK Immigration Guidance Platform</p>
          <p className="text-gray-400 text-xs">
            This checklist is AI-generated guidance only. Requirements may vary — always verify at{' '}
            <a href="https://www.gov.uk/browse/visas-immigration" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">gov.uk</a>.
          </p>
        </div>
      </footer>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          header, footer, .action-row, button:not([data-print]) { display: none !important; }
          body { background: white !important; }
          .shadow-premium { box-shadow: none !important; border: 1px solid #eee !important; }
        }
      `}</style>
    </main>
  );
}
