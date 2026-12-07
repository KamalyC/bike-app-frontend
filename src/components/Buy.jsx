

// import { useState } from 'react';
// import dio from '../assets/dio.webp';
// import duke from '../assets/duke.webp';
// import ktm from '../assets/ktm.webp';
// import mt15 from '../assets/mt15.webp';
// import pulsar from '../assets/pulsar.webp';
// import royal from '../assets/royal.webp';
// import sp125 from '../assets/sp125.webp';
// import yamaha from '../assets/yamaha.webp';

// export default function Buy({ username }) {
//     const bikes = [
//         { id: 1, name: "Honda Dio 125", price: "₹70,000", image: dio },
//         { id: 2, name: "250 Duke", price: "₹1,20,000", image: duke },
//         { id: 3, name: "KTM RC 390", price: "₹1,00,000", image: ktm },
//         { id: 4, name: "Yamaha MT-15", price: "₹1,20,000", image: mt15 },
//         { id: 5, name: "Bajaj Pulsar", price: "₹92,000", image: pulsar },
//         { id: 6, name: "Royal Enfield", price: "₹1,50,000", image: royal },
//         { id: 7, name: "SP 125", price: "₹1,02,000", image: sp125 },
//         { id: 8, name: "Yamaha", price: "₹50,000", image: yamaha }
//     ];

//     const [showA4, setShowA4] = useState(false);
//     const [bikeId, setBikeId] = useState(6);
//     const [name, setName] = useState(username || '');
//     const [phone, setPhone] = useState('');
//     const [city, setCity] = useState('');
//     const [payment, setPayment] = useState('Full Payment');

//     const bike = bikes.find((b) => b.id === Number(bikeId)) || bikes[0];

//     return (
//         <section id="buy" className="bg-orange-50 py-14 px-6 border-b border-slate-200">
//             <div className="max-w-2xl mx-auto">
//                 <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-6">🏍️ Buy Bike</h2>

//                 {!showA4 ? (
//                     <form onSubmit={(e) => { 
//                         e.preventDefault(); 
//                         setShowA4(true);
//                          }} 
//                          className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow space-y-3"
//                     >
//                         <input type="text" 
//                                required 
//                                placeholder="Full Name" 
//                                value={name} onChange={(e) => 
//                                     setName(e.target.value)
//                                 } 
//                         className="w-full border rounded-lg px-3 py-2 text-sm" />
//                         <select value={bikeId} onChange={(e) => 
//                                 setBikeId(e.target.value)
//                                 } 
//                         className="w-full border rounded-lg px-3 py-2 text-sm">
//                             {bikes.map((b) => <option key={b.id} value={b.id}>{b.name} — {b.price}</option>)}
//                         </select>
//                         <input type="tel"
//                                required maxLength={10} 
//                                placeholder="10-Digit Mobile" 
//                                value={phone} 
//                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} 
//                                className="w-full border rounded-lg px-3 py-2 text-sm" 
//                         />
//                         <input type="text" 
//                                required 
//                                placeholder="City & Address" 
//                                value={city} 
//                                onChange={(e) => setCity(e.target.value)} 
//                                className="w-full border rounded-lg px-3 py-2 text-sm" 
//                         />
//                         <select 
//                             value={payment} 
//                             onChange={(e) => setPayment(e.target.value)} 
//                             className="w-full border rounded-lg px-3 py-2 text-sm">
//                             <option value="Full Payment">Full Payment</option>
//                             <option value="Easy EMI">Easy EMI</option>
//                         </select>
//                         <button type="submit" 
//                                 className="w-full bg-orange-600 text-white font-bold py-2.5 rounded-lg cursor-pointer">
//                             BUY
//                         </button>
//                     </form>
//                 ) : (
//                     <div className="bg-white p-8 shadow-xl border border-slate-300 max-w-[210mm] min-h-[240mm] mx-auto flex flex-col justify-between">
//                         <div>
//                             <div className="flex justify-between items-center border-b-2 border-orange-700 pb-3 mb-6">
//                                 <h1 className="text-3xl font-extrabold text-orange-800">ᴅʀɪᴠᴇ𝗫</h1>
//                                 <span className="text-xs text-slate-500">Date: {new Date().toLocaleDateString('en-IN')}</span>
//                             </div>

