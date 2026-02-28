
'use client';

import { Phone, Calendar } from 'lucide-react';

export default function StickyMobileCTA() {
    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[110] bg-white/90 backdrop-blur-md border-t border-slate-100 p-3 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
            <div className="flex gap-2 max-w-lg mx-auto">
                <a 
                    href="tel:+359892041499" 
                    className="flex-1 flex items-center justify-center gap-2 bg-[#efc802] text-black py-4 rounded-xl font-black text-[11px] uppercase tracking-tighter shadow-lg active:scale-95 transition-transform whitespace-nowrap"
                >
                    <Phone className="w-4 h-4 shrink-0" />
                    ОБАДИ СЕ
                </a>
                <a 
                    href="tel:+359892041499" 
                    className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white py-4 rounded-xl font-black text-[11px] uppercase tracking-tighter shadow-lg active:scale-95 transition-transform border border-slate-800 whitespace-nowrap"
                >
                    <Calendar className="w-4 h-4 text-[#efc802] shrink-0" />
                    БЕЗПЛАТЕН ОГЛЕД
                </a>
            </div>
        </div>
    );
}
