
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language } from '../types';

const videos = [
  "/videos/bg1.mp4",
  "/videos/bg2.mp4",
  "/videos/bg3.mp4",
  "/videos/bg4.mp4",
  "/videos/bg5.mp4",
  "/videos/bg6.mp4",
  "/videos/bg7.mp4",
  "/videos/bg8.mp4",
];

const SocialLink: React.FC<{ href: string; iconClass: string }> = ({ href, iconClass }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 flex items-center justify-center text-white text-2xl border-2 border-white/60 rounded-full bg-black/20 backdrop-blur-sm hover:bg-white/20 hover:border-white transition-all duration-300 transform hover:scale-110"
  >
    <i className={iconClass}></i>
  </a>
);


const LanguageModal: React.FC<{ onClose: () => void; onSelect: (lang: Language) => void; }> = ({ onClose, onSelect }) => {
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-white/95 rounded-2xl p-8 text-center text-gray-800 shadow-2xl relative animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-2 right-4 text-2xl text-gray-500 hover:text-gray-800 transition">&times;</button>
                <h2 className="text-2xl font-bold mb-6">Select Language</h2>
                <div className="flex justify-center gap-4">
                     <button onClick={() => onSelect('turkish')} className="flex items-center gap-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
                        <img src="https://firebasestorage.googleapis.com/v0/b/eyam-shamieh.appspot.com/o/photos%2Fturkey-flag.png?alt=media&token=c3b01851-9fa6-4b2a-a92c-687f87e2f5b9" alt="Turkish Flag" className="w-6 h-4"/> Türkçe
                    </button>
                    <button onClick={() => onSelect('arabic')} className="flex items-center gap-3 bg-gradient-to-r from-gray-700 to-black text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
                       <img src="https://firebasestorage.googleapis.com/v0/b/eyam-shamieh.appspot.com/o/photos%2Fsyria-flag.png?alt=media&token=fa54f5d1-92dc-46d5-a7b9-8733d09a0a03" alt="Syrian Flag" className="w-6 h-4"/> العربية
                    </button>
                </div>
            </div>
        </div>
    );
};


const LandingPage: React.FC = () => {
    const [currentVideo, setCurrentVideo] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentVideo(prev => (prev + 1) % videos.length);
        }, 7000); // Change video every 7 seconds
        return () => clearInterval(interval);
    }, []);

    const handleLanguageSelect = (lang: Language) => {
        setIsModalOpen(false);
        navigate(`/menu?lang=${lang}`);
    };

    return (
        <div className="h-screen w-screen overflow-hidden text-white">
            <div className="absolute inset-0 z-0">
                {videos.map((video, index) => (
                    <video
                        key={video}
                        className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentVideo ? 'opacity-100' : 'opacity-0'}`}
                        src={video}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                ))}
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-between h-full p-8">
                <div className="w-full flex justify-center pt-10">
                    <img src="https://firebasestorage.googleapis.com/v0/b/eyam-shamieh.appspot.com/o/photos%2Flogo.png?alt=media&token=6a127608-22f2-494b-972c-55c3272e61a6" alt="Logo" className="w-48 h-48 md:w-56 md:h-56 rounded-full shadow-2xl animate-pulse-slow" />
                </div>

                <div className="flex flex-col items-center gap-6">
                    <div className="flex gap-4">
                        <SocialLink href="https://instagram.com" iconClass="fab fa-instagram" />
                        <SocialLink href="https://facebook.com" iconClass="fab fa-facebook" />
                        <SocialLink href="https://maps.google.com" iconClass="fas fa-map-marker-alt" />
                        <SocialLink href="https://tiktok.com" iconClass="fab fa-tiktok" />
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold text-lg py-4 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-pulse-slow"
                    >
                        <i className="fas fa-utensils mr-3"></i> Menu
                    </button>
                </div>
            </div>
            
            {isModalOpen && <LanguageModal onClose={() => setIsModalOpen(false)} onSelect={handleLanguageSelect} />}
        </div>
    );
};

export default LandingPage;
