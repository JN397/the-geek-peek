import { ArrowUp } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-line bg-page">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between font-display font-semibold text-sm text-ink">
                <span>The Geek Peek</span>
            
                <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-ink transition flex items-center gap-1 cursor-pointer">
                    Back to top
                    <ArrowUp className="w-3.5 h-3.5" />
                </button>
            </div>
        </footer>
    )
}