import React, { useState } from 'react';

export default function Login({ onLoginSuccess }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isRegister ? 'register' : 'login';
        try {
            const res = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Có lỗi xảy ra');

            if (!isRegister) {
                localStorage.setItem('token', data.token);
                onLoginSuccess();
            } else {
                setMessage('Đã mở lối vào phòng nhỏ, hãy đăng nhập nhé.');
                setIsRegister(false);
            }
        } catch (err) {
            setMessage(err.message);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center px-4 relative z-10">
            <div className="w-full max-w-md p-8 rounded-3xl glass-panel transition-all duration-500 animate-fade-in">
                <h2 className="text-2xl font-light text-center text-purple-100 mb-2 tracking-wide">
                    {isRegister ? 'Khởi tạo không gian' : 'Trú ẩn tinh thần'}
                </h2>
                <p className="text-xs text-center text-slate-400 mb-8 font-light">
                    {isRegister ? 'Tạo một tài khoản của riêng bạn' : 'Đóng cửa lại và để thế giới bên ngoài nhé'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="text" placeholder="Tên định danh của bạn" required
                        value={username} onChange={e => setUsername(e.target.value)}
                        className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400/40 transition"
                    />
                    <input
                        type="password" placeholder="Mật khẩu bảo mật" required
                        value={password} onChange={e => setPassword(e.target.value)}
                        className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400/40 transition"
                    />
                    <button type="submit" className="w-full py-3 rounded-xl bg-purple-500/20 border border-purple-400/30 hover:bg-purple-500/30 text-purple-200 transition-all font-light tracking-wide duration-300">
                        {isRegister ? 'Tạo phòng' : 'Bước vào'}
                    </button>
                </form>

                {message && <p className="text-xs text-center text-pink-300 mt-4 font-light">{message}</p>}

                <div className="text-center mt-6">
                    <button onClick={() => setIsRegister(!isRegister)} className="text-xs text-slate-400 hover:text-purple-300 underline underline-offset-4 transition font-light">
                        {isRegister ? 'Tôi đã có chìa khóa riêng rồi' : 'Tạo một không gian hoàn toàn mới'}
                    </button>
                </div>
            </div>
        </div>
    );
}