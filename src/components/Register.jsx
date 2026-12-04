// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Register({ username, setUsername, setIsLoggedIn, setIsRegistered }) {
//     const [regUsername, setRegUsername] = useState(username || '');
//     const [email, setEmail] = useState('');
//     const [phone, setPhone] = useState('');
//     const [password, setPassword] = useState('');

//     const navigate = useNavigate();

//     const isPhoneValid = /^\d{10}$/.test(phone);

//     const isFormValid = 
//         regUsername.trim() !== '' && 
//         email.trim() !== '' && 
//         isPhoneValid && 
//         password.trim() !== '';

//     const handlePhoneChange = (e) => {
//         const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
//         setPhone(digitsOnly);
//     };

//     const handleRegister = (e) => {
//         e.preventDefault();
//         if (isFormValid) {
//             setUsername(regUsername);
//             setIsLoggedIn(true);
//             setIsRegistered(true);
//             navigate('/');
//         }
//     };

//     return (
//         <section className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
//             <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl border border-slate-100">
                
//                 <h1 className="text-2xl font-bold text-slate-800 text-center mb-2">
//                     Create Account
//                 </h1>
//                 <p className="text-sm text-slate-500 text-center mb-6">
//                     Join <span className="font-bold text-orange-800">ᴅʀɪᴠᴇ𝗫</span> to buy & sell bikes
//                 </p>
                
//                 <form onSubmit={handleRegister}>
//                     <div className="mb-3">
//                         <label className="block text-sm font-medium text-slate-700 mb-1">Username:</label>
//                         <input 
//                             type="text" 
//                             placeholder="Choose a username"
//                             value={regUsername}
//                             onChange={(e) => setRegUsername(e.target.value)}
//                             className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
//                         />
//                     </div>

//                     <div className="mb-3">
//                         <label className="block text-sm font-medium text-slate-700 mb-1">Email:</label>
//                         <input 
//                             type="email" 
//                             placeholder="Enter your email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
//                         />
//                     </div>

//                     <div className="mb-3">
//                         <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number:</label>
//                         <input 
//                             type="tel" 
//                             placeholder="Enter 10-digit phone number"
//                             value={phone}
//                             onChange={handlePhoneChange}
//                             maxLength={10}
//                             className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
//                         />
//                         {phone.length > 0 && !isPhoneValid && (
//                             <p className="mt-1 text-xs text-red-500">
//                                 Phone number must be 10 digits ({phone.length}/10)
//                             </p>
//                         )}
//                     </div>
                    
//                     <div className="mb-6">
//                         <label className="block text-sm font-medium text-slate-700 mb-1">Password:</label>
//                         <input 
//                             type="password" 
//                             placeholder="Create a password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
//                         />
//                     </div>
                    
//                     <button 
//                         type="submit"
//                         disabled={!isFormValid}
//                         className="w-full bg-violet-500 hover:bg-violet-600 text-white font-medium py-2 px-4 rounded-md transition-colors cursor-pointer disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed"
//                     >
//                         Complete Registration
//                     </button>
//                 </form>

//                 <div className="text-center mt-4">
//                     <button 
//                         type="button"
//                         onClick={() => navigate('/login')}
//                         className="text-xs text-violet-600 hover:underline cursor-pointer"
//                     >
//                         Back to Login
//                     </button>
//                 </div>
                
//             </div>
//         </section>
//     );
// }

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register({ username, setUsername, setUserPhone, setIsLoggedIn, setIsRegistered }) {
    const [regUsername, setRegUsername] = useState(username || '');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const isPhoneValid = /^\d{10}$/.test(phone);
    const isFormValid = regUsername.trim() !== '' && email.trim() !== '' && isPhoneValid && password.trim() !== '';

    const handleRegister = (e) => {
        e.preventDefault();
        if (isFormValid) {
            setUsername(regUsername);
            setUserPhone(phone);
            setIsLoggedIn(true);
            setIsRegistered(true);
            navigate('/');
        }
    };

    return (
        <section className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl border border-slate-100">
                <h1 className="text-2xl font-bold text-slate-800 text-center mb-2">Create Account</h1>
                <p className="text-sm text-slate-500 text-center mb-6">
                    Join <span className="font-bold text-orange-800">ᴅʀɪᴠᴇ𝗫</span> to buy & sell bikes
                </p>

                <form onSubmit={handleRegister}>
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Username:</label>
                        <input
                            type="text"
                            placeholder="Choose a username"
                            value={regUsername}
                            onChange={(e) => setRegUsername(e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email:</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number:</label>
                        <input
                            type="tel"
                            placeholder="Enter 10-digit phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            maxLength={10}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
                        />
                        {phone.length > 0 && !isPhoneValid && (
                            <p className="mt-1 text-xs text-red-500">Phone number must be 10 digits ({phone.length}/10)</p>
                        )}
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password:</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className="w-full bg-violet-500 hover:bg-violet-600 text-white font-medium py-2 px-4 rounded-md cursor-pointer disabled:bg-slate-300 disabled:cursor-not-allowed"
                    >
                        Complete Registration
                    </button>
                </form>

                <div className="text-center mt-4">
                    <button type="button" onClick={() => navigate('/login')} className="text-xs text-violet-600 hover:underline cursor-pointer">
                        Back to Login
                    </button>
                </div>
            </div>
        </section>
    );
}
