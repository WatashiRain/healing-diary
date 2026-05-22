import React, { useState, useEffect } from 'react';
import { Heart, CloudRain, Trash2 } from 'lucide-react';

const MOODS = [
    { code: 'binh_yen', label: '🌿 Bình yên' },
    { code: 'buon', label: '🌧️ Buồn một chút' },
    { code: 'met', label: '🛌 Mệt mỏi' },
    { code: 'co_don', label: '🌌 Cô đơn' },
    { code: 'vui', label: '✨ Nhẹ nhõm' }
];

export default function Dashboard({ onLogout }) {
    const [entries, setEntries] = useState([]);
    const [content, setContent] = useState('');
    const [selectedMood, setSelectedMood] = useState('binh_yen');
    const token = localStorage.getItem('token');

    const getGreeting = () => {
        const hr = new Date().getHours();
        if (hr < 12) return 'Chào buổi sáng dịu lành';
        if (hr < 18) return 'Một buổi chiều bình yên nhé';
        return 'Đêm rồi, hạ gánh nặng xuống thôi';
    };

    const fetchEntries = async () => {
        const res = await fetch('http://localhost:5000/api/diary', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) setEntries(data);
    };

    useEffect(() => { fetchEntries(); }, []);

    const handleSave = async () => {
        if (!content.trim()) return;
        const res = await fetch('http://localhost:5000/api/diary', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ content, mood: selectedMood })
        });
        if (res.ok) {
            setContent('');
            fetchEntries();
        }
    };

    const handleDelete = async (id) => {
        await fetch('http://localhost:5000/api/diary/' + id, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        fetchEntries();
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 relative z-10 animate-fade-in">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-2xl font-light text-slate-200 tracking-wide">{getGreeting()}</h1>
                    <p className="text-xs text-slate-400 mt-1">Hôm nay tâm trạng của bạn thế nào?</p>
                </div>
                <button onClick={onLogout} className="text-xs text-slate-400 hover:text-pink-300 transition underline underline-offset-4">Rời phòng</button>
            </header>

            {/* Ô nhập nhật ký */}
            <div className="p-6 rounded-2xl glass-panel mb-12 space-y-4">
        <textarea
            placeholder="Viết một chút gì đó cho nhẹ lòng..."
            value={content} onChange={e => setContent(e.target.value)}
            className="w-full h-32 bg-transparent border-none text-white placeholder-slate-500 focus:outline-none resize-none font-light leading-relaxed text-sm"
        />
                <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-white/5">
                    <div className="flex gap-2 flex-wrap">
                        {MOODS.map(m => (
                            <button
                                key={m.code} onClick={() => setSelectedMood(m.code)}
                                className={`px-3 py-1.5 text-xs rounded-xl transition ${selectedMood === m.code ? 'bg-purple-500/20 text-purple-200 border border-purple-400/40' : 'bg-white/5 text-slate-400 border border-transparent'}`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>
                    <button onClick={handleSave} className="px-5 py-2 text-xs rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-400/30 transition">
                        Gửi lại đây
                    </button>
                </div>
            </div>

            {/* Danh sách dòng thời gian */}
            <div className="space-y-6">
                <h3 className="text-sm font-light text-slate-400 tracking-wider uppercase mb-4">Mảnh ký ức gần đây</h3>
                {entries.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 text-sm font-light italic">
                        Chưa có dòng tâm sự nào ở đây cả. Không sao, khi nào sẵn sàng hãy viết nhé.
                    </div>
                ) : (
                    entries.map(entry => (
                        <div key={entry.id} className="p-6 rounded-2xl glass-panel relative group transition duration-300 hover:border-white/10">
                            <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-slate-400 font-light">
                  {new Date(entry.createdAt).toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                                <span className="text-xs px-2 py-0.5 rounded-lg bg-white/5 text-slate-300 border border-white/5">
                  {MOODS.find(m => m.code === entry.mood)?.label || entry.mood}
                </span>
                            </div>
                            <p className="text-sm text-slate-300 font-light leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                            <button
                                onClick={() => handleDelete(entry.id)}
                                className="absolute bottom-4 right-4 text-slate-500 hover:text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

