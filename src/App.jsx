

// import { useState } from 'react';
// import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
// import Navbar from "./components/Navbar";
// import Login from "./components/Login";
// import Register from "./components/Register";
// import Hero from "./components/Hero";
// import Stats from "./components/Stats";
// import Products from "./components/Products";
// import Buy from "./components/Buy";
// import Sell from "./components/Sell";
// import Service from "./components/Service";
// import Footer from "./components/Footer";

// function MainLayout({ username, isLoggedIn, isRegistered, onLogout, onHomeClick, onOpenBuy, onOpenSell }) {
//     return (
//         <div className="min-h-screen flex flex-col bg-slate-100">
//             <Navbar 
//                 username={username} 
//                 isLoggedIn={isLoggedIn} 
//                 isRegistered={isRegistered}
//                 onLogout={onLogout}
//                 onHomeClick={onHomeClick}
//                 onOpenBuy={onOpenBuy}
//                 onOpenSell={onOpenSell}
//             />
//             <main className="flex-1">
//                 <Outlet />
//             </main>
//             <Footer 
//                 onHomeClick={onHomeClick} 
//                 onOpenBuy={onOpenBuy} 
//                 onOpenSell={onOpenSell} 
//             />
//         </div>
//     );
// }

// export default function App() {
//     const [username, setUsername] = useState('');
//     const [userPhone, setUserPhone] = useState('');
//     const [isLoggedIn, setIsLoggedIn] = useState(false);
//     const [isRegistered, setIsRegistered] = useState(false);
//     const [heroSlide, setHeroSlide] = useState(0);
//     const [isBuyOpen, setIsBuyOpen] = useState(false);
//     const [isSellOpen, setIsSellOpen] = useState(false);

//     const handleLogout = () => {
//         setUsername('');
//         setUserPhone('');
//         setIsLoggedIn(false);
//         setIsRegistered(false);
//     };

//     return (
//         <BrowserRouter>
//             <Routes>
//                 <Route 
//                     element={
//                         <MainLayout 
//                             username={username} 
//                             isLoggedIn={isLoggedIn} 
//                             isRegistered={isRegistered}
//                             onLogout={handleLogout}
//                             onHomeClick={() => setHeroSlide(0)}
//                             onOpenBuy={() => setIsBuyOpen(true)}
//                             onOpenSell={() => setIsSellOpen(true)}
//                         />
//                     }
//                 >
//                     <Route 
//                         path="/" 
//                         element={
//                             <>
//                                 <Hero 
//                                     currentIndex={heroSlide} 
//                                     setCurrentIndex={setHeroSlide} 
//                                     onOpenSell={() => setIsSellOpen(true)}
//                                 />
//                                 <Stats extraCustomers={isRegistered ? 1 : 0} />
//                                 <Products />
//                                 <Service username={username} userPhone={userPhone} isRegistered={isRegistered} />
//                             </>
//                         } 
//                     />
//                 </Route>

//                 <Route 
//                     path="/login" 
//                     element={
//                         <Login 
//                             username={username} 
//                             setUsername={setUsername} 
//                             isLoggedIn={isLoggedIn}
//                             setIsLoggedIn={setIsLoggedIn} 
//                             onLogout={handleLogout}
//                         />
//                     } 
//                 />
//                 <Route 
//                     path="/register" 
//                     element={
//                         <Register 
//                             username={username}
//                             setUsername={setUsername}
//                             setUserPhone={setUserPhone}
//                             setIsLoggedIn={setIsLoggedIn}
//                             setIsRegistered={setIsRegistered}
//                         />
//                     } 
//                 />
//             </Routes>

//             <Buy 
//                 isOpen={isBuyOpen} 
//                 onClose={() => setIsBuyOpen(false)} 
//                 username={username} 
//                 userPhone={userPhone} 
//                 isRegistered={isRegistered} 
//             />

//             <Sell 
//                 isOpen={isSellOpen} 
//                 onClose={() => setIsSellOpen(false)} 
//                 username={username} 
//                 userPhone={userPhone} 
//                 isRegistered={isRegistered} 
//             />
//         </BrowserRouter>
//     );
// }


