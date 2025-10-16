import React from 'react';
import { TwitterIcon, TelegramIcon } from './icons';

const Footer: React.FC = () => {
    return (
        <footer className="py-12 px-4 bg-black/30 mt-20">
            <div className="container mx-auto text-center text-gray-400">
                <div className="max-w-2xl mx-auto">
                    <h4 className="font-luckiest-guy text-2xl text-orange-400">PumpkinAI</h4>
                    <p className="mt-4 italic">"No roadmap, no promises. Just memes, AI and pumpkin juice."</p>
                    <div className="flex justify-center items-center gap-6 mt-6">
                         {/* TODO: Replace "#" with your actual Pump.fun link */}
                         <a href="https://pump.fun/coin/Ef1uniUCPwXqQYQb2TG4Ri1UTq9J9DzP2GTKPtNQpump" target="_blank" rel="noopener noreferrer" className="bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-all duration-300 neon-orange-glow text-sm">
                            Pump.fun
                        </a>
                        {/* TODO: Replace "#" with your actual Twitter link */}
                        <a href="https://x.com/i/communities/1978889182983356756" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <TwitterIcon className="w-8 h-8" />
                        </a>
                        {/* TODO: Replace "#" with your actual Telegram link */}
                        <a href="https://t.me/famdevelicious" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <TelegramIcon className="w-8 h-8" />
                        </a>
                    </div>
                </div>

                <div className="mt-10 pt-8 border-t border-purple-800/50 max-w-lg mx-auto text-sm space-y-2">
                    <p><span className="font-bold text-gray-300">Q: Who runs this?</span> A: The Spooky Oracle.</p>
                    <p><span className="font-bold text-gray-300">Q: Will dev return?</span> A: Maybe with another meme.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
