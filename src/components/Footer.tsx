export default function Footer() {
    return (
        <footer
            className="relative border-t"
            style={{ borderColor: "rgba(85, 72, 34, 0.12)" }}
        >
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center"
                            style={{ background: "linear-gradient(135deg, #C9A84C, #7D6830)" }}
                        >
                            <span className="text-xs">☪</span>
                        </div>
                        <span className="font-arabic font-bold text-heritage-400 text-sm">
                            التراث الإسلامي
                        </span>
                    </div>
                    <p className="text-heritage-600 text-xs font-arabic">
                        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ — صُنع لخدمة الأمة
                    </p>
                    <p className="text-heritage-700 text-xs">
                        © {new Date().getFullYear()} منصة التراث الإسلامي
                    </p>
                </div>
            </div>
        </footer>
    );
}
