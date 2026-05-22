import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Notebook({ entries, onDelete }) {
    const [currentPage, setCurrentPage] = useState(1);

    // Mỗi lần lật sẽ hiển thị 2 trang (Trái & Phải)
    const entriesPerPage = 2;
    const totalPages = Math.max(1, Math.ceil(entries.length / entriesPerPage));

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
    };

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(prev => prev - 1);
    };

    // Lấy ra 2 bài viết cho trang hiện tại
    const indexOfLastEntry = currentPage * entriesPerPage;
    const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
    const currentEntries = entries.slice(indexOfFirstEntry, indexOfLastEntry);

    const leftEntry = currentEntries[0];
    const rightEntry = currentEntries[1];

    return (
        <div className="flex flex-col items-center justify-center py-6 w-full select-none">
            {/* Khung chứa cuốn sách 3D có không gian Perspective */}
            <div className="relative w-full max-w-4xl h-[500px] flex book-shadow rounded-2xl overflow-hidden bg-novel-paper border border-novel-pink/30" style={{ perspective: 1500 }}>

                {/* TRANG TRÁI */}
                <div className="w-1/2 h-full p-8 flex flex-col justify-between relative bg-novel-paper border-r border-novel-pink/10">
                    <div>
                        <div className="flex justify-between items-center text-xs text-novel-pink font-medium mb-4">
                            <span>{leftEntry ? new Date(leftEntry.createdAt).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' }) : '🌿'}</span>
                            <span className="text-sm">🌸</span>
                        </div>

                        <AnimatePresence mode="wait">
                            {leftEntry ? (
                                <motion.div
                                    key={leftEntry.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    className="space-y-3"
                                >
                  <span className="text-xs px-2 py-0.5 rounded-full bg-novel-pinkLight text-novel-text border border-novel-pink/20 font-medium">
                    {leftEntry.mood === 'binh_yen' ? '🌿 Bình yên' : leftEntry.mood === 'buon' ? '🌧️ Buồn một chút' : leftEntry.mood === 'met' ? '🛌 Mệt mỏi' : leftEntry.mood === 'co_don' ? '🌌 Cô đơn' : '✨ Nhẹ nhõm'}
                  </span>
                                    <p className="text-sm leading-relaxed text-novel-text tracking-wide pt-2 whitespace-pre-wrap font-light">
                                        {leftEntry.content}
                                    </p>
                                </motion.div>
                            ) : (
                                <div className="text-xs italic text-novel-text/40 text-center pt-24">Trang giấy này đang đợi tâm tư của bạn...</div>
                            )}
                        </AnimatePresence>
                    </div>
                    <span className="text-xs text-novel-text/50 text-center font-medium">Trang {currentPage * 2 - 1}</span>
                </div>

                {/* GÁY SÁCH (Độ sâu ngăn cách) */}
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-4 book-spine z-10" />

                {/* TRANG PHẢI */}
                <div className="w-1/2 h-full p-8 flex flex-col justify-between relative bg-novel-paper">
                    <div>
                        <div className="flex justify-between items-center text-xs text-novel-pink font-medium mb-4">
                            <span className="text-sm">💕</span>
                            <span>{rightEntry ? new Date(rightEntry.createdAt).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' }) : '🌿'}</span>
                        </div>

                        <AnimatePresence mode="wait">
                            {rightEntry ? (
                                <motion.div
                                    key={rightEntry.id}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="space-y-3"
                                >
                                    <div className="flex justify-between items-center">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-novel-pinkLight text-novel-text border border-novel-pink/20 font-medium">
                      {rightEntry.mood === 'binh_yen' ? '🌿 Bình yên' : rightEntry.mood === 'buon' ? '🌧️ Buồn một chút' : rightEntry.mood === 'met' ? '🛌 Mệt mỏi' : rightEntry.mood === 'co_don' ? '🌌 Cô đơn' : '✨ Nhẹ nhõm'}
                    </span>
                                        <button onClick={() => onDelete(rightEntry.id)} className="text-xs text-novel-text/30 hover:text-red-400 transition">Xóa</button>
                                    </div>
                                    <p className="text-sm leading-relaxed text-novel-text tracking-wide pt-2 whitespace-pre-wrap font-light">
                                        {rightEntry.content}
                                    </p>
                                </motion.div>
                            ) : (
                                <div className="text-xs italic text-novel-text/40 text-center pt-24">Trang giấy này đang trống...</div>
                            )}
                        </AnimatePresence>
                    </div>
                    <span className="text-xs text-novel-text/50 text-center font-medium">Trang {currentPage * 2}</span>
                </div>

                {/* Nút lật trang Trái */}
                {currentPage > 1 && (
                    <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 border border-novel-pink/30 text-novel-text hover:bg-novel-pinkLight transition z-20">
                        <ChevronLeft size={20} />
                    </button>
                )}

                {/* Nút lật trang Phải */}
                {currentPage < totalPages && (
                    <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 border border-novel-pink/30 text-novel-text hover:bg-novel-pinkLight transition z-20">
                        <ChevronRight size={20} />
                    </button>
                )}
            </div>

            {/* Điều hướng số trang chân thực phía dưới (Pagination) */}
            <div className="flex items-center gap-2 mt-6">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 text-xs font-medium rounded-full border transition-all duration-300 ${currentPage === page ? 'bg-novel-pink text-white border-novel-pink scale-110 shadow-sm' : 'bg-white/60 text-novel-text border-novel-pink/20 hover:bg-novel-pinkLight'}`}
                    >
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
}