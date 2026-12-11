import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLogin from './AdminLogin';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [isAdminAuth, setIsAdminAuth] = useState(() => sessionStorage.getItem('drivex_admin') === 'true');
    const [activeTab, setActiveTab] = useState('overview');
    const [adminMenuOpen, setAdminMenuOpen] = useState(false);

    const [buyList, setBuyList] = useState(() => JSON.parse(localStorage.getItem('drivex_buy_requests') || '[]'));
    const [sellList, setSellList] = useState(() => JSON.parse(localStorage.getItem('drivex_sell_requests') || '[]'));
    const [serviceList, setServiceList] = useState(() => JSON.parse(localStorage.getItem('drivex_service_requests') || '[]'));

    useEffect(() => { localStorage.setItem('drivex_buy_requests', JSON.stringify(buyList)); }, [buyList]);
    useEffect(() => { localStorage.setItem('drivex_sell_requests', JSON.stringify(sellList)); }, [sellList]);
    useEffect(() => { localStorage.setItem('drivex_service_requests', JSON.stringify(serviceList)); }, [serviceList]);

    if (!isAdminAuth) {
        return <AdminLogin onLoginSuccess={() => setIsAdminAuth(true)} />;
    }

    const handleLogout = () => {
        setAdminMenuOpen(false);
        if (window.confirm("Are you sure you want to logout?")) {
            setIsAdminAuth(false);
            sessionStorage.removeItem('drivex_admin');
            navigate('/');
        }
    };

    const approveItem = (list, setList, id) => {
        setList(list.map((item) => (item.id === id ? { ...item, status: 'Approved' } : item)));
    };

    const deleteItem = (list, setList, id) => {
        setList(list.filter((item) => item.id !== id));
    };

    const savedUser = localStorage.getItem('drivex_username') || 'Admin';
    const savedPhone = localStorage.getItem('drivex_phone');

    const menuItems = [
        { id: 'overview', icon: '📊', label: 'Overview', count: buyList.length + sellList.length + serviceList.length },
        { id: 'buy', icon: '🏍️', label: 'Buy Orders', count: buyList.length },
        { id: 'sell', icon: '🔑', label: 'Sell Listings', count: sellList.length },
        { id: 'service', icon: '🔧', label: 'Service Jobs', count: serviceList.length },
        { id: 'customers', icon: '👥', label: 'Customers', count: localStorage.getItem('drivex_username') ? 1 : 0 }
    ];

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-800">
            <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 border-r border-slate-800">
                <div>
                    <div className="p-6 border-b border-slate-800">
                        <span className="text-2xl font-extrabold text-orange-500 tracking-tight">ᴅʀɪᴠᴇ𝗫</span>
                        <p className="text-xs text-slate-400 mt-1">Admin Control Panel</p>
                    </div>
                    <nav className="p-4 space-y-1.5">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex justify-between items-center px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                                    activeTab === item.id
                                        ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                                }`}
                            >
                                <span>{item.icon} {item.label}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                                    activeTab === item.id ? 'bg-orange-700 text-white' : 'bg-slate-800 text-slate-300'
                                }`}>
                                    {item.count}
                                </span>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
                    ᴅʀɪᴠᴇ𝗫 Management Suite
                </div>
            </aside>
            <div className="flex-1 flex flex-col overflow-x-auto">
                <header className="sticky top-0 z-40 flex items-center justify-between bg-white border-b border-slate-200 px-6 py-3.5 shadow-xs">
                    <h1 className="text-lg md:text-xl font-bold text-slate-800">
                        Welcome, <span className="text-orange-600">{savedUser}!</span>
                    </h1>

                    <div>
                        <button
                            type="button"
                            onClick={() => setAdminMenuOpen(!adminMenuOpen)}
                            className="flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-4 py-2 text-sm font-bold text-slate-800 transition-colors cursor-pointer"
                        >
                            <span>Hi, {savedUser}</span>
                            <span className="text-xs text-slate-500">{adminMenuOpen ? '▲' : '▼'}</span>
                        </button>

                        {adminMenuOpen && (
                            <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white shadow-lg border border-slate-200 py-1.5 z-50">
                                <button
                                    type="button"
                                    onClick={() => { setAdminMenuOpen(false); navigate('/'); }}
                                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-orange-600 flex items-center gap-2 cursor-pointer"
                                >
                                    <span>🌐</span> View Website
                                </button>
                                <div className="border-t border-slate-100 my-1"></div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                                >
                                    <span>↩</span> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                <main className="flex-1 p-6 md:p-8">
                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">🏍️ Buy Orders</p>
                                <p className="text-3xl font-extrabold text-slate-900 mt-2">{buyList.length}</p>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">🔑 Sell Requests</p>
                                <p className="text-3xl font-extrabold text-orange-600 mt-2">{sellList.length}</p>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">🔧 Service Jobs</p>
                                <p className="text-3xl font-extrabold text-indigo-600 mt-2">{serviceList.length}</p>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">👥 Customers</p>
                                <p className="text-3xl font-extrabold text-emerald-600 mt-2">{localStorage.getItem('drivex_username') ? 1 : 0}</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'buy' && (
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
                            <h2 className="text-lg font-extrabold text-slate-900 mb-3">🏍️ Bike Purchase Requests</h2>
                            {buyList.length === 0 ? <p className="text-sm text-slate-400">No buy requests yet.</p> : buyList.map((item) => (
                                <div key={item.id} className="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                                    <div className="text-sm">
                                        <p className="font-bold text-slate-900">{item.name} <span className="font-normal text-slate-500">({item.phone})</span></p>
                                        <p className="text-slate-600 mt-0.5">{item.bike} — <span className="font-semibold text-slate-800">{item.payment}</span></p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>{item.status}</span>
                                        <button type="button" onClick={() => approveItem(buyList, setBuyList, item.id)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">Approve</button>
                                        <button type="button" onClick={() => deleteItem(buyList, setBuyList, item.id)} className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {activeTab === 'sell' && (
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
                            <h2 className="text-lg font-extrabold text-slate-900 mb-3">🔑 Customer Sell Listings</h2>
                            {sellList.length === 0 ? <p className="text-sm text-slate-400">No sell requests yet.</p> : sellList.map((item) => (
                                <div key={item.id} className="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                                    <div className="text-sm">
                                        <p className="font-bold text-slate-900">{item.bikeModel} ({item.year}) — <span className="text-orange-600">{item.price}</span></p>
                                        <p className="text-slate-600 mt-0.5">Seller: {item.name} ({item.phone}) • {item.kmDriven}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>{item.status}</span>
                                        <button type="button" onClick={() => approveItem(sellList, setSellList, item.id)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">Approve</button>
                                        <button type="button" onClick={() => deleteItem(sellList, setSellList, item.id)} className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'service' && (
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
                            <h2 className="text-lg font-extrabold text-slate-900 mb-3">🔧 Service Bookings</h2>
                            {serviceList.length === 0 ? <p className="text-sm text-slate-400">No service appointments yet.</p> : serviceList.map((item) => (
                                <div key={item.id} className="flex flex-wrap justify-between items-center gap-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                                    <div className="text-sm">
                                        <p className="font-bold text-slate-900">{item.bikeModel} — <span className="text-indigo-600">{item.packageTitle}</span> ({item.price})</p>
                                        <p className="text-slate-600 mt-0.5">Customer: {item.name} ({item.phone}) • Date: {item.date}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>{item.status}</span>
                                        <button type="button" onClick={() => approveItem(serviceList, setServiceList, item.id)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">Approve</button>
                                        <button type="button" onClick={() => deleteItem(serviceList, setServiceList, item.id)} className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'customers' && (
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
                            <h2 className="text-lg font-extrabold text-slate-900 mb-4">👥 Registered Customers</h2>
                            {!localStorage.getItem('drivex_username') ? (
                                <p className="text-sm text-slate-400">No registered customer currently active.</p>
                            ) : (
                                <div className="flex justify-between items-center p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                                    <div>
                                        <p className="font-bold text-slate-900">{savedUser}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">Mobile: {savedPhone || 'Not provided'}</p>
                                    </div>
                                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full">Verified Member</span>
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
