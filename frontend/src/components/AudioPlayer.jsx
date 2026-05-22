import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(new Audio('/ambient-rain.mp3'));

    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(() => {});
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <button
            onClick={togglePlay}
            className="fixed bottom-6 right-6 p-3 rounded-full glass-panel text-purple-200 hover:text-white transition-all duration-300 z-50"
            title="Nhạc nền thư giãn"
        >
            {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
    );
}