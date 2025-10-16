import React, { useState, useEffect, useRef } from 'react';

const PARTICLE_COUNT = 50;
const COLORS = ['#FF9000', '#a855f7', '#4ade80']; // Orange, Purple, Green

const ParticleBackground: React.FC = () => {
    const [particles, setParticles] = useState<React.CSSProperties[]>([]);

    useEffect(() => {
        const newParticles = Array.from({ length: PARTICLE_COUNT }).map(() => {
            const size = `${Math.floor(Math.random() * 3) + 2}px`;
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            return {
                left: `${Math.random() * 100}%`,
                width: size,
                height: size,
                backgroundColor: color,
                boxShadow: `0 0 8px ${color}`,
                borderRadius: '50%',
                animationDuration: `${Math.random() * 10 + 8}s`,
                animationDelay: `${Math.random() * 8}s`,
            };
        });
        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10" aria-hidden="true">
            {particles.map((style, index) => (
                <div 
                    key={index} 
                    className="absolute bottom-0" 
                    style={{
                        ...style,
                        animationName: 'floatUp',
                        animationTimingFunction: 'linear',
                        animationIterationCount: 'infinite',
                    }} 
                />
            ))}
        </div>
    );
};


const Pumpkin: React.FC<{ eyeTransform: string, isSummoning: boolean }> = ({ eyeTransform, isSummoning }) => {
    const [isHovering, setIsHovering] = useState(false);

    return (
        <div 
            className={`relative w-64 h-64 md:w-80 md:h-80 cursor-pointer ${isSummoning ? 'summoning-glow' : ''}`}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            aria-label="An interactive pumpkin illustration. Hover to see it smile."
            role="img"
        >
            <svg viewBox="0 0 200 200" className="w-full h-full" style={{filter: 'drop-shadow(0 0 15px rgba(255,144,0,0.7))'}}>
                <defs>
                    <radialGradient id="pumpkin-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                        <stop offset="0%" style={{stopColor: '#ffc800'}} />
                        <stop offset="80%" style={{stopColor: '#ff8c00'}} />
                        <stop offset="100%" style={{stopColor: '#e05a00'}} />
                    </radialGradient>
                    <linearGradient id="mouth-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#A34200" />
                        <stop offset="50%" stopColor="#FFD700" />
                        <stop offset="100%" stopColor="#FFD700" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Main Pumpkin Body */}
                <path d="M100 25 C 40 25, 10 70, 10 120 C 10 170, 40 195, 100 195 C 160 195, 190 170, 190 120 C 190 70, 160 25, 100 25 Z" fill="url(#pumpkin-gradient)"/>
                
                {/* Shading Lines */}
                <path d="M 100,25 C 130,70 135,160 100,195" fill="none" stroke="#d35400" strokeWidth="4" opacity="0.6"/>
                <path d="M 100,25 C 70,70 65,160 100,195" fill="none" stroke="#d35400" strokeWidth="4" opacity="0.6"/>
                <path d="M 100,25 C 150,80 160,150 100,195" fill="none" stroke="#d35400" strokeWidth="3" opacity="0.4"/>
                <path d="M 100,25 C 50,80 40,150 100,195" fill="none" stroke="#d35400" strokeWidth="3" opacity="0.4"/>

                {/* Stem */}
                <path d="M 90,26 C 85,10 115,10 110,26 C 112,28 88,28 90,26" fill="#006400" />
                <path d="M 95,25 C 94,18 106,18 105,25" fill="#008000" />

                <g style={{ transition: 'transform 0.1s ease-out' }} transform={eyeTransform}>
                    {/* Normal Face */}
                    <g className="transition-opacity duration-300 ease-in-out" style={{ opacity: isHovering ? 0 : 1, filter: 'url(#glow)' }}>
                        <ellipse cx="70" cy="95" rx="15" ry="18" fill="#FFD700" transform="rotate(-10 70 95)"/>
                        <ellipse cx="130" cy="95" rx="15" ry="18" fill="#FFD700" transform="rotate(10 130 95)"/>
                        <path d="M100 125 L90 110 L110 110 Z" fill="#FFD700"/>
                        <path d="M70 140 Q 100 155 130 140 Q 120 165 80 165 Z" fill="url(#mouth-gradient)"/>
                    </g>
                    {/* Hover Face (Grin) */}
                    <g className="transition-opacity duration-300 ease-in-out" style={{ opacity: isHovering ? 1 : 0, filter: 'url(#glow)' }}>
                         {/* Angry Eyes */}
                        <path d="M60 85 C 70 80, 80 80, 90 85 C 85 95, 65 95, 60 85 Z" fill="#FFD700" transform="rotate(-10 75 90)" />
                        <path d="M110 85 C 120 80, 130 80, 140 85 C 135 95, 115 95, 110 85 Z" fill="#FFD700" transform="rotate(10 125 90)" />
                        
                        <path d="M100 125 L90 110 L110 110 Z" fill="#FFD700"/>
                        {/* Wider Grin */}
                         <path d="M55 140 C 60 160, 80 170, 100 170 C 120 170, 140 160, 145 140 L 135 142 C 130 155, 115 160, 100 160 C 85 160, 70 155, 65 142 Z" fill="url(#mouth-gradient)" />
                         {/* Teeth */}
                         <path d="M70,142 V152 L80,147 Z M90,145 V162 L100,160 V145 Z M110,145 V162 L120,147 Z M130,142 V152 L140,145 Z" fill="#ff8c00" />
                    </g>
                </g>
            </svg>
        </div>
    );
};