import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import Buy from "./components/Buy";
import Sell from "./components/Sell";
import Service from "./components/Service";
import Footer from "./components/Footer";
import AdminDashboard from "./Admin/AdminDashboard";

function MainLayout({ username, isLoggedIn, isRegistered, onLogout, onHomeClick, onOpenBuy, onOpenSell }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-100">
            <Navbar 
                username={username} 
                isLoggedIn={isLoggedIn} 
                isRegistered={isRegistered}
                onLogout={onLogout}
                onHomeClick={onHomeClick}
                onOpenBuy={onOpenBuy}
                onOpenSell={onOpenSell}
            />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer 
                onHomeClick={onHomeClick} 
                onOpenBuy={onOpenBuy} 
                onOpenSell={onOpenSell} 
            />
        </div>
    );
}

export default function App() {
    const [username, setUsername] = useState(() => localStorage.getItem('drivex_username') || '');
    const [userPhone, setUserPhone] = useState(() => localStorage.getItem('drivex_phone') || '');
    const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('drivex_loggedIn') === 'true');
    const [isRegistered, setIsRegistered] = useState(() => localStorage.getItem('drivex_registered') === 'true');
    const [heroSlide, setHeroSlide] = useState(0);
    const [isBuyOpen, setIsBuyOpen] = useState(false);
    const [isSellOpen, setIsSellOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('drivex_username', username);
        localStorage.setItem('drivex_phone', userPhone);
        localStorage.setItem('drivex_loggedIn', String(isLoggedIn));
        localStorage.setItem('drivex_registered', String(isRegistered));
    }, [username, userPhone, isLoggedIn, isRegistered]);

    const handleLogout = () => {
        setUsername('');
        setUserPhone('');
        setIsLoggedIn(false);
        setIsRegistered(false);
        localStorage.removeItem('drivex_username');
        localStorage.removeItem('drivex_phone');
        localStorage.removeItem('drivex_loggedIn');
        localStorage.removeItem('drivex_registered');
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route 
                    element={
                        <MainLayout 
                            username={username} 
                            isLoggedIn={isLoggedIn} 
                            isRegistered={isRegistered}
                            onLogout={handleLogout}
                            onHomeClick={() => setHeroSlide(0)}
                            onOpenBuy={() => setIsBuyOpen(true)}
                            onOpenSell={() => setIsSellOpen(true)}
                        />
                    }
                >
                    <Route 
                        path="/" 
                        element={
                            <>
                                <Hero 
                                    currentIndex={heroSlide} 
                                    setCurrentIndex={setHeroSlide} 
                                    onOpenSell={() => setIsSellOpen(true)}
                                />
                                <Stats extraCustomers={isRegistered ? 1 : 0} />
                                <Products />
                                <Service username={username} userPhone={userPhone} isRegistered={isRegistered} />
                            </>
                        } 
                    />
                </Route>

                <Route 
                    path="/login" 
                    element={
                        <Login 
                            username={username} 
                            setUsername={setUsername} 
                            isLoggedIn={isLoggedIn}
                            setIsLoggedIn={setIsLoggedIn} 
                            onLogout={handleLogout}
                        />
                    } 
                />
                <Route 
                    path="/register" 
                    element={
                        <Register 
                            username={username}
                            setUsername={setUsername}
                            setUserPhone={setUserPhone}
                            setIsLoggedIn={setIsLoggedIn}
                            setIsRegistered={setIsRegistered}
                        />
                    } 
                />
                <Route path="/admin" element={<AdminDashboard />} />
            </Routes>

            <Buy 
                isOpen={isBuyOpen} 
                onClose={() => setIsBuyOpen(false)} 
                username={username} 
                userPhone={userPhone} 
                isRegistered={isRegistered} 
            />

            <Sell 
                isOpen={isSellOpen} 
                onClose={() => setIsSellOpen(false)} 
                username={username} 
                userPhone={userPhone} 
                isRegistered={isRegistered} 
            />
        </BrowserRouter>
    );
}
