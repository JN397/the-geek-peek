import { ArrowUpRight, ArrowRight } from "lucide-react";
import geekPeekMap from "../assets/images/geekPeekMap.png";

export function VisitPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <p>OLD BROOKLYN • CLEVELAND, OH</p>
            <h1>Visit the Shop or Say Hello</h1>
            <p>Stop by to browse 150,000+ singles, pull up a seat in our 60-player free play space, or send us a message below.</p>

            <div>
                <h2>4298 Pearl Road, Cleveland, OH 44109</h2>
                <button>Get Directions <ArrowUpRight /></button>
                <ul>
                    <li>Monday: 2:00 PM – 9:00 PM</li>
                    <li>Tuesday – Wednesday: Closed</li>
                    <li>Thursday – Saturday: 2:00 PM – 9:00 PM</li>
                    <li>Sunday: 11:00 AM – 9:00 PM</li>
                </ul>
                <img src={geekPeekMap} />
            </div>

            <form>
                <h2>Send us a message</h2>
                <p>Questions about card availability, trade-ins, or upcoming events? Drop us a note.</p>
                <input placeholder="Name"></input>
                <input placeholder="Email*" required></input>
                <input placeholder="Phone Number"></input>
                <select>
                    <option value="">Topic</option>
                    <option >Card Availability</option>
                    <option>Trade-Ins & Buylist</option>
                    <option>Weekly Events & Pre-Releases</option>
                    <option>General Question</option>
                </select>
                <input placeholder="Comment*" required></input>
                <button>Send Message <ArrowRight /></button>
            </form>
        </div>
    )
}