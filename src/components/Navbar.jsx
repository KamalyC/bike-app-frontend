

// import { useNavigate } from 'react-router-dom';
// import bike1 from '../assets/bike1.webp';

// export default function Navbar({ username, isLoggedIn, isRegistered, onLogout, onHomeClick, onOpenBuy, onOpenSell }) {
//     const navigate = useNavigate();

//     const handleLogoutClick = () => {
//         onLogout();
//         navigate('/');
//     };

//     const handleHomeNav = (e) => {
//         e.preventDefault();
//         onHomeClick();
//         navigate('/');
//         const heroSection = document.getElementById('home');
//         if (heroSection) {
//             heroSection.scrollIntoView({ behavior: 'smooth' });
//         } else {
//             window.scrollTo({ top: 0, behavior: 'smooth' });
//         }
//     };

//     const handleSectionNav = (e, link) => {
//         e.preventDefault();
//         if (link.id === 'buy') {
//             onOpenBuy();
//             return;
//         }
//         if (link.id === 'sell') {
//             onOpenSell();
//             return;
//         }
//         navigate('/');
//         setTimeout(() => {
//             const target = document.getElementById(link.id);
//             if (target) target.scrollIntoView({ behavior: 'smooth' });
//         }, 50);
//     };

//     const navLinks = [
//         { name: "Home", href: "#home", id: "home" },
//         { name: "Our Products", href: "#products", id: "products" },
//         { name: "🏍️Buy", href: "#buy", id: "buy" },
//         { name: "🔑Sell", href: "#sell", id: "sell" },
//         { name: "🔧Service", href: "#service", id: "service" }
//     ];

//     return (
//         <nav className="sticky top-0 z-50 flex items-center justify-between bg-orange-100 px-6 py-3 shadow-md">
//             <a href="#home" onClick={handleHomeNav} className="flex items-center gap-3 cursor-pointer">
//                 <img src={bike1} alt="Website Logo" className="h-12 w-12 object-contain" />
//                 <span className="text-3xl font-bold text-orange-800">ᴅʀɪᴠᴇ𝗫</span>
//             </a>

//             <ul className="flex items-center gap-8">
//                 {navLinks.map((link) => (
//                     <li key={link.name}>
//                         <a
//                             href={link.href}
//                             onClick={link.name === "Home" ? handleHomeNav : (e) => handleSectionNav(e, link)}
//                             className="font-bold text-gray-700 hover:text-orange-500 transition-colors"
//                         >
//                             {link.name}
//                         </a>
//                     </li>
//                 ))}
//             </ul>

//             <div className="flex items-center gap-4">
//                 {!isLoggedIn ? (
//                     <button onClick={() => navigate('/login')} className="rounded-md bg-orange-400 px-5 py-2 text-sm font-medium text-white hover:bg-violet-600 cursor-pointer">
//                         Login
//                     </button>
//                 ) : !isRegistered ? (
//                     <>
//                         <span className="text-sm font-bold text-slate-800">Hi, {username}</span>
//                         <button onClick={() => navigate('/register')} className="rounded-md bg-orange-400 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700 cursor-pointer">
//                             Register
//                         </button>
//                     </>
//                 ) : (
//                     <>
//                         <span className="text-sm font-bold text-slate-800">Hi, {username}</span>
//                         <button onClick={handleLogoutClick} className="rounded-md bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 cursor-pointer">
//                             Logout
//                         </button>
//                     </>
//                 )}
//                  <button
//                     onClick={() => navigate('/admin')}
//                     className="rounded-md border-2 border-orange-800 text-orange-900 hover:bg-orange-300 px-3.5 py-1.5 text-sm font-bold transition-colors cursor-pointer"
//                 >
//                     Admin
//                 </button>
//             </div>
//         </nav>
//     );
// }

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bike1 from '../assets/bike1.webp';

export default function Navbar({ username, isLoggedIn, isRegistered, onLogout, onHomeClick, onOpenBuy, onOpenSell }) {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogoutClick = () => {
        setMenuOpen(false);
        if (window.confirm("Are you sure you want to logout?")) {
            onLogout();
            navigate('/');
        }
    };

    const handleRegisterClick = () => {
        setMenuOpen(false);
        navigate('/register');
    };

    const handleDashboardClick = () => {
        setMenuOpen(false);
        navigate('/admin');
    };

    const handleHomeNav = (e) => {
        e.preventDefault();
        onHomeClick();
        navigate('/');
        const heroSection = document.getElementById('home');
        if (heroSection) {
            heroSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleSectionNav = (e, link) => {
        e.preventDefault();
        if (link.id === 'buy') {
            onOpenBuy();
            return;
        }
        if (link.id === 'sell') {
            onOpenSell();
            return;
        }
        navigate('/');
        setTimeout(() => {
            const target = document.getElementById(link.id);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 50);
    };

    const navLinks = [
        { name: "Home", href: "#home", id: "home" },
        { name: "Our Products", href: "#products", id: "products" },
        { name: "🏍️Buy", href: "#buy", id: "buy" },
        { name: "🔑Sell", href: "#sell", id: "sell" },
        { name: "🔧Service", href: "#service", id: "service" }
    ];

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between bg-orange-200 px-6 py-3 shadow-md">
            {/* Logo */}
            <a href="#home" onClick={handleHomeNav} className="flex items-center gap-3 cursor-pointer">
                <img src={bike1} alt="Website Logo" className="h-12 w-12 object-contain" />
                <span className="text-3xl font-bold text-orange-800">ᴅʀɪᴠᴇ𝗫</span>
            </a>

            {/* Navigation Links */}
            <ul className="flex items-center gap-8">
                {navLinks.map((link) => (
                    <li key={link.name}>
                        <a
                            href={link.href}
                            onClick={link.name === "Home" ? handleHomeNav : (e) => handleSectionNav(e, link)}
                            className="font-bold text-gray-700 hover:text-orange-500 transition-colors"
                        >
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Auth Dropdown Section */}
            <div className="flex items-center gap-3">
                {!isLoggedIn ? (
                    <button
                        onClick={() => navigate('/login')}
                        className="rounded-md bg-orange-500 px-5 py-2 text-sm font-medium text-white hover:bg-orange-600 transition-colors cursor-pointer"
                    >
                        Login
                    </button>
                ) : (
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="flex items-center gap-1.5 rounded-lg bg-orange-300/70 hover:bg-orange-300 px-3.5 py-2 text-sm font-bold text-slate-900 transition-colors cursor-pointer"
                        >
                            <span>Hi, {username}</span>
                            <span className="text-xs">{menuOpen ? '▲' : '▼'}</span>
                        </button>

                        {menuOpen && (
                            <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white shadow-xl border border-slate-200 py-1.5 z-50">
                                {!isRegistered && (
                                    <button
                                        type="button"
                                        onClick={handleRegisterClick}
                                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-50 flex items-center gap-2 cursor-pointer"
                                    >
                                        <span>📝</span> Register
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={handleDashboardClick}
                                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-700 flex items-center gap-2 cursor-pointer"
                                >
                                    <span>📊</span> Dashboard
                                </button>
                                <div className="border-t border-slate-100 my-1"></div>
                                <button
                                    type="button"
                                    onClick={handleLogoutClick}
                                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                                >
                                    <span>↩</span> Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
