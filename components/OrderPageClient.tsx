'use client';

import { useState } from 'react';

const CHECKOUT_URL = 'https://buy.stripe.com/14A00i24n83x6qpafFgbm00';

type LangCode = 'en' | 'es' | 'ru' | 'ar' | 'bn' | 'fr';

interface Translations {
  secureCheckout: string;
  backToHome: string;
  heading: string;
  subtext: string;
  whatsIncluded: string;
  items: string[];
  sampleQuestion: string;
  question: string;
  answerA: string;
  answerB: string;
  productName: string;
  productDesc: string;
  included: string;
  totalToday: string;
  cta: string;
  instantDelivery: string;
  securePayment: string;
  fullRefund: string;
  chooseDocLang: string;
}

const translations: Record<LangCode, Translations> = {
  en: {
    secureCheckout: 'Secure checkout',
    backToHome: '← Back to home',
    heading: "You're one step away",
    subtext: 'Review what\'s included, then complete your purchase below.',
    whatsIncluded: "What's Included",
    items: [
      'Full study guide — PDF, instant download',
      '150+ original practice questions',
      'Full answer explanations',
      'Map & geography module',
      'Updated for 2026 TLC rules',
      'Written at Grade 6 reading level',
    ],
    sampleQuestion: 'Can you answer this?',
    question: 'A passenger asks you to take them to LaGuardia Airport. Which borough is LaGuardia Airport located in?',
    answerA: 'Brooklyn',
    answerB: 'Queens ✓',
    productName: 'TLC Exam Prep — Full Guide',
    productDesc: 'Instant PDF download',
    included: 'Included',
    totalToday: 'Total today',
    cta: 'Complete Purchase — $24.99',
    instantDelivery: 'Instant delivery',
    securePayment: 'Secure payment',
    fullRefund: 'Full refund available',
    chooseDocLang: 'Choose your guide language',
  },
  es: {
    secureCheckout: 'Pago seguro',
    backToHome: '← Volver al inicio',
    heading: 'Estás a un paso',
    subtext: 'Revisa lo que está incluido y completa tu compra abajo.',
    whatsIncluded: 'Qué Incluye',
    items: [
      'Guía completa — PDF, descarga inmediata',
      '150+ preguntas de práctica originales',
      'Explicaciones completas de respuestas',
      'Módulo de mapas y geografía',
      'Actualizado para las reglas TLC 2026',
      'Escrito a nivel de lectura de 6to grado',
    ],
    sampleQuestion: '¿Puedes responder esto?',
    question: 'Un pasajero te pide que lo lleves al aeropuerto LaGuardia. ¿En qué barrio se encuentra el aeropuerto LaGuardia?',
    answerA: 'Brooklyn',
    answerB: 'Queens ✓',
    productName: 'TLC Exam Prep — Guía Completa',
    productDesc: 'Descarga inmediata en PDF',
    included: 'Incluido',
    totalToday: 'Total hoy',
    cta: 'Completar Compra — $24.99',
    instantDelivery: 'Entrega inmediata',
    securePayment: 'Pago seguro',
    fullRefund: 'Reembolso completo disponible',
    chooseDocLang: 'Elige el idioma de tu guía',
  },
  ru: {
    secureCheckout: 'Безопасная оплата',
    backToHome: '← На главную',
    heading: 'Вы в одном шаге',
    subtext: 'Проверьте, что входит в комплект, и завершите покупку ниже.',
    whatsIncluded: 'Что включено',
    items: [
      'Полное руководство — PDF, мгновенная загрузка',
      '150+ оригинальных практических вопросов',
      'Полные объяснения ответов',
      'Модуль карт и географии',
      'Обновлено по правилам TLC 2026',
      'Написано на уровне 6-го класса',
    ],
    sampleQuestion: 'Сможете ответить?',
    question: 'Пассажир просит отвезти его в аэропорт Ла-Гуардия. В каком районе находится аэропорт Ла-Гуардия?',
    answerA: 'Бруклин',
    answerB: 'Куинс ✓',
    productName: 'TLC Exam Prep — Полное руководство',
    productDesc: 'Мгновенная загрузка PDF',
    included: 'Включено',
    totalToday: 'Итого сегодня',
    cta: 'Завершить покупку — $24.99',
    instantDelivery: 'Мгновенная доставка',
    securePayment: 'Безопасная оплата',
    fullRefund: 'Полный возврат средств',
    chooseDocLang: 'Выберите язык руководства',
  },
  ar: {
    secureCheckout: 'دفع آمن',
    backToHome: 'العودة إلى الرئيسية →',
    heading: 'أنت على بُعد خطوة واحدة',
    subtext: 'راجع ما هو مدرج، ثم أكمل عملية الشراء أدناه.',
    whatsIncluded: 'ما الذي يتضمنه',
    items: [
      'دليل دراسة كامل — PDF، تنزيل فوري',
      '150+ سؤال تدريبي أصلي',
      'شرح كامل للإجابات',
      'وحدة الخرائط والجغرافيا',
      'محدّث لقواعد TLC 2026',
      'مكتوب بمستوى الصف السادس',
    ],
    sampleQuestion: 'هل يمكنك الإجابة على هذا؟',
    question: 'يطلب منك راكب اصطحابه إلى مطار لاغوارديا. في أي حي يقع مطار لاغوارديا؟',
    answerA: 'بروكلين',
    answerB: 'كوينز ✓',
    productName: 'TLC Exam Prep — الدليل الكامل',
    productDesc: 'تنزيل PDF فوري',
    included: 'مدرج',
    totalToday: 'المجموع اليوم',
    cta: 'إتمام الشراء — $24.99',
    instantDelivery: 'تسليم فوري',
    securePayment: 'دفع آمن',
    fullRefund: 'استرداد كامل متاح',
    chooseDocLang: 'اختر لغة الدليل',
  },
  bn: {
    secureCheckout: 'নিরাপদ চেকআউট',
    backToHome: '← হোমে ফিরুন',
    heading: 'আপনি মাত্র এক ধাপ দূরে',
    subtext: 'কী অন্তর্ভুক্ত তা দেখুন, তারপর নিচে আপনার কেনাকাটা সম্পূর্ণ করুন।',
    whatsIncluded: 'কী অন্তর্ভুক্ত',
    items: [
      'সম্পূর্ণ স্টাডি গাইড — PDF, তাৎক্ষণিক ডাউনলোড',
      '১৫০+ মূল অনুশীলন প্রশ্ন',
      'সম্পূর্ণ উত্তর ব্যাখ্যা',
      'ম্যাপ ও ভূগোল মডিউল',
      '২০২৬ TLC নিয়মের জন্য আপডেট',
      '৬ষ্ঠ শ্রেণির পড়ার স্তরে লেখা',
    ],
    sampleQuestion: 'আপনি কি এটার উত্তর দিতে পারবেন?',
    question: 'একজন যাত্রী আপনাকে LaGuardia বিমানবন্দরে নিয়ে যেতে বলেছেন। LaGuardia বিমানবন্দর কোন বরোতে অবস্থিত?',
    answerA: 'ব্রুকলিন',
    answerB: 'কুইন্স ✓',
    productName: 'TLC Exam Prep — সম্পূর্ণ গাইড',
    productDesc: 'তাৎক্ষণিক PDF ডাউনলোড',
    included: 'অন্তর্ভুক্ত',
    totalToday: 'আজকের মোট',
    cta: 'কেনাকাটা সম্পূর্ণ করুন — $24.99',
    instantDelivery: 'তাৎক্ষণিক ডেলিভারি',
    securePayment: 'নিরাপদ পেমেন্ট',
    fullRefund: 'সম্পূর্ণ ফেরত পাওয়া যাবে',
    chooseDocLang: 'আপনার গাইডের ভাষা বেছে নিন',
  },
  fr: {
    secureCheckout: 'Paiement sécurisé',
    backToHome: '← Retour à l\'accueil',
    heading: "Vous n'êtes qu'à une étape",
    subtext: "Vérifiez ce qui est inclus, puis complétez votre achat ci-dessous.",
    whatsIncluded: 'Ce qui est inclus',
    items: [
      'Guide complet — PDF, téléchargement instantané',
      '150+ questions d\'entraînement originales',
      'Explications complètes des réponses',
      'Module de cartes et géographie',
      'Mis à jour pour les règles TLC 2026',
      'Rédigé au niveau de lecture CE2',
    ],
    sampleQuestion: 'Pouvez-vous répondre à ceci ?',
    question: "Un passager vous demande de l'emmener à l'aéroport LaGuardia. Dans quel arrondissement se trouve l'aéroport LaGuardia ?",
    answerA: 'Brooklyn',
    answerB: 'Queens ✓',
    productName: 'TLC Exam Prep — Guide Complet',
    productDesc: 'Téléchargement PDF instantané',
    included: 'Inclus',
    totalToday: "Total aujourd'hui",
    cta: 'Finaliser l\'achat — $24.99',
    instantDelivery: 'Livraison instantanée',
    securePayment: 'Paiement sécurisé',
    fullRefund: 'Remboursement complet disponible',
    chooseDocLang: 'Choisissez la langue de votre guide',
  },
};

const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'ru', label: 'Русский' },
  { code: 'ar', label: 'العربية' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'fr', label: 'Français' },
];

// Checkout page with built-in language switcher for TLC's multilingual audience
export default function OrderPageClient() {
  const [lang, setLang] = useState<LangCode>('en');
  const [open, setOpen] = useState(false);
  const [docLang, setDocLang] = useState<LangCode>('en');
  const t = translations[lang];
  const isRtl = lang === 'ar';

  return (
    <div
      className="bg-[#0f1117] min-h-screen text-[#f0f0f0]"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="font-bold text-lg tracking-tight hover:opacity-80 transition-opacity">
            TLC Exam <span className="text-[#f5c518]">Prep</span>
          </a>
          <div className="flex items-center gap-4">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-1.5 text-white/60 text-xs hover:text-white/90 transition-colors border border-white/15 rounded-lg px-2.5 py-1.5"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {LANGUAGES.find((l) => l.code === lang)?.label}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {open && (
                <div className="absolute top-full mt-1 end-0 bg-[#1a1d27] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[130px] shadow-xl">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setOpen(false); }}
                      className={`w-full text-start px-4 py-2.5 text-sm transition-colors hover:bg-white/5 ${lang === l.code ? 'text-[#f5c518]' : 'text-white/70'}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="text-white/45 text-sm flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {t.secureCheckout}
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back link */}
        <a
          href="/"
          className="text-white/45 text-sm inline-flex items-center gap-1 mb-7 hover:text-white/70 transition-colors"
        >
          {t.backToHome}
        </a>

        {/* Heading */}
        <h1 className="[font-family:var(--font-bebas)] text-[38px] leading-none mb-2">
          {t.heading}
        </h1>
        <p className="text-white/45 text-sm mb-8">{t.subtext}</p>

        {/* Two-column card row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Left — What's included */}
          <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08]">
            <p className="text-white/45 text-[10px] uppercase tracking-widest mb-5">
              {t.whatsIncluded}
            </p>
            <ul className="space-y-3.5">
              {t.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f5c518"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Sample question */}
          <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08]">
            <p className="text-white/45 text-[10px] uppercase tracking-widest mb-5">
              {t.sampleQuestion}
            </p>
            <p className="text-sm leading-relaxed mb-5">{t.question}</p>

            {/* Answer A — visible, incorrect */}
            <div className="border border-white/[0.08] rounded-lg px-4 py-2.5 mb-2 text-sm text-white/70">
              <span className="text-white/30 me-3 text-xs">A</span>{t.answerA}
            </div>

            {/* Answer B — visible, correct */}
            <div className="border border-[#f5c518]/60 bg-[#f5c518]/10 rounded-lg px-4 py-2.5 mb-2 text-sm text-[#f5c518]">
              <span className="me-3 text-xs opacity-70">B</span>{t.answerB}
            </div>

            {/* Answer C — blurred */}
            <div className="border border-white/[0.08] rounded-lg px-4 py-2.5 mb-2 text-sm blur-[5px] select-none pointer-events-none text-white/70">
              <span className="text-white/30 me-3 text-xs">C</span>The Bronx
            </div>

            {/* Answer D — blurred */}
            <div className="border border-white/[0.08] rounded-lg px-4 py-2.5 mb-4 text-sm blur-[5px] select-none pointer-events-none text-white/70">
              <span className="text-white/30 me-3 text-xs">D</span>Manhattan
            </div>
          </div>
        </div>

        {/* Doc language picker */}
        <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08] mb-4">
          <p className="text-white/45 text-[10px] uppercase tracking-widest mb-4">
            {t.chooseDocLang}
          </p>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => setDocLang(l.code)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  docLang === l.code
                    ? 'bg-[#f5c518] text-[#0f1117] border-[#f5c518]'
                    : 'border-white/15 text-white/60 hover:border-white/30 hover:text-white/80'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price summary card */}
        <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08] mb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium">
                TLC Exam Prep — Full Guide ({LANGUAGES.find((l) => l.code === docLang)?.label})
              </p>
              <p className="text-white/45 text-xs mt-0.5">{t.productDesc}</p>
            </div>
            <div className="text-end">
              <p className="text-sm">$24.99</p>
              <p className="text-white/45 text-xs mt-0.5">{t.included}</p>
            </div>
          </div>
          <div className="border-t border-white/[0.08] pt-4 flex items-center justify-between">
            <p className="text-sm font-medium">{t.totalToday}</p>
            <p className="text-2xl font-bold text-[#f5c518]">$24.99</p>
          </div>
        </div>

        {/* CTA button */}
        <a
          href={CHECKOUT_URL}
          className="flex items-center justify-center gap-2.5 w-full bg-[#f5c518] text-[#0f1117] font-bold text-base rounded-xl py-4 hover:bg-[#e6b800] transition-colors"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          {t.cta}
        </a>

        {/* Trust row */}
        <div className="flex items-center justify-center flex-wrap gap-x-6 gap-y-2 mt-4 text-white/35 text-xs">
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {t.instantDelivery}
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {t.securePayment}
          </span>
        </div>
      </main>
    </div>
  );
}
