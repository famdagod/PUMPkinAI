import React from 'react';
import { TwitterIcon, TelegramIcon } from './icons';

const Header: React.FC = () => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        if (targetId) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <header className="py-6 px-4 md:px-8 sticky top-0 z-50 bg-[#1a0626]/50 backdrop-blur-md border-b border-purple-800/50">
            <div className="container mx-auto flex justify-between items-center">
                <a href="#top" onClick={handleNavClick} className="text-2xl font-luckiest-guy text-orange-400 hover:text-orange-300 transition-colors">
                    PumpkinAI
                </a>
                <nav className="hidden md:flex items-center gap-8 text-lg font-bold">
                    <a href="#oracle" onClick={handleNavClick} className="hover:text-orange-400 transition-colors">Oracle</a>
                    <a href="#qna" onClick={handleNavClick} className="hover:text-orange-400 transition-colors">QnA</a>
                    <a href="#contract" onClick={handleNavClick} className="hover:text-orange-400 transition-colors">Contract</a>
                </nav>
                <div className="flex items-center gap-4">
                    {/* TODO: Replace "#" with your actual Pump.fun link */}
                    <a href="https://pump.fun/coin/Ef1uniUCPwXqQYQb2TG4Ri1UTq9J9DzP2GTKPtNQpump" target="_blank" rel="noopener noreferrer" className="bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-all duration-300 neon-orange-glow text-sm">
                        Pump.fun
                    </a>
                    {/* TODO: Replace "#" with your actual Twitter link */}
                    <a href="https://x.com/i/communities/1978889182983356756" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <TwitterIcon className="w-6 h-6" />
                    </a>
                    {/* TODO: Replace "#" with your actual Telegram link */}
                    <a href="https://t.me/famdevelicious" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <TelegramIcon className="w-6 h-6" />
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;