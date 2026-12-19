import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, User, ShoppingBag } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import mascotImg from "../../assets/images/geekpeekmascot.jpg";


export function Navbar() {

    const { theme, toggleTheme } = useTheme();
    const { openDrawer, totalItems } = useCart();

    return (
    <nav className="sticky top-0 z-40 w-full bg-page backdrop-blur border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
                <img src={mascotImg} alt="GeekPeek Mascot" className="w-9 h-9 rounded-full object-cover" />
                <span className="font-display font-bold text-lg text-ink">The Geek Peek</span>
            </Link>
        

        <div className="hidden md:flex items-center gap-8 font-ui text-sm font-medium">
            <NavLink to="/" className={({ isActive }) => isActive ? 'text-highlight font-semibold' : 'text-muted hover:text-ink'} end>
                Home
            </NavLink>
            <NavLink to="/shop" className={({ isActive }) => isActive ? 'text-highlight font-semibold' : 'text-muted hover:text-ink'} end>
                Shop
            </NavLink>
            <NavLink to="/events" className={({ isActive }) => isActive ? 'text-highlight font-semibold' : 'text-muted hover:text-ink'} end>
                Events
            </NavLink>
            <NavLink to="/visit" className={({ isActive }) => isActive ? 'text-highlight font-semibold' : 'text-muted hover:text-ink'} end>
                Visit
            </NavLink>
            <NavLink to="/updates" className={({ isActive }) => isActive ? 'text-highlight font-semibold' : 'text-muted hover:text-ink'} end>
                Updates
            </NavLink>
        </div>

        <div className="flex items-center gap-3">
            <button onClick={toggleTheme} aria-label="Toggle theme">
                {theme ==='dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button className="p-2 rounded-lg text-muted hover:text-ink hover:bg-surface-hover transition">
                <User className="w-5 h-5" />
            </button>

            <button onClick={openDrawer} className="relative p-2 rounded-lg text-muted hover:text-ink hover:bg-surface-hover transition">
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-mint text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {totalItems}
                    </span>
                )}
            </button>
        </div>
        </div>
    </nav>
)
}