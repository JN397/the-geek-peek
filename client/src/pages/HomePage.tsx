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
                    <h2 className="font-display font-bold text-3xl text-ink">Find your next favorite.</h2>
                    <p className="text-sm text-muted">From your first pack to the last card in your deck.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
                    <Link to="/shop?category=pokemon" className="rounded-2xl p-6 h-44 flex flex-col justify-between transition hover:-translate-y-1 text-[#171322] bg-[#FDE08D]">
                        <div className="flex items-start justify-between">
                            <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center">
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                            <img src={pokemon} className="w-10 h-10 object-contain opacity-80" />
                        </div>                
                            <div>
                                <p className="font-display font-bold text-lg">Pokemon</p>
                                <p className="text-xs font-ui opacity-80">100,000+ singles</p>
                            </div>
                    </Link>

                    <Link to="/shop?category=mtg" className="rounded-2xl p-6 h-44 flex flex-col justify-between transition hover:-translate-y-1 text-[#171322] bg-[#D8C7FF]">
                        <div className="flex items-start justify-between">
                            <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center">
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                            <img src={mtg} className="w-10 h-10 object-contain opacity-80" />
                        </div>                
                            <div>
                                <p className="font-display font-bold text-lg">Magic: The Gathering</p>
                                <p className="text-xs font-ui opacity-80">500,000+ singles</p>
                            </div>
                    </Link>

                    <Link to="/shop?category=one-piece" className="rounded-2xl p-6 h-44 flex flex-col justify-between transition hover:-translate-y-1 text-[#171322] bg-[#F7B5A5]">
                        <div className="flex items-start justify-between">
                            <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center">
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                            <img src={onepiece} className="w-10 h-10 object-contain opacity-80" />
                        </div>                
                            <div>
                                <p className="font-display font-bold text-lg">One Piece </p>
                                <p className="text-xs font-ui opacity-80">500,000+ singles</p>
                            </div>
                    </Link>

                    <Link to="/shop?category=tabletop" className="rounded-2xl p-6 h-44 flex flex-col justify-between transition hover:-translate-y-1 text-[#171322] bg-[#A7F3D0]">
                        <div className="flex items-start justify-between">
                            <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center">
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                            <img src={d20} className="w-10 h-10 object-contain opacity-80" />
                        </div>                
                            <div>
                                <p className="font-display font-bold text-lg">Tabletop & more</p>
                                <p className="text-xs font-ui opacity-80">D&D, Gundam & more</p>
                            </div>
                    </Link>
                </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-surface border border-line rounded-2xl p-8 flex flex-col justify-between gap-8 relative overflow-hidden">
                    <p className="text-xs font-ui uppercase tracking-wider text-highlight">AROUND THE TABLE</p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">Game night is every week.</h3>
                    <p className="text-sm text-muted max-w-md">Bring your deck or come meet the local crew. Our play space is always free.</p>
                    <Link to="/visit" className="bg-mint text-mint-text font-ui font-semibold text-sm px-5 py-3 rounded-lg hover:opacity-90 transition inline-flex items-center gap-2 w-fit">
                        Plan a visit <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-surface border border-line rounded-2xl p-8 flex flex-col justify-between gap-8">
                    <div className="space-y-4">
                        <p className="text-xs font-ui uppercase tracking-wider text-highlight">VISIT THE SHOP</p>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">See you in Cleveland</h3>
                        <div className="space-y-2 text-sm text-muted">
                        <div className="flex items-center gap-2.5">
                            <Clock className="w-4 h-4 text-highlight shrink-0" />
                            <p>Thu/Fri/Sat/Mon are 2 PM – 9 PM</p>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Clock className="w-4 h-4 text-highlight shrink-0" />
                            <p>Sundays are open 11 AM – 9 PM</p>
                        </div>
                        </div>
                    </div>

                    <Link to="/visit" className="bg-mint text-mint-text font-ui font-semibold text-sm px-5 py-3 rounded-lg hover:opacity-90 transition inline-flex items-center gap-2 w-fit">
                        Get directions <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            <section className="border-t border-line pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1 space-y-2">
                    <p className="text-xs font-ui uppercase tracking-wider text-highlight">SHOP NOTES</p>
                    <h3 className="font-display font-bold text-2xl text-ink">A Cleveland favorite.</h3>
                </div>

                <div className="lg:col-span-2">
                    <p className="text-muted text-base sm:text-lg leading-relaxed">Jill and Mike built The Geek Peek as a place to collect, play, 
                        and meet people who love the same games. 
                        In 2024, Cleveland voted the shop #1 Local Game Store and #1 Collectibles Store.</p>
                </div>
            </section>

        </div>
    )
}