import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ username, setUsername, isLoggedIn, setIsLoggedIn, onLogout }) {
    const [password, setPassword] = useState('');
    const isFormValid = username.trim() !== '' && password.trim() !== '';

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (isFormValid) {
            setIsLoggedIn(true);
            navigate('/');
        }
    };

    const handleLogoutFromLogin = () => {
        onLogout();
        setPassword('');
    };

    return (
        <section className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl border border-slate-100">
                
                <h1 className="text-2xl font-bold text-slate-800 text-center mb-6">
                    Welcome to <span className="font-bold text-orange-800">ᴅʀɪᴠᴇ𝗫</span>
                </h1>

                {isLoggedIn ? (
                    <div className="text-center">
                        <p className="text-sm text-slate-600 mb-2">You are currently logged in as:</p>
                        <p className="text-lg font-bold text-slate-800 mb-6">{username}</p>

                        <button
                            type="button"
                            onClick={() => navigate('/register')}
                            className="w-full mb-3 bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-md transition-colors cursor-pointer"
                        >
                            Complete Registration
                        </button>

                        <button
                            type="button"
                            onClick={handleLogoutFromLogin}
                            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition-colors cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <>
                        <form onSubmit={handleLogin}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-slate-700 mb-1">UserName:</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                                />
                            </div>
                            
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Password:</label>
                                <input 
                                    type="password" 
                                    placeholder="..........."
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                                />
                            </div>
                            
                            <div className="mb-4">
                                <button 
                                    type="submit"
                                    disabled={!isFormValid}
                                    className="w-full bg-violet-500 hover:bg-violet-600 text-white font-medium py-2 px-4 rounded-md transition-colors cursor-pointer disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed"
                                >
                                    Login
                                </button>
                            </div>
                        </form>

                        {/* Switch to Register */}
                        <div className="mt-4 text-center border-t border-slate-100 pt-4">
                            <p className="text-sm text-slate-600 mb-2">Don't have an account?</p>
                            <button
                                type="button"
                                onClick={() => navigate('/register')}
                                className="w-full border border-violet-500 text-violet-600 hover:bg-violet-50 font-medium py-2 px-4 rounded-md transition-colors cursor-pointer"
                            >
                                Register
                            </button>
                        </div>
                        
                        <div className="text-center mt-4">
                            <a href="#" className="text-xs text-violet-600 hover:underline">Forget Password?</a>
                        </div>
                    </>
                )}
                
            </div>
        </section>
    );
}
