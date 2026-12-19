import { Link } from "react-router-dom"
import { Award, Layers, Users, Clock, ArrowRight, ArrowUpRight } from "lucide-react";
import heroImage from "../assets/images/heroimage.jpg";
import mtg from "../assets/images/commanderSymbol.png";
import d20 from "../assets/images/dTwentyDice.svg";
import onepiece from "../assets/images/onePiece.svg";
import pokemon from "../assets/images/pokemonsymbol.svg";

export function HomePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                     <p className="text-xs font-ui uppercase tracking-wider text-highlight">✦CLEVELAND, OH · EST. 2025</p>
                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-ink">
                    Good games. <br /><span className="text-highlight">Better company.</span>
                </h1>
                <p className="text-muted text-base sm:text-lg max-w-xl">
                    Your Cleveland home for Pokemon, Magic: The Gathering, and a seat at the table. Come for the cards, stay for the people.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                    <Link to="/shop" className="bg-mint text-mint-text font-ui font-semibold text-sm px-5 py-3 rounded-lg hover:opacity-90 transition inline-flex items-center gap-2">
                        Shop the catalog<ArrowRight />
                    </Link>
                    <Link to="/events" className="bg-surface border border-line text-ink font-ui font-medium text-sm px-5 py-3 rounded-lg hover:bg-surface-hover transition">
                        Explore events
                    </Link>
                </div>
                <p className="text-xs font-ui text-muted flex items-center gap-2 pt-2"><Award /> Voted #1 Local Game Store – Best of Cleveland 2024</p>
                </div>
                
                <div className="aspect-[4/3] max-h-[420px] overflow-hidden rounded-2xl border border-line">
                    <img src={heroImage} className="rounded-2xl border border-line object-cover w-full h-full shadow-sm"/>
                </div>
            </section>
            <section className="bg-surface border border-line rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-line">

                <div className="flex items-center gap-4 md:px-6 first:md:pl-0 last:md:pr-0">
                    <div className="w-10 h-10 rounded-xl bg-lavender/15 text-highlight flex items-center justify-center shrink-0">
                        <Layers className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-display font-bold text-base text-ink">150,000 singles</p>
                        <p className="text-xs font-ui text-muted">Pokemon & Magic cards</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 md:px-6 first:md:pl-0 last:md:pr-0">
                    <div className="w-10 h-10 rounded-xl bg-lavender/15 text-highlight flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-display font-bold text-base text-ink">Free play space</p>
                        <p className="text-xs font-ui text-muted">Pull up a seat, up to 60 players</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 md:px-6 first:md:pl-0 last:md:pr-0">
                    <div className="w-10 h-10 rounded-xl bg-lavender/15 text-highlight flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-display font-bold text-base text-ink">Thu–Mon, 2–9 PM</p>
                        <p className="text-xs font-ui text-muted">Come hang out in Cleveland</p>
                    </div>
                </div>
            </section>

            <section>
                <div className="space-y-2">
                    <p className="text-xs font-ui uppercase tracking-wider text-highlight">The Catalog</p>
                    <h1 className="font-display font-bold text-3xl text-ink">Find your next favorite.</h1>
                    <p className="text-sm text-muted">From your first pack to the last card in your deck.</p>
                </div>
            </section>

        </div>
    )
}