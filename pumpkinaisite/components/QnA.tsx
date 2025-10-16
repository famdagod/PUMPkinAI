import React from 'react';
import { GhostIcon } from './icons';

const qnaData = [
    { q: "Why is everyone poor after Halloween?", a: "Because they believed the pumpkin AI! 🎃" },
    { q: "What's a ghost's favorite crypto?", a: "Ether-eum, because it's spooky! 👻" },
    { q: "Is this financial advice?", a: "Absolutely not. This is pumpkinmancy. 🔮" }
];

const QnA: React.FC = () => {
    return (
        <section id="qna" className="py-20 px-4">
            <div className="container mx-auto max-w-4xl">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div>
                        <h3 className="font-luckiest-guy text-3xl md:text-4xl mb-6 text-center md:text-left">Meme Q&A</h3>
                        <div className="space-y-4">
                            {qnaData.map((item, index) => (
                                <div key={index} className="bg-purple-900/30 p-4 rounded-lg border border-purple-700">
                                    <p className="font-bold text-orange-400">Q: {item.q}</p>
                                    <p className="mt-1 text-gray-300">A: {item.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-gray-900/50 p-6 rounded-2xl border-2 border-orange-500 shadow-2xl shadow-orange-900/50 text-center">
                        <GhostIcon className="w-12 h-12 mx-auto text-orange-400"/>
                        <h4 className="font-luckiest-guy text-2xl mt-4 text-white">Bad AI Advice of the Day</h4>
                        <p className="mt-4 text-lg text-gray-300 italic">"If the chart looks like a haunted house, it's probably a good time to go all in. What could go wrong?"</p>
                        <p className="mt-2 text-sm text-gray-500">- AI Oracle</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QnA;