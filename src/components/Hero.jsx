

// import { useEffect } from 'react';
// import hero1 from '../assets/hero1.webp';
// import hero2 from '../assets/hero2.webp';
// import hero3 from '../assets/hero3.webp';
// import { useNavigate } from 'react-router-dom';

// export default function Hero({ currentIndex, setCurrentIndex }) {
//     const slides = [
//         {
//             image: hero1,
//             title: "Ride Your Dream Bike with ᴅʀɪᴠᴇ𝗫",
//             subtitle: "Explore certified second-hand motorcycles inspected by experts."
//         },
//         {
//             image: hero2,
//             title: "Sell Your Bike at the Best Price",
//             subtitle: "Instant valuation, hassle-free paperwork, and quick payment."
//         },
//         {
//             image: hero3,
//             title: "Trusted Bike Servicing & Care",
//             subtitle: "Keep your ride in top condition with our certified mechanics."
//         }
//     ];
//     const navigate= useNavigate()

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
//         }, 5000);

//         return () => clearInterval(timer);
//     }, [slides.length, setCurrentIndex]);

//     return (
//         <section id="home" className="relative w-full h-[450px] md:h-[520px] overflow-hidden bg-slate-900">
//             {/* Sliding Image Track */}
//             <div
//                 className="flex h-full transition-transform duration-700 ease-in-out"
//                 style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//             >
//                 {slides.map((slide, index) => (
//                     <div key={index} className="relative w-full h-full flex-shrink-0">
//                         <img
//                             src={slide.image}
//                             alt={slide.title}
//                             className="w-full h-full object-cover opacity-75"
//                         />

//                         {/* Dark Gradient Overlay & Hero Text */}
//                         <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent flex items-center">
//                             <div className="max-w-6xl mx-auto px-6 w-full">
//                                 <span className="inline-block bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
//                                     Trusted Second-Hand Bike Marketplace
//                                 </span>
//                                 <h1 className="text-3xl md:text-5xl font-extrabold text-white max-w-xl leading-tight mb-4">
//                                     {slide.title}
//                                 </h1>
//                                 <p className="text-slate-200 text-base md:text-lg max-w-lg mb-6">
//                                     {slide.subtitle}
//                                 </p>
//                                 <div className="flex flex-wrap gap-4">
//                                     <button onClick={() => navigate('/roducts')}
//                                         className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
//                                     >
//                                         🏍️ Explore Bikes
//                                     </button>
//                                     <a
//                                         href="#sell"
//                                         className="bg-white hover:bg-slate-100 text-slate-900 font-semibold px-6 py-3 rounded-lg transition-colors"
//                                     >
//                                         🔑 Sell Your Bike
//                                     </a>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* Bottom Slide Indicator Dots */}
//             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
//                 {slides.map((_, index) => (
//                     <span
//                         key={index}
//                         className={`h-2.5 rounded-full transition-all duration-300 ${
//                             currentIndex === index ? 'w-8 bg-orange-500' : 'w-2.5 bg-white/60'
//                         }`}
//                     />
//                 ))}
//             </div>
//         </section>
//     );
// }

import { useEffect } from 'react';
import hero1 from '../assets/hero1.webp';
import hero2 from '../assets/hero2.webp';
import hero3 from '../assets/hero3.webp';

export default function Hero({ currentIndex, setCurrentIndex, onOpenSell }) {
    const slides = [
        {
            image: hero1,
            title: "Ride Your Dream Bike with ᴅʀɪᴠᴇ𝗫",
            subtitle: "Explore certified second-hand motorcycles inspected by experts."
        },
        {
            image: hero2,
            title: "Sell Your Bike at the Best Price",
            subtitle: "Instant valuation, hassle-free paperwork, and quick payment."
        },
        {
            image: hero3,
            title: "Trusted Bike Servicing & Care",
            subtitle: "Keep your ride in top condition with our certified mechanics."
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [slides.length, setCurrentIndex]);

    const handleExploreClick = (e) => {
        e.preventDefault();
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="relative w-full h-[450px] md:h-[520px] overflow-hidden bg-slate-900">
            {/* Sliding Image Track */}
            <div
                className="flex h-full transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {slides.map((slide, index) => (
                    <div key={index} className="relative w-full h-full flex-shrink-0">
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover opacity-75"
                        />

                        {/* Dark Gradient Overlay & Hero Text */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent flex items-center">
                            <div className="max-w-6xl mx-auto px-6 w-full">
                                <span className="inline-block bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                                    Trusted Second-Hand Bike Marketplace
                                </span>
                                <h1 className="text-3xl md:text-5xl font-extrabold text-white max-w-xl leading-tight mb-4">
                                    {slide.title}
                                </h1>
                                <p className="text-slate-200 text-base md:text-lg max-w-lg mb-6">
                                    {slide.subtitle}
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href="#products"
                                        onClick={handleExploreClick}
                                        className="bg-orange-400 hover:bg-orange-500 text-black font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
                                    >
                                        🏍️ Explore Bikes
                                    </a>
                                    <button
                                        type="button"
                                        onClick={onOpenSell}
                                        className="bg-orange-400 hover:bg-orange-500  text-black font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
                                    >
                                        🔑 Sell Your Bike
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Slide Indicator Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                            currentIndex === index ? 'w-8 bg-orange-500' : 'w-2.5 bg-white/60'
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
