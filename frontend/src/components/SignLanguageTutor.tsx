import React, { useEffect, useRef } from 'react';
import { Rnd } from 'react-rnd';
import { X } from 'lucide-react';

interface SignLanguageTutorProps {
  playing: boolean;
  currentTime: number;
  onClose: () => void;
}

// A placeholder video source for the sign language tutor.
const TUTOR_VIDEO_URL = "https://www.w3schools.com/html/mov_bbb.mp4"; 

export const SignLanguageTutor: React.FC<SignLanguageTutorProps> = ({ playing, currentTime, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [playing]);

  useEffect(() => {
    if (!videoRef.current) return;
    // Sync if time difference is greater than 0.5s to avoid stuttering
    if (Math.abs(videoRef.current.currentTime - currentTime) > 0.5) {
      videoRef.current.currentTime = currentTime;
    }
  }, [currentTime]);

  return (
    <Rnd
      default={{
        x: window.innerWidth - 320 - 40,
        y: 80,
        width: 320,
        height: 240,
      }}
      minWidth={200}
      minHeight={150}
      bounds="parent"
      dragHandleClassName="draggable-handle"
      className="z-50 bg-black rounded-lg shadow-2xl overflow-hidden border border-gray-700"
    >
      <div className="relative w-full h-full flex flex-col group">
        {/* Drag Handle & Header */}
        <div className="draggable-handle absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center px-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-move">
          <span className="text-white text-xs font-semibold drop-shadow-md">Sign Language Interpreter</span>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }} 
            className="text-white hover:text-red-500 bg-black/40 hover:bg-black/80 rounded-full p-1 cursor-pointer transition-colors"
          >
            <X size={14} />
          </button>
        </div>
        
        {/* Video */}
        <video 
          ref={videoRef}
          src={TUTOR_VIDEO_URL} 
          muted 
          playsInline
          loop
          className="w-full h-full object-cover pointer-events-none"
        />
      </div>
    </Rnd>
  );
};