//                             <div className="flex items-center gap-5 bg-slate-50 p-4 rounded-xl border mb-6">
//                                 <img 
//                                     src={bike.image} 
//                                     alt={bike.name} 
//                                     className="w-44 h-32 object-cover rounded-lg" 
//                                 />
//                                 <div>
//                                     <h3 className="text-2xl font-bold">{bike.name}</h3>
//                                     <p className="text-xl font-extrabold text-orange-700 mt-1">{bike.price}</p>
//                                 </div>
//                             </div>

//                             <div className="space-y-3 text-sm border rounded-lg p-4">
//                                 <p><strong>Name:</strong> {name}</p>
//                                 <p><strong>Mobile:</strong> {phone}</p>
//                                 <p><strong>Address:</strong> {city}</p>
//                                 <p><strong>Payment:</strong> {payment}</p>
//                             </div>
//                         </div>

//                         <div className="flex justify-between text-xs text-slate-500 pt-6 border-t">
//                             <span>Customer Signature</span>
//                             <span className="font-bold text-orange-800">Authorized — ᴅʀɪᴠᴇ𝗫</span>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </section>
//     );
// }






import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
''
export default function Buy({ isOpen, onClose, username, userPhone, isRegistered }) {
    const navigate = useNavigate();
    const [selectedBike, setSelectedBike] = useState('Royal Enfield — ₹1,50,000');
    const [paymentMode, setPaymentMode] = useState('Full Cash');
    const [confirmed, setConfirmed] = useState(false);

    if (!isOpen) return null;

    const bikes = [
        "Honda Dio 125 — ₹70,000",
        "250 Duke — ₹1,20,000",
        "KTM RC 390 — ₹1,00,000",
        "Yamaha MT-15 — ₹1,20,000",
        "Bajaj Pulsar — ₹92,000",
        "Royal Enfield — ₹1,50,000",
        "SP 125 — ₹1,02,000",
        "Yamaha — ₹50,000"
    ];

    const handleClose = () => {
        setConfirmed(false);
        onClose();
    };

    const handleConfirm = (e) => {
        e.preventDefault();
        setConfirmed(true);
    };

    return (
        <div onClick={handleClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b pb-3 mb-4">
                    <h2 className="text-xl font-extrabold text-slate-900">🏍️ Buy a Bike</h2>
                    <button type="button" onClick={handleClose} className="text-slate-500 hover:text-slate-800 font-bold cursor-pointer">
                        ✕
                    </button>
                </div>

                {!isRegistered ? (
                    <div className="text-center py-4 space-y-4">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600 text-2xl font-bold">
                            ⚠️
                        </div>
                        <p className="text-base font-bold text-slate-800">
                            Please fill the Register form first!
                        </p>
                        <p className="text-xs text-slate-500">
                            You need to complete registration with your name and mobile number before booking a bike.
                        </p>
                        <div className="flex justify-center gap-3 pt-2">
                            <button type="button" onClick={handleClose} className="px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer">
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    handleClose();
                                    navigate('/register');
                                }}
                                className="px-5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold cursor-pointer"
                            >
                                Go to Register
                            </button>
                        </div>
                    </div>
                ) : confirmed ? (
                    <div className="text-center py-5 space-y-3">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl font-bold">
                            ✓
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900">
                            Thank you, {username}!
                        </h3>
                        <p className="text-sm text-slate-600">
                            We will call you later on <strong>{userPhone}</strong> regarding your <strong>{selectedBike}</strong> ({paymentMode}) booking.
                        </p>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="mt-2 bg-violet-600 text-white text-xs font-bold px-6 py-2 rounded-lg cursor-pointer"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleConfirm} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1">Registered Name:</label>
                            <input
                                type="text"
                                readOnly
                                value={username}
                                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1">Registered Mobile Number:</label>
                            <input
                                type="tel"
                                readOnly
                                value={userPhone}
                                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">City:</label>
                            <input 
                                type="text"
                                placeholder="Enter your city"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Select Which Bike:</label>
                            <select
                                value={selectedBike}
                                onChange={(e) => setSelectedBike(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
                            >
                                {bikes.map((bike) => (
                                    <option key={bike} value={bike}>{bike}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Payment Option:</label>
                            <select
                                value={paymentMode}
                                onChange={(e) => setPaymentMode(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
                            >
                                <option value="Full Cash">Full Cash</option>
                                <option value="EMI">EMI</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-lg cursor-pointer"
                        >
                            Confirm
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
