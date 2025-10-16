import React, { useState } from 'react';
import { CopyIcon } from './icons';

const CONTRACT_ADDRESS = "Ef1uniUCPwXqQYQb2TG4Ri1UTq9J9DzP2GTKPtNQpump";

const Contract: React.FC = () => {
    const [copyText, setCopyText] = useState('Copy');

    const handleCopy = () => {
        navigator.clipboard.writeText(CONTRACT_ADDRESS);
        setCopyText('Copied!');
        setTimeout(() => {
            setCopyText('Copy');
        }, 2000);
    };

    return (
        <section id="contract" className="py-20 px-4 bg-black/20">
            <div className="container mx-auto text-center max-w-4xl">
                <h2 className="font-luckiest-guy text-4xl md:text-5xl text-neon-orange">
                    Official Contract Address
                </h2>
                <p className="mt-4 text-lg text-gray-400">
                    This is the one and only official contract for PumpkinAI. Always verify before you buy!
                </p>
                <div className="mt-8 bg-gray-900/50 p-6 rounded-2xl border-2 border-purple-700 shadow-2xl shadow-purple-900/50 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="font-mono text-sm md:text-lg text-orange-300 break-all text-left">
                        {CONTRACT_ADDRESS}
                    </div>
                    <button 
                        onClick={handleCopy}
                        className="w-full md:w-auto flex-shrink-0 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                        aria-label="Copy contract address"
                    >
                        <CopyIcon className="w-5 h-5" />
                        {copyText}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Contract;