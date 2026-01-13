'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';

const PrivacyPage = () => {
    const router = useRouter();
    const { theme } = useTheme();

    return (
        <div className="min-h-screen bg-[#0f0c15] text-white p-6 md:p-12">
            <div className="max-w-4xl mx-auto relative z-10">

                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => router.back()}
                        className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                    >
                        <span className="material-symbols-outlined text-gray-300">arrow_back</span>
                    </button>
                    <h1 className="text-3xl font-bold">Privacy & Data</h1>
                </div>

                <div className="space-y-8 text-gray-300 leading-relaxed">

                    <section className="bg-white/5 p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                        <h2 className="text-xl font-bold text-white mb-4">1. Data Collection</h2>
                        <p className="mb-4">
                            We collect minimal data necessary to provide you with a personalized language learning experience. This includes:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                            <li>Profile information (name, avatar preferences)</li>
                            <li>Learning progress (XP, levels completed, streak)</li>
                            <li>Voice recordings (temporarily processed for pronunciation feedback only)</li>
                        </ul>
                    </section>

                    <section className="bg-white/5 p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                        <h2 className="text-xl font-bold text-white mb-4">2. Voice Processing</h2>
                        <p>
                            Your voice inputs are processed in real-time to generate conversation responses and pronunciation scores.
                            We utilize secure, ephemeral processing where audio data is not permanently stored on our servers after the session ends.
                        </p>
                    </section>

                    <section className="bg-white/5 p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                        <h2 className="text-xl font-bold text-white mb-4">3. Data Security</h2>
                        <p>
                            We implement industry-standard security measures to protect your personal information. Your learning data is encrypted
                            both in transit and at rest. You have full control over your data and can request deletion at any time.
                        </p>
                    </section>

                    <section className="bg-white/5 p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                        <h2 className="text-xl font-bold text-white mb-4">4. Third-Party Services</h2>
                        <p>
                            We may use trusted third-party services for specific features like text-to-speech synthesis or advanced grammar analysis.
                            These partners adhere to strict data protection standards consistent with this policy.
                        </p>
                    </section>

                    <div className="text-center pt-8 text-sm text-gray-500">
                        <p>Last Updated: January 12, 2026</p>
                        <p>For any questions, contact support@stitch.ai</p>
                    </div>

                </div>
            </div>

            {/* Background Ambience */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full"></div>
            </div>
        </div>
    );
};

export default PrivacyPage;
