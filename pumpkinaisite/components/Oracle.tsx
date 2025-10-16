import React, { useState } from 'react';
import { askOracle } from '../services/geminiService';
import { LoadingSpinner } from './icons';

const Oracle: React.FC = () => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAsk = async () => {
        if (!question.trim()) {
            setError('The Oracle needs a question to ponder!');
            return;
        }
        setIsLoading(true);
        setError('');
        setAnswer('');
        try {
            const oracleResponse = await askOracle(question);
            setAnswer(oracleResponse);
        } catch (err) {
            setError('The connection to the spirit world is weak. Try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="oracle" className="py-20 px-4 bg-black/20">
            <div className="container mx-auto text-center max-w-3xl">
                <h2 className="font-luckiest-guy text-4xl md:text-5xl text-neon-orange">
                    Ask the Oracle anything!
                </h2>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => {
                            setQuestion(e.target.value);
                            if (error) setError('');
                        }}
                        onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleAsk()}
                        placeholder="Will this pumpkin reach the moon?"
                        className="w-full sm:w-2/3 bg-gray-800/50 border-2 border-purple-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                        disabled={isLoading}
                        aria-label="Ask the Oracle a question"
                    />
                    <button
                        onClick={handleAsk}
                        disabled={isLoading || !question.trim()}
                        className="w-full sm:w-auto bg-orange-500 text-white font-bold py-3 px-8 rounded-lg text-xl hover:scale-105 transition-all duration-300 neon-orange-glow disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                           <>
                            <LoadingSpinner className="w-6 h-6" /> Pondering...
                           </>
                        ) : (
                           "🔮 ASK"
                        )}
                    </button>
                </div>
                {error && <p className="text-red-400 mt-4">{error}</p>}
                
                <div className="mt-10 min-h-[150px] bg-gray-900/50 p-8 rounded-2xl border-2 border-purple-700 shadow-2xl shadow-purple-900/50 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-radial from-purple-900/30 to-transparent opacity-50"></div>
                    {isLoading ? (
                        <div className="text-gray-400 italic">The Oracle is gazing into the crypto-ball...</div>
                    ) : answer ? (
                        <p className="text-xl md:text-2xl font-medium text-orange-300 z-10 animate-fade-in">{answer}</p>
                    ) : (
                        <p className="text-gray-500 z-10">Your destiny awaits...</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Oracle;