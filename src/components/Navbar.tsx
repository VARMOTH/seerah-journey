"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            style={{
                background: "rgba(5, 5, 7, 0.8)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                borderBottom: "1px solid rgba(85, 72, 34, 0.12)",
            }}
        >
            <div className="max-w-[1800px] mx-auto px-6 py-3.5 flex items-center justify-between">
                {/* الشعار */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center glow-pulse"
                        style={{ background: "linear-gradient(135deg, #C9A84C, #7D6830)" }}
                    >
                        <span className="text-lg">☪</span>
                    </div>
                    <span className="font-arabic text-lg font-bold text-gradient-gold">
                        التراث الإسلامي
                    </span>
                </Link>

                {/* الروابط */}
                <div className="flex items-center gap-1">
                    <a href="#hero" className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 text-heritage-300 hover:text-heritage-50 hover:bg-white/5">
                        الرئيسية
                    </a>
                    <a href="#seerah" className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 text-heritage-300 hover:text-heritage-50 hover:bg-white/5">
                        السيرة
                    </a>
                </div>
            </div>
        </nav>
    );
}
