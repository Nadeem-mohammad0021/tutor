'use client';

interface WeeklyReportProps {
    isOpen: boolean;
    onClose: () => void;
    onRetry?: () => void;
    stats: {
        fluency: number;
        vocabulary: number;
        mistakes: number;
        minutes: number;
        bestScore?: number;
    };
    rewardEmote?: {
        name: string;
        icon: string;
    };
}

const WeeklyReportModal = ({ isOpen, onClose, onRetry, stats, rewardEmote }: WeeklyReportProps) => {
    if (!isOpen) return null;

    const currentScore = Math.round((stats.fluency + stats.vocabulary) / 2);
    const bestScore = stats.bestScore || 0;
    const isNewBest = currentScore > bestScore;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative w-full max-w-md bg-[#1a1625] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">

                {/* Confetti / Celebration Header */}
                <div className="relative h-32 bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    <div className="text-center z-10">
                        <span className="text-5xl mb-2 block">{isNewBest ? '🏆' : '🎉'}</span>
                        <h2 className="text-white font-black text-2xl tracking-tight">
                            {isNewBest ? 'New Personal Best!' : 'Session Complete!'}
                        </h2>
                    </div>
                </div>

                <div className="p-8">
                    <div className="text-center mb-8">
                        <p className="text-gray-400 text-sm">You spoke for <strong className="text-white">{stats.minutes} minutes</strong> today.</p>
                        <p className="text-gray-400 text-sm">Score: <strong className="text-white">{currentScore}%</strong> {bestScore > 0 && <span>(Best: {bestScore}%)</span>}</p>
                    </div>

                    <div className="space-y-4">
                        {/* Fluency */}
                        <div>
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Fluency</span>
                                <span className="font-bold text-green-400">{stats.fluency}%</span>
                            </div>
                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500" style={{ width: `${stats.fluency}%` }}></div>
                            </div>
                        </div>

                        {/* Vocabulary */}
                        <div>
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Vocabulary</span>
                                <span className="font-bold text-blue-400">{stats.vocabulary}%</span>
                            </div>
                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500" style={{ width: `${stats.vocabulary}%` }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                            <span className="block text-2xl font-black text-white">{stats.mistakes}</span>
                            <span className="text-xs text-red-300">Mistakes Found</span>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                            <span className="block text-2xl font-black text-white">+150</span>
                            <span className="text-xs text-yellow-300">XP Earned</span>
                        </div>
                    </div>

                    {/* Reward Display */}
                    {rewardEmote && (
                        <div className="mt-6 p-6 rounded-[2rem] bg-gradient-to-br from-purple-500/20 to-indigo-600/20 border border-purple-500/30 animate-in zoom-in-95 duration-500 delay-300">
                            <div className="flex items-center gap-4">
                                <div className="size-14 rounded-2xl bg-white/10 flex items-center justify-center relative">
                                    <span className="material-symbols-outlined text-3xl text-purple-400">{rewardEmote.icon}</span>
                                    <div className="absolute -top-2 -right-2 size-6 rounded-full bg-green-500 flex items-center justify-center border-2 border-[#1a1625]">
                                        <span className="material-symbols-outlined text-white text-xs font-bold">check</span>
                                    </div>
                                </div>
                                <div className="text-left">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-purple-400 block mb-0.5">New Reward Unlocked!</span>
                                    <h3 className="text-lg font-bold text-white leading-tight">"{rewardEmote.name}" Emote</h3>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 flex gap-3">
                        <button
                            onClick={onRetry}
                            className="flex-1 bg-white/5 border border-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined text-sm">replay</span>
                            Retry
                        </button>
                        <button
                            onClick={onClose}
                            className="flex-[2] bg-white text-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeeklyReportModal;
