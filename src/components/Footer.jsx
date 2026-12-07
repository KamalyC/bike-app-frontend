import { useNavigate } from 'react-router-dom';
import bike1 from '../assets/bike1.webp';

export default function Footer({ onHomeClick, onOpenBuy, onOpenSell }) {
    const navigate = useNavigate();

    const scrollToSection = (e, id) => {
        e.preventDefault();
        if (id === 'home' && onHomeClick) onHomeClick();
        navigate('/');
        setTimeout(() => {
            const target = document.getElementById(id);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }, 50);
    };

    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
            {/* Main 4-Column Footer Grid */}
            <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                
                {/* Column 1: Brand Info */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <img src={bike1} alt="DriveX Logo" className="h-10 w-10 object-contain bg-orange-100 rounded-lg p-1" />
                        <span className="text-2xl font-extrabold text-orange-500">ᴅʀɪᴠᴇ𝗫</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed mb-5">
                        India's trusted destination for certified second-hand motorcycles, instant bike valuation, and expert doorstep servicing.
                    </p>
                    
                </div>

                {/* Column 2: Quick Links */}
                <div>
                    <h3 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Quick Links</h3>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-orange-400 transition-colors">
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#products" onClick={(e) => scrollToSection(e, 'products')} className="hover:text-orange-400 transition-colors">
                                Our Products
                            </a>
                        </li>
                        <li>
                            <button type="button" onClick={onOpenBuy} className="hover:text-orange-400 transition-colors cursor-pointer">
                                Buy a Second-Hand Bike
                            </button>
                        </li>
                        <li>
                            <button type="button" onClick={onOpenSell} className="hover:text-orange-400 transition-colors cursor-pointer">
                                Sell Your Bike
                            </button>
                        </li>
                        <li>
                            <a href="#service" onClick={(e) => scrollToSection(e, 'service')} className="hover:text-orange-400 transition-colors">
                                Bike Servicing
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Popular Services */}
                <div>
                    <h3 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Our Services</h3>
                    <ul className="space-y-2.5 text-sm text-slate-400">
                        <li>✓ 150-Point Bike Inspection</li>
                        <li>✓ Instant RTO & RC Transfer</li>
                        <li>✓ 6-Month Engine Warranty</li>
                        <li>✓ Easy Zero-Down-Payment EMI</li>
                        <li>✓ General Periodic Maintenance</li>
                    </ul>
                </div>

                {/* Column 4: Contact & Showroom */}
                <div>
                    <h3 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Contact Us</h3>
                    <ul className="space-y-3 text-sm text-slate-400">
                        <li className="flex items-start gap-2.5">
                            <span>📍</span>
                            <span>No. 42, Main Bypass Road, Sivakasi, Tamil Nadu — 626123</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <span>📞</span>
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <span>✉️</span>
                            <span>support@drivexbikes.in</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <span>🕒</span>
                            <span>Mon – Sun: 9:00 AM – 8:30 PM</span>
                        </li>
                    </ul>
                </div>
                
            </div>

            {/* Bottom Copyright Bar */}
            <div className="border-t border-slate-800 bg-slate-950 py-5 px-6">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} ᴅʀɪᴠᴇ𝗫 Second-Hand Bikes Pvt. Ltd. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-slate-300">Privacy Policy</a>
                        <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-slate-300">Terms of Service</a>
                        <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-slate-300">Warranty Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