const Hero: React.FC = () => {
    const [eyeTransform, setEyeTransform] = useState('');
    const [oracleResponse, setOracleResponse] = useState<string | null>(null);
    const [isSummoning, setIsSummoning] = useState(false);
    const [responseId, setResponseId] = useState(0); // For re-triggering animation
    const heroRef = useRef<HTMLDivElement>(null);
    
    const spookyAnswers = [
        "The AI pumpkin sees a green candle… but the future is foggy.",
        "Your SOL will be blessed if you hodl… or maybe not.",
        "Oracle says: WAGMI… but maybe not this week.",
        "Today’s luck: Your pumpkin is bullish, your wallet probably isn’t.",
        "Ask again after eating pumpkin pie."
    ];

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (!heroRef.current) return;

            const { clientX, clientY } = event;
            const { left, top, width, height } = heroRef.current.getBoundingClientRect();
            
            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const deltaX = clientX - centerX;
            const deltaY = clientY - centerY;

            const moveX = (deltaX / (width / 2)) * 6;
            const moveY = (deltaY / (height / 2)) * 4;
            
            setEyeTransform(`translate(${moveX}, ${moveY})`);
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);
    
    const handleSummon = () => {
        if (isSummoning) return;
        
        setIsSummoning(true);
        const randomIndex = Math.floor(Math.random() * spookyAnswers.length);
        setOracleResponse(spookyAnswers[randomIndex]);
        setResponseId(id => id + 1); // Increment key to force re-render and re-animate

        setTimeout(() => {
            setIsSummoning(false);
        }, 1000); // Animation duration 1s
    };

    return (
        <section ref={heroRef} id="top" className="container mx-auto text-center py-20 md:py-32 px-4 relative overflow-hidden">
            <ParticleBackground />
            <div className="flex flex-col items-center relative z-10">
                <Pumpkin eyeTransform={eyeTransform} isSummoning={isSummoning} />
                <h1 className="font-luckiest-guy text-4xl md:text-6xl lg:text-7xl mt-8 text-neon-orange">
                    AI, Memes & Pumpkins.
                </h1>
                <h2 className="font-luckiest-guy text-4xl md:text-6xl lg:text-7xl">
                    The rest is mystery.
                </h2>
                <p className="max-w-2xl mx-auto mt-6 text-lg md:text-xl text-gray-300">
                    A meme coin for crypto weirdos, pumpkin enjoyers & those with too much IQ!
                </p>
                <button 
                    onClick={handleSummon}
                    disabled={isSummoning}
                    className="mt-10 bg-orange-500 text-white font-bold py-3 px-8 rounded-lg text-xl hover:scale-105 transition-all duration-300 neon-orange-glow disabled:opacity-70 disabled:cursor-wait disabled:scale-100"
                >
                    Summon the Oracle
                </button>
                
                {oracleResponse && (
                    <div key={responseId} className="mt-8 bg-black/30 border border-purple-600 p-6 rounded-xl max-w-lg mx-auto animate-fade-in relative shadow-lg shadow-purple-900/50">
                        {/* Speech bubble arrow */}
                        <div className="absolute -top-[9px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-purple-600"></div>
                        <p className="text-xl italic text-orange-300">"{oracleResponse}"</p>
                        <p className="mt-4 text-xs text-gray-500">- PumpkinAI Oracle (not financial advice)</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Hero;