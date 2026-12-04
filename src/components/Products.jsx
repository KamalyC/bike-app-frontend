import { useState } from 'react';
import dio from '../assets/dio.webp';
import duke from '../assets/duke.webp';
import ktm from '../assets/ktm.webp';
import mt15 from '../assets/mt15.webp';
import pulsar from '../assets/pulsar.webp';
import royal from '../assets/royal.webp';
import sp125 from '../assets/sp125.webp';
import yamaha from '../assets/yamaha.webp';



export default function Products() {
    const [selectedBike, setSelectedBike] = useState(null);

    const bikes = [
        {
            id: 1,
            name: "Honda Dio 125",
            year: "2022",
            km: "14,500 km",
            owner: "1st Owner",
            price: "70,000",
            image: dio,
            tag: "Certified"
        },
        {
            id: 2,
            name: "250 Duke",
            year: "2023",
            km: "8,200 km",
            owner: "1st Owner",
            price: "₹1,20,000",
            image: duke,
            tag: "Top Pick"
        },
        {
            id: 3,
            name: "KTM RC 390",
            year: "2021",
            km: "1,10,000 km",
            owner: "1st Owner",
            price: "₹1,00,000",
            image: ktm,
            tag: "Certified"
        },
        {
            id: 4,
            name: "Yamaha MT-15 ",
            year: "2022",
            km: "16,800 km",
            owner: "1st Owner",
            price: "₹1,20,000",
            image: mt15,
            tag: "Best Value"
        },
        {
            id: 5,
            name: "Bajaj Pulsar",
            year: "2023",
            km: "9,500 km",
            owner: "1st Owner",
            price: "₹92,000",
            image: pulsar,
            tag: "Low Km"
        },
        {
            id: 6,
            name: "Royal Enfield",
            year: "2022",
            km: "11,200 km",
            owner: "1st Owner",
            price: "₹1,50,000",
            image: royal,
            tag: "Certified"
        },
        {
            id: 7,
            name: "SP 125",
            year: "2025",
            km: "11,200 km",
            owner: "1st Owner",
            price: "₹1,02,000",
            image: sp125,
            tag: "Certified"
        },
        {
            id: 8,
            name: "Yamaha",
            year: "2015",
            km: "11,200 km",
            owner: "1st Owner",
            price: "₹50,000",
            image: yamaha,
            tag: "Certified"
        },
    ];

    return (
        <section id="products" className="bg-slate-50 py-16 px-6 border-b border-slate-200">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
                        Certified Pre-Owned Bikes
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                        Our Products
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base mt-2 max-w-xl mx-auto">
                        150-point inspected second-hand motorcycles with verified RC and 6-month engine warranty.
                    </p>
                </div>

                {/* Confirmation Banner when a user clicks Book Test Ride */}
                {selectedBike && (
                    <div className="mb-8 flex items-center justify-between rounded-xl bg-green-100 border border-green-300 px-5 py-3 text-green-900">
                        <p className="text-sm font-medium">
                            ✅ Test ride request received for <span className="font-bold">{selectedBike}</span>! Our team will contact you shortly.
                        </p>
                        <button
                            onClick={() => setSelectedBike(null)}
                            className="text-xs font-bold underline cursor-pointer ml-4"
                        >
                            Dismiss
                        </button>
                    </div>
                )}

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {bikes.map((bike) => (
                        <div
                            key={bike.id}
                            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
                        >
                            {/* Bike Image */}
                            <div className="relative h-52 overflow-hidden bg-slate-200">
                                <img
                                    src={bike.image}
                                    alt={bike.name}
                                    className="size-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute top-3 left-3 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                                    {bike.tag}
                                </span>
                            </div>

                            {/* Bike Details */}
                            <div className="p-5 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                                        {bike.name}
                                    </h3>
                                    <div className="flex flex-wrap gap-2 text-xs text-slate-600 mb-4">
                                        <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                                            📅 {bike.year}
                                        </span>
                                        <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                                            🛣️ {bike.km}
                                        </span>
                                        <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                                            👤 {bike.owner}
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-slate-500">Price</p>
                                        <p className="text-xl font-extrabold text-orange-700">
                                            {bike.price}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedBike(bike.name)}
                                        className="bg-orange-400 hover:bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                                    >
                                        Book Test Ride
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

