import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <div className="bg-lavender text-lavender-text border-b border-line text-xs font-ui font-medium text-center py-2">
                Free shipping on orders over $99
            </div>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    )
}