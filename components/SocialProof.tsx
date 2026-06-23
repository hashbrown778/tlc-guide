'use client';

import { useLanguage } from '@/context/LanguageContext';

// Social proof banner — concrete trust facts
export default function SocialProof() {
  return (
    <div className="bg-navy py-4 px-6">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-sm font-medium text-white/70">
        <span>150+ Practice Questions</span>
        <span className="hidden sm:block text-white/20">·</span>
        <span>Pass Guarantee</span>
        <span className="hidden sm:block text-white/20">·</span>
        <span>Updated 2026</span>
      </div>
    </div>
  );
}
