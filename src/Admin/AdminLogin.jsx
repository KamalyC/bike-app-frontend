import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin({ onLoginSuccess }) {
    const navigate = useNavigate();
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (pin === 'admin123') {
            sessionStorage.setItem('drivex_admin', 'true');
            onLoginSuccess();
        } else {
            setError('Invalid Admin Password');
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
                <h1 className="text-2xl font-extrabold text-slate-900 text-center mb-2">
                    🔐 <span className="text-orange-700">ᴅʀɪᴠᴇ𝗫</span> Admin
                </h1>
                <p className="text-xs text-slate-500 text-center mb-6">
                    Enter admin password to manage bookings & listings
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="password"
                        required
                        placeholder="Enter Admin Password"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-orange-500"
                    />
                    {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
                    <button
                        type="submit"
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-lg cursor-pointer"
                    >
                        Access Dashboard
                    </button>
                </form>

                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="mt-4 w-full text-xs text-slate-500 hover:underline cursor-pointer"
                >
                    ← Back to Main Website
                </button>
            </div>
        </section>
    );
}
