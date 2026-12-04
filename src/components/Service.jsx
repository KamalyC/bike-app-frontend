import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Service({ username, userPhone, isRegistered }) {
    const navigate = useNavigate();
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [bikeModel, setBikeModel] = useState('');
    const [serviceDate, setServiceDate] = useState('');
    const [bookedMsg, setBookedMsg] = useState('');

    const packages = [
        {
            id: 1,
            icon: "🛠️",
            title: "General Periodic Service",
            price: "₹999",
            features: ["Engine Oil & Filter Change", "Chain Cleaning & Lubrication", "Brake Pad & Clutch Check", "25-Point Safety Inspection"]
        },
        {
            id: 2,
            icon: "⚙️",
            title: "Full Bike Overhaul",
            price: "₹2,499",
            features: ["Complete Engine Tuning", "Carburetor / Fuel Injector Clean", "Wheel Alignment & Bearing Check", "Foam Wash & Polish"]
        },
        {
            id: 3,
            icon: "🔍",
            title: "Pre-Purchase Inspection",
            price: "₹599",
            features: ["150-Point Second-Hand Check", "Engine Compression & Sound Test", "Chassis & Accident History Check", "Fair Market Price Report"]
        },
        {
            id: 4,
            icon: "🛞",
            title: "Tyre, Brake & Suspension",
            price: "₹1,299",
            features: ["Front & Rear Brake Pad Service", "Fork Oil & Shock Absorber Check", "Wheel Balancing & Rim Truing", "Tubeless Puncture & Grip Audit"]
        },
        {
            id: 5,
            icon: "🔋",
            title: "Battery & Electrical Care",
            price: "₹799",
            features: ["Battery Load & Charging Test", "Starter Motor & Relay Check", "Wiring Harness & Fuse Inspection", "Headlamp & Indicator Alignment"]
        },
        {
            id: 6,
            icon: "📄",
            title: "RC Transfer & Insurance",
            price: "₹499",
            features: ["RTO Ownership Name Transfer", "NOC & Hypothecation Removal", "Instant Insurance Renewal", "PUC Emission Certificate Help"]
        }
    ];

    const handleConfirmBooking = (e) => {
        e.preventDefault();
        if (!bikeModel.trim() || !serviceDate) return;

        setBookedMsg(
            `Service booked for ${username}! Our team will call you on ${userPhone} for your ${bikeModel} (${selectedPackage.title}) on ${serviceDate}.`
        );
        setSelectedPackage(null);
        setBikeModel('');
        setServiceDate('');
    };

    return (
        <section id="service" className="bg-orange-50 text-slate-900 py-16 px-6 border-t border-orange-100">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block bg-orange-200 text-orange-900 text-xs font-bold px-3 py-1 rounded-full mb-3">
                        Certified Bike Care
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                        🔧 Bike Servicing & Inspection
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base mt-2 max-w-xl mx-auto">
                        From periodic maintenance to 150-point pre-purchase checks and RTO paperwork—we handle everything for your ride.
                    </p>
                </div>

                {/* Confirmation Alert */}
                {bookedMsg && (
                    <div className="mb-8 flex items-center justify-between rounded-xl bg-green-100 border border-green-300 px-5 py-4 text-green-900 text-sm font-semibold">
                        <span>✓ {bookedMsg}</span>
                        <button type="button" onClick={() => setBookedMsg('')} className="underline ml-4 cursor-pointer">
                            Close
                        </button>
                    </div>
                )}

                {/* 6 Service Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.id}
                            className="rounded-2xl bg-white border border-orange-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md hover:border-orange-500 transition-all"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-3xl">{pkg.icon}</span>
                                    <span className="text-2xl font-extrabold text-orange-700">{pkg.price}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{pkg.title}</h3>
                                <ul className="space-y-2.5 text-sm text-slate-600 mb-6">
                                    {pkg.features.map((feat, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="text-green-600 font-bold">✓</span> {feat}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedPackage(pkg)}
                                className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
                            >
                                Book Service
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Booking Popup when a Service Package is Clicked */}
            {selectedPackage && (
                <div onClick={() => setSelectedPackage(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 text-slate-900">
                    <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                        <div className="flex justify-between items-center border-b pb-3 mb-4">
                            <h3 className="text-lg font-extrabold">🔧 Book {selectedPackage.title}</h3>
                            <button type="button" onClick={() => setSelectedPackage(null)} className="font-bold text-slate-500 cursor-pointer">✕</button>
                        </div>

                        {!isRegistered ? (
                            <div className="text-center py-4 space-y-3">
                                <p className="text-base font-bold text-amber-700">⚠️ Please fill the Register form first!</p>
                                <button
                                    type="button"
                                    onClick={() => { setSelectedPackage(null); navigate('/register'); }}
                                    className="bg-orange-400 text-white text-xs font-bold px-5 py-2 rounded-lg cursor-pointer"
                                >
                                    Go to Register
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleConfirmBooking} className="space-y-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <input type="text" readOnly value={username} className="border bg-slate-100 rounded-lg px-3 py-2 text-sm font-semibold" />
                                    <input type="text" readOnly value={userPhone} className="border bg-slate-100 rounded-lg px-3 py-2 text-sm font-semibold" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    placeholder="Your Bike Model (e.g., Pulsar NS200)"
                                    value={bikeModel}
                                    onChange={(e) => setBikeModel(e.target.value)}
                                    className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-orange-500"
                                />
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 mb-1">Preferred Service Date:</label>
                                    <input
                                        type="date"
                                        required
                                        value={serviceDate}
                                        onChange={(e) => setServiceDate(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-orange-500"
                                    />
                                </div>
                                <button type="submit" className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-2.5 rounded-lg cursor-pointer">
                                    Confirm Service ({selectedPackage.price})
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
