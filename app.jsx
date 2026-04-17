import React, { useState, useEffect } from 'react';
import { 
  Calculator, Info, Share2, GraduationCap, CheckCircle2, 
  AlertCircle, ToggleLeft, ToggleRight, FileText, 
  ListChecks, BookOpen, ExternalLink, HelpCircle, 
  ChevronRight, Download, Heart, Languages, Linkedin, Globe
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('calculator');
  const [lang, setLang] = useState('en'); // 'en' or 'de'
  const [isBanglaMode, setIsBanglaMode] = useState(true);
  const [currentGrade, setCurrentGrade] = useState('');
  const [hscGrade, setHscGrade] = useState('');
  const [maxGrade, setMaxGrade] = useState('');
  const [minGrade, setMinGrade] = useState('');
  
  const [germanGrade, setGermanGrade] = useState(null);
  const [hscGerman, setHscGerman] = useState(null);
  const [overallGrade, setOverallGrade] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const content = {
    en: {
      nav: { calculator: 'Calculator', guide: 'Step Guide', checklist: 'Documents', faq: 'FAQ' },
      labels: {
        assessment: 'Live Assessment',
        bdMode: 'BD Mode',
        uniCgpa: 'University CGPA',
        hscResult: 'HSC Result',
        maxScale: 'Max Scale',
        minPass: 'Min Pass',
        germanGrade: 'German Grade',
        uniGer: 'UNI ➔ GER',
        hscGer: 'HSC ➔ GER',
        copy: 'Copy for Resume',
        pdf: 'PDF',
        pdfGenerating: 'Generating...',
        pdfLayoutHint: 'PDF includes: profile, input values, converted grades, formula, and disclaimer.',
        aboutTitle: 'About VPD',
        aboutDesc: '"Verschobene Prozente der Durchschnitt — Shifted Percentages of Average. A standardized method for converting international grades into the German grading system."',
        formula: 'The Formula',
        guideTitle: 'Authentic Application Roadmap',
        disclaimer: '"This tool follows the Modified Bavarian Formula as used by Uni-Assist and German institutions. Always check official DAAD guidelines for the most current information."'
      },
      checklist: [
        "Bachelor Degree Certificate", "Official Transcripts (All Semesters)", 
        "Passport (Signed Copy)", "IELTS / Duolingo Proof", 
        "Europass CV", "Motivation Letter (LOM)", 
        "HSC / SSC Certificates", "German Language Proof"
      ],
      faq: [
        { q: "How long does VPD take?", a: "Normally 4-6 weeks. It is recommended to apply at least 2 months before the deadline." },
        { q: "Is VPD valid for a lifetime?", a: "No, it is usually valid for 1 year from the date of issuance." },
        { q: "Can I apply without a final degree?", a: "Yes, many universities accept preliminary transcripts if you are in your final year." }
      ]
    },
    de: {
      nav: { calculator: 'Rechner', guide: 'Anleitung', checklist: 'Dokumente', faq: 'FAQ' },
      labels: {
        assessment: 'Live-Bewertung',
        bdMode: 'BD-Modus',
        uniCgpa: 'Universität CGPA',
        hscResult: 'HSC-Ergebnis',
        maxScale: 'Max. Skala',
        minPass: 'Mindestnote',
        germanGrade: 'Deutsche Note',
        uniGer: 'UNI ➔ GER',
        hscGer: 'HSC ➔ GER',
        copy: 'Für Lebenslauf kopieren',
        pdf: 'PDF',
        pdfGenerating: 'Wird erstellt...',
        pdfLayoutHint: 'PDF enthalt: Profil, Eingabewerte, umgerechnete Noten, Formel und Hinweis.',
        aboutTitle: 'Über VPD',
        aboutDesc: '"Verschobene Prozente der Durchschnitt. Eine standardisierte Methode zur Umrechnung internationaler Noten in das deutsche Notensystem."',
        formula: 'Die Formel',
        guideTitle: 'Offizieller Bewerbungsplan',
        disclaimer: '"Dieses Tool folgt der modifizierten bayerischen Formel, wie sie von Uni-Assist und deutschen Institutionen verwendet wird. Prüfen Sie immer die offiziellen DAAD-Richtlinien."'
      },
      checklist: [
        "Bachelor-Urkunde", "Offizielle Transkripte (Alle Semester)", 
        "Reisepass (unterschriebene Kopie)", "IELTS / Duolingo Nachweis", 
        "Europass-Lebenslauf", "Motivationsschreiben (LOM)", 
        "HSC / SSC Zeugnisse", "Deutschsprachnachweis"
      ],
      faq: [
        { q: "Wie lange dauert die VPD?", a: "Normalerweise 4-6 Wochen. Es wird empfohlen, sich mindestens 2 Monate vor Ablauf der Frist zu bewerben." },
        { q: "Ist die VPD lebenslang gültig?", a: "Nein, sie ist in der Regel 1 Jahr ab Ausstellungsdatum gültig." },
        { q: "Kann ich mich ohne Abschluss bewerben?", a: "Ja, viele Universitäten akzeptieren vorläufige Transkripte, wenn Sie sich im letzten Jahr befinden." }
      ]
    }
  };

  const t = content[lang];

  const convertToGerman = (nd, nmax, nmin) => {
    if (isNaN(nd) || isNaN(nmax) || isNaN(nmin)) return null;
    if (nd > nmax || nd < nmin || nmax <= nmin) return "Invalid";
    const result = 1 + 3 * ((nmax - nd) / (nmax - nmin));
    return Math.max(1.0, Math.min(4.0, result));
  };

  useEffect(() => {
    const uniRes = convertToGerman(parseFloat(currentGrade), parseFloat(maxGrade), parseFloat(minGrade));
    setGermanGrade(uniRes);
    const hscRes = convertToGerman(parseFloat(hscGrade), 5.0, 1.0);
    setHscGerman(hscRes);

    if (uniRes === "Invalid" || hscRes === "Invalid") {
      setOverallGrade("Invalid");
    } else if (isBanglaMode && uniRes !== null && hscRes !== null) {
      setOverallGrade(((uniRes + hscRes) / 2).toFixed(2));
    } else {
      setOverallGrade(uniRes ? uniRes.toFixed(2) : null);
    }
  }, [currentGrade, hscGrade, maxGrade, minGrade, isBanglaMode]);

  const getGradeInfo = (grade) => {
    const g = parseFloat(grade);
    if (isNaN(g)) return { l: "Invalid", c: "text-slate-400", bg: "bg-slate-50", e: "⚠️" };
    if (g <= 1.5) return { l: "Sehr Gut / Excellent", c: "text-emerald-600", bg: "bg-emerald-50", e: "🦍" };
    if (g <= 2.5) return { l: "Gut / Good", c: "text-blue-600", bg: "bg-blue-50", e: "😄" };
    if (g <= 3.5) return { l: "Befriedigend / Satisfactory", c: "text-amber-600", bg: "bg-amber-50", e: "😐" };
    if (g <= 4.0) return { l: "Ausreichend / Sufficient", c: "text-orange-600", bg: "bg-orange-50", e: "😕" };
    return { l: "Mangelhaft / Deficient", c: "text-rose-600", bg: "bg-rose-50", e: "🥲" };
  };

  const info = getGradeInfo(overallGrade);

  const handleLanguageToggle = () => {
    setLang(prev => prev === 'en' ? 'de' : 'en');
  };

  const overallNumeric = Number.parseFloat(overallGrade);
  const gradePointerLeft = Number.isFinite(overallNumeric)
    ? Math.min(100, Math.max(0, (overallNumeric - 1) * 25))
    : 0;

  const formatGrade = (value) => {
    if (value === 'Invalid') return 'Invalid';
    if (value === null || value === undefined) return 'N/A';
    const numericValue = Number(value);
    if (Number.isNaN(numericValue)) return String(value);
    return numericValue.toFixed(2);
  };

  const handleDownloadPdf = async () => {
    try {
      setIsGeneratingPdf(true);
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ unit: 'pt', format: 'a4' });

      const pageWidth = doc.internal.pageSize.getWidth();
      const left = 40;
      let y = 40;

      doc.setFillColor(15, 23, 42);
      doc.roundedRect(left, y, pageWidth - 80, 88, 12, 12, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('VPD Grade Report', left + 20, y + 32);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.text('Musfiqur | Building software for the web', left + 20, y + 54);
      doc.text(`Generated: ${new Date().toLocaleString()}`, left + 20, y + 74);

      y += 120;

      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('Inputs', left, y);
      y += 22;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const inputLines = [
        `${t.labels.uniCgpa}: ${currentGrade}`,
        `${t.labels.hscResult}: ${hscGrade}`,
        `${t.labels.maxScale}: ${maxGrade}`,
        `${t.labels.minPass}: ${minGrade}`,
        `${t.labels.bdMode}: ${isBanglaMode ? 'ON' : 'OFF'}`
      ];
      inputLines.forEach((line) => {
        doc.text(line, left + 10, y);
        y += 18;
      });

      y += 10;
      doc.setDrawColor(226, 232, 240);
      doc.line(left, y, pageWidth - left, y);
      y += 24;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('Converted Results', left, y);
      y += 22;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const pdfUniLabel = String(t.labels.uniGer).replace('➔', '->');
      const pdfHscLabel = String(t.labels.hscGer).replace('➔', '->');
      const resultLines = [
        `${t.labels.germanGrade}: ${formatGrade(overallGrade)}`,
        `${pdfUniLabel}: ${formatGrade(germanGrade)}`,
        `${pdfHscLabel}: ${formatGrade(hscGerman)}`
      ];
      resultLines.forEach((line) => {
        doc.text(line, left + 10, y);
        y += 18;
      });

      y += 10;
      doc.setDrawColor(226, 232, 240);
      doc.line(left, y, pageWidth - left, y);
      y += 24;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('Formula', left, y);
      y += 20;
      doc.setFont('courier', 'normal');
      doc.setFontSize(10);
      doc.text('G = 1 + 3 * ((Nmax - Nd) / (Nmax - Nmin))', left + 10, y);
      y += 26;

      doc.setFont('helvetica', 'italic');
      doc.setTextColor(100, 116, 139);
      const disclaimerLines = doc.splitTextToSize(t.labels.disclaimer, pageWidth - 80);
      doc.text(disclaimerLines, left, y);

      const pageHeight = doc.internal.pageSize.getHeight();
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      const footerY = pageHeight - 24;
      const footerText = 'Made by Musfiqur with';
      doc.text(footerText, left, footerY);

      // Draw a small red heart icon to avoid unicode glyph issues in default PDF fonts.
      const heartX = left + doc.getTextWidth(footerText) + 12;
      const heartY = footerY - 3;
      doc.setFillColor(225, 29, 72);
      doc.circle(heartX - 3.2, heartY - 1.5, 3.2, 'F');
      doc.circle(heartX + 3.2, heartY - 1.5, 3.2, 'F');
      doc.triangle(heartX - 6.4, heartY - 0.5, heartX + 6.4, heartY - 0.5, heartX, heartY + 8.2, 'F');

      const safeOverall = formatGrade(overallGrade).replace(/\s+/g, '_');
      doc.save(`vpd-report-${safeOverall}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
      window.alert(lang === 'en' ? 'PDF generation failed. Please try again.' : 'PDF-Erstellung fehlgeschlagen. Bitte erneut versuchen.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-slate-900 pb-20 selection:bg-rose-100">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2 rounded-xl text-white shadow-lg">
              <GraduationCap size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl leading-none uppercase tracking-tighter">GermanHub</span>
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Bildung Edition</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            {Object.keys(t.nav).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === key ? 'text-rose-600 border-b-2 border-rose-600 pb-1' : 'text-slate-400'}`}
              >
                {t.nav[key]}
              </button>
            ))}
          </div>

          <button 
            onClick={handleLanguageToggle}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-full text-xs font-black transition-all border border-slate-200"
          >
            <Languages size={14} className="text-rose-600" />
            <span className="uppercase">{lang === 'en' ? 'ENG / DEU' : 'DEU / ENG'}</span>
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 mt-12 space-y-12">
        {activeTab === 'calculator' && (
          <div className="animate-in fade-in zoom-in duration-500 space-y-12">
            <div className="grid lg:grid-cols-12 gap-12">
              {/* Inputs */}
              <div className="lg:col-span-5">
                <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-black tracking-tight">{t.nav.calculator}</h2>
                    <button 
                      onClick={() => setIsBanglaMode(!isBanglaMode)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${isBanglaMode ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}
                    >
                      {isBanglaMode ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                      {t.labels.bdMode}
                    </button>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t.labels.uniCgpa}</label>
                      <input
                        type="number" step="0.01" value={currentGrade}
                        autoComplete="off"
                        placeholder="3.00"
                        onChange={(e) => setCurrentGrade(e.target.value)}
                        className="w-full px-6 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white outline-none font-bold text-xl transition-all shadow-inner placeholder:text-slate-300"
                      />
                    </div>
                    {isBanglaMode && (
                      <div className="space-y-3 animate-in slide-in-from-top-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t.labels.hscResult}</label>
                        <input
                          type="number" step="0.01" value={hscGrade}
                          autoComplete="off"
                          placeholder="5.00"
                          onChange={(e) => setHscGrade(e.target.value)}
                          className="w-full px-6 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-rose-500 focus:bg-white outline-none font-bold text-xl transition-all shadow-inner placeholder:text-slate-300"
                        />
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t.labels.maxScale}</label>
                        <input type="number" step="0.01" value={maxGrade} autoComplete="off" placeholder="4.00" onChange={(e) => setMaxGrade(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center font-bold placeholder:text-slate-300" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{t.labels.minPass}</label>
                        <input type="number" step="0.01" value={minGrade} autoComplete="off" placeholder="2.00" onChange={(e) => setMinGrade(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center font-bold placeholder:text-slate-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Assessment Box */}
              <div className="lg:col-span-7">
                <div className="bg-white p-10 rounded-[3.5rem] shadow-2xl border border-slate-100 h-full relative overflow-hidden group">
                  <div className="flex items-center justify-between mb-12">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">{t.labels.assessment}</span>
                    <div className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-[11px] uppercase tracking-widest ${info.bg} ${info.c}`}>
                      <span>{info.e}</span> {info.l}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="relative">
                      <div className={`text-[12rem] font-black leading-none tracking-tighter transition-all ${info.c}`}>
                        {overallGrade ?? '--'}
                      </div>
                      <div className="absolute -bottom-4 left-0 w-full text-center">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t.labels.germanGrade}</span>
                      </div>
                    </div>

                    <div className="flex-1 w-full space-y-8">
                      <div className="space-y-4">
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <span>Excellent (1.0)</span>
                          <span>Failed (4.0+)</span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full relative overflow-hidden">
                          <div className="absolute h-full w-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 opacity-20"></div>
                          <div 
                            className="absolute h-full w-2 bg-slate-900 rounded-full transition-all duration-700 ease-out z-10 shadow-lg"
                            style={{ left: `${gradePointerLeft}%`, transform: 'translateX(-50%)' }}
                          ></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 group-hover:bg-white transition-all">
                          <div className="text-[10px] font-black text-slate-400 uppercase mb-2">{t.labels.uniGer}</div>
                          <div className="text-2xl font-black text-slate-700">{germanGrade === "Invalid" ? "-" : germanGrade?.toFixed(2)}</div>
                        </div>
                        <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 group-hover:bg-white transition-all">
                          <div className="text-[10px] font-black text-slate-400 uppercase mb-2">{t.labels.hscGer}</div>
                          <div className="text-2xl font-black text-slate-700">{hscGerman === "Invalid" ? "-" : hscGerman?.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 flex flex-wrap gap-4">
                    <button 
                      onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                      className="flex-1 flex items-center justify-center gap-3 py-5 bg-slate-900 text-white font-black rounded-[1.5rem] text-sm hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200"
                    >
                      {copied ? <CheckCircle2 size={18} /> : <Share2 size={18} />}
                      {copied ? (lang === 'en' ? 'Copied' : 'Kopiert') : t.labels.copy}
                    </button>
                    <button
                      onClick={handleDownloadPdf}
                      disabled={isGeneratingPdf}
                      className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-700 font-black rounded-[1.5rem] text-sm hover:border-slate-200 transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Download size={18} /> {isGeneratingPdf ? t.labels.pdfGenerating : t.labels.pdf}
                    </button>
                  </div>
                  <p className="mt-4 text-[11px] text-slate-400 font-bold">{t.labels.pdfLayoutHint}</p>
                </div>
              </div>
            </div>

            {/* Bottom: Grade Scale & About VPD */}
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-2 h-8 bg-rose-500 rounded-full"></div>
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">{lang === 'en' ? 'German Grade Scale' : 'Deutsche Notenskala'}</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { r: "1.0 - 1.5", l: "Sehr Gut / Excellent", p: "90-100%", c: "bg-emerald-500" },
                    { r: "1.6 - 2.5", l: "Gut / Good", p: "80-89%", c: "bg-blue-500" },
                    { r: "2.6 - 3.5", l: "Befriedigend / Satisfactory", p: "65-79%", c: "bg-amber-500" },
                    { r: "3.6 - 4.0", l: "Ausreichend / Sufficient", p: "50-64%", c: "bg-orange-500" },
                    { r: "4.1 - 5.0", l: "Mangelhaft / Deficient", p: "0-49%", c: "bg-rose-500" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full ${item.c}`}></div>
                        <span className="font-bold text-slate-800 text-sm">{item.r}</span>
                      </div>
                      <div className="flex items-center gap-8">
                        <span className="text-xs font-bold text-slate-400 uppercase">{item.l}</span>
                        <span className="text-[10px] font-black text-slate-300 w-12 text-right">{item.p}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col">
                <div className="mb-8">
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">{t.labels.aboutTitle}</h3>
                   <p className="text-sm font-medium text-slate-500 leading-relaxed italic">
                     {t.labels.aboutDesc}
                   </p>
                </div>
                <div className="mt-auto bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">{t.labels.formula}</h4>
                  <div className="font-mono text-xs space-y-2">
                    <div className="flex gap-2">
                      <span className="text-rose-500 font-bold">G</span>
                      <span className="text-slate-400">=</span>
                      <span className="text-slate-600">((<span className="text-rose-500">Nmax</span> - <span className="text-rose-500">Nd</span>)</span>
                    </div>
                    <div className="pl-6 flex gap-2">
                      <span className="text-slate-400">÷</span>
                      <span className="text-slate-600">(<span className="text-rose-500">Nmax</span> - <span className="text-rose-500">Nmin</span>))</span>
                    </div>
                    <div className="pl-6 flex gap-2">
                      <span className="text-slate-400">×</span>
                      <span className="text-slate-600">3 + 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Musfiqur Card */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 max-w-xl mx-auto flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-slate-900 flex items-center justify-center shadow-lg overflow-hidden p-2">
                <img
                  src="https://musfiqurr661.github.io/Md-Musfiqur-Rahman/favicon/apple-touch-icon.png"
                  alt="Musfiqur favicon"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-black text-slate-900">Musfiqur</h3>
                <p className="text-sm font-bold text-slate-400 mt-1">{lang === 'en' ? 'AI/ML Research Enthusiast || Web Developer' : 'Web-Entwickler || KI/ML-Forscher'}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                  <a
                    href="https://www.linkedin.com/in/musfiqur661/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all"
                  >
                    <Linkedin size={14} className="text-blue-600" /> in/musfiqur
                  </a>
                  <a
                    href="https://musfiqurr661.github.io/Md-Musfiqur-Rahman/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all"
                  >
                    <Globe size={14} className="text-rose-500" /> musfiqur.me
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'guide' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto space-y-12">
            <h2 className="text-3xl font-black text-center mb-12 uppercase tracking-tighter italic">{t.labels.guideTitle}</h2>
            <div className="grid gap-8">
              {[
                { s: "01", t: lang === 'en' ? "Document Preparation" : "Dokumentenvorbereitung", d: lang === 'en' ? "Collect all official transcripts and degree certificates." : "Sammeln Sie alle offiziellen Zeugnisse." },
                { s: "02", t: lang === 'en' ? "Official Attestation" : "Amtliche Beglaubigung", d: lang === 'en' ? "Get your copies attested by the German Embassy." : "Lassen Sie Kopien von der deutschen Botschaft beglaubigen." },
                { s: "03", t: lang === 'en' ? "Uni-Assist Portal" : "Uni-Assist Portal", d: lang === 'en' ? "Register at My.Uni-Assist.de and create your application." : "Registrieren Sie sich bei My.Uni-Assist.de und erstellen Sie Ihren Antrag." },
                { s: "04", t: lang === 'en' ? "Payment & Submission" : "Zahlung & Einreichung", d: lang === 'en' ? "Pay €75 for the 1st application and €30 for each subsequent." : "Zahlen Sie 75 € für den 1. Antrag und 30 € für jeden weiteren." },
                { s: "05", t: lang === 'en' ? "Physical Mailing" : "Postalischer Versand", d: lang === 'en' ? "If required, send your attested hard copies to Berlin." : "Falls erforderlich, senden Sie Ihre beglaubigten Kopien nach Berlin." }
              ].map((step, i) => (
                <div key={i} className="flex gap-8 items-start bg-white p-8 rounded-[2rem] shadow-lg border border-slate-100 hover:border-rose-200 transition-all">
                  <div className="text-4xl font-black text-rose-100 italic">{step.s}</div>
                  <div>
                    <h4 className="text-xl font-black text-slate-800 mb-2">{step.t}</h4>
                    <p className="text-sm text-slate-500 font-medium">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'checklist' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
            <h2 className="text-3xl font-black mb-12 text-center uppercase tracking-tighter">{lang === 'en' ? 'Document Checklist' : 'Checkliste für Dokumente'}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {t.checklist.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-5 hover:bg-slate-50 transition-all">
                  <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="text-sm font-black text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-black mb-12 text-center uppercase tracking-tighter italic">{lang === 'en' ? 'Common Questions' : 'Häufige Fragen'}</h2>
            {t.faq.map((item, idx) => (
              <details key={idx} className="group bg-white border border-slate-200 rounded-[2rem] overflow-hidden transition-all">
                <summary className="p-8 cursor-pointer font-black text-slate-800 flex justify-between items-center group-open:bg-slate-50">
                  {item.q}
                  <ChevronRight size={18} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="p-8 pt-0 text-sm text-slate-500 font-medium bg-slate-50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        )}
      </main>

      {/* Footer & Disclaimer */}
      <footer className="mt-20 py-12 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xs font-black text-slate-300 uppercase tracking-widest">Powered by</span>
            <div className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-black text-slate-500 uppercase">Official Formula 2024</div>
          </div>
          
          <div className="flex items-center gap-2 text-slate-400 font-bold text-sm mb-6">
            Made with <Heart size={16} className="text-rose-500 fill-rose-500 animate-pulse" /> by 
            <span className="text-slate-900 font-black px-2 py-1 bg-rose-50 rounded-lg">Musfiqur</span>
          </div>

          <p className="text-[10px] text-slate-400 text-center max-w-2xl leading-relaxed italic border border-slate-100 p-4 rounded-2xl bg-white/50">
            {t.labels.disclaimer}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;