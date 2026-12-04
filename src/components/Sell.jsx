

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Sell({ isOpen, onClose, username, userPhone, isRegistered }) {
    const navigate = useNavigate();
    const [bikeModel, setBikeModel] = useState('');
    const [year, setYear] = useState('');
    const [kmDriven, setKmDriven] = useState('');
    const [price, setPrice] = useState('');
    const [photo, setPhoto] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    const handlePhoto = (e) => {
        const file = e.target.files[0];
        if (file) setPhoto(URL.createObjectURL(file));
    };

    const handleClose = () => {
        setSubmitted(false);
        setBikeModel('');
        setYear('');
        setKmDriven('');
        setPrice('');
        setPhoto(null);
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (bikeModel && year && kmDriven && price) setSubmitted(true);
    };

    return (
        <div onClick={handleClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-xl font-extrabold text-slate-900">🔑 Sell Your Bike</h2>
                    <button type="button" onClick={handleClose} className="font-bold text-slate-500 cursor-pointer">✕</button>
                </div>

                {!isRegistered ? (
                    <div className="text-center py-4 space-y-3">
                        <p className="text-base font-bold text-amber-700">⚠️ Please fill the Register form first!</p>
                        <button
                            type="button"
                            onClick={() => { handleClose(); navigate('/register'); }}
                            className="bg-orange-600 text-white text-xs font-bold px-5 py-2 rounded-lg cursor-pointer"
                        >
                            Go to Register
                        </button>
                    </div>
                ) : submitted ? (
                    <div className="text-center py-4 space-y-3">
                        <h3 className="text-lg font-extrabold text-green-700">
                            ✓ Thank you, {username}!
                        </h3>
                        {photo && 
                            <img src={photo} 
                                 alt={bikeModel} 
                                 className="mx-auto h-32 w-full max-w-xs object-cover rounded-lg border" />}
                        <p className="text-sm text-slate-600">
                            We received your <strong>{bikeModel} ({year})</strong> for <strong>{price}</strong>. We will call you later on <strong>{userPhone}</strong>.
                        </p>
                        <button type="button" 
                                onClick={handleClose} 
                                className="bg-violet-600 text-white text-xs font-bold px-6 py-2 rounded-lg cursor-pointer">
                            Done
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                            <input type="text" 
                                   readOnly 
                                   value={username} 
                                   className="border bg-slate-100 rounded-lg px-3 py-2 text-sm font-semibold" 
                            />
                            <input type="text" 
                                   readOnly 
                                   value={userPhone} 
                                   className="border bg-slate-100 rounded-lg px-3 py-2 text-sm font-semibold" 
                            />
                        </div>
                        <input type="text" 
                               required 
                               placeholder="Bike Model (e.g., Yamaha R15)" 
                               value={bikeModel} 
                               onChange={(e) => setBikeModel(e.target.value)} 
                               className="w-full border rounded-lg px-3 py-2 text-sm" 
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <input type="number" 
                                   required 
                                   placeholder="Year (e.g., 2022)" 
                                   value={year} 
                                   onChange={(e) => setYear(e.target.value)} 
                                   className="border rounded-lg px-3 py-2 text-sm" 
                            />
                            <input type="text" 
                                   required 
                                   placeholder="KM Driven" 
                                   value={kmDriven} 
                                   onChange={(e) => setKmDriven(e.target.value)} 
                                   className="border rounded-lg px-3 py-2 text-sm" 
                            />
                        </div>
                        <input type="text" 
                               required 
                               placeholder="Expected Price (₹)" 
                               value={price} 
                               onChange={(e) => setPrice(e.target.value)} 
                               className="w-full border rounded-lg px-3 py-2 text-sm" 
                        />
                        <input type="file" 
                               accept="image/*" 
                               required 
                               onChange={handlePhoto} 
                               className="w-full border rounded-lg px-3 py-1.5 text-xs" 
                        />
                        {photo && 
                            <img src={photo} 
                                 alt="Preview" 
                                 className="h-28 w-full object-cover rounded-lg border" 
                            />}
                        <button type="submit"
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-lg cursor-pointer">
                            Submit
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
