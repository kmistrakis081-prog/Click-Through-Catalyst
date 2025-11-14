
import React, { useState, useCallback } from 'react';
import { analyzeHeadline } from './services/geminiService';
import { AuditResult } from './types';
import MetricCard from './components/MetricCard';
import ResultDisplay from './components/ResultDisplay';
import { MousePointerClick, Heart, Zap, Loader2, Feather } from './components/icons';
import SubscriptionToggle from './components/SubscriptionToggle';

const App: React.FC = () => {
    const [headline, setHeadline] = useState<string>('');
    const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

    const executeAudit = useCallback(async () => {
        if (!headline) {
            setError('Please enter a headline to analyze.');
            return;
        }

        setError(null);
        setLoading(true);
        setAuditResult(null);

        try {
            const result = await analyzeHeadline(headline);
            setAuditResult(result);
        } catch (e) {
            console.error("Audit Execution Error:", e);
            const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
            setError(`Analysis failed. Please try again. ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    }, [headline]);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 relative">
            <SubscriptionToggle isSubscribed={isSubscribed} setIsSubscribed={setIsSubscribed} />

            <header className="text-center mb-10">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-sky-500 flex items-center justify-center">
                    <MousePointerClick className="w-8 h-8 mr-3" />
                    Click-Through Catalyst
                </h1>
                <p className="text-gray-400 mt-2 text-lg">Your Zero-Friction Utility. Stop Guessing, Start Clicking.</p>
            </header>

            <main className="max-w-3xl mx-auto bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-700">
                
                <section id="input-area" className="mb-8">
                    <label htmlFor="headline-input" className="block text-xl font-bold mb-3 text-teal-400 flex items-center">
                        <Feather className="w-5 h-5 mr-2" />
                        Enter Your Headline or Subject Line
                    </label>
                    <div className="relative">
                        <input
                            id="headline-input"
                            type="text"
                            className="w-full p-4 pr-24 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-300 text-lg"
                            placeholder="e.g., How to fix your back pain without surgery"
                            value={headline}
                            onChange={(e) => setHeadline(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !loading && executeAudit()}
                            disabled={loading}
                            maxLength={150}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">{headline.length} / 150</span>
                    </div>
                </section>

                <section id="actions" className="mb-8">
                    <button
                        onClick={executeAudit}
                        disabled={loading || !headline}
                        className="w-full px-6 py-4 rounded-xl text-xl font-bold transition duration-300 transform flex items-center justify-center text-white
                                   bg-sky-600 hover:bg-sky-500 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:shadow-none
                                   active:scale-[0.98] shadow-lg shadow-sky-900/50"
                    >
                        {loading ? (
                            <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                        ) : (
                            <Zap className="w-6 h-6 mr-3" />
                        )}
                        {loading ? 'Analyzing...' : 'Catalyze My Headline'}
                    </button>
                    {error && <p className="mt-3 text-center text-red-400 font-medium">{error}</p>}
                </section>

                {loading && (
                    <div className="text-center py-8">
                        <Loader2 className="w-10 h-10 mx-auto animate-spin text-sky-400"/>
                        <p className="mt-4 text-gray-400">Checking digital gravity...</p>
                    </div>
                )}
                
                {auditResult && (
                    <section id="results" className="animate-fade-in">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-700 pt-6 mb-8">
                            <MetricCard 
                                title="Net Click Index (NCI)" 
                                value={`${auditResult.nciScore}%`} 
                                icon={Heart} 
                                color="text-teal-400" 
                            />
                            <MetricCard 
                                title="Instant Free Fix" 
                                value={`"${auditResult.coreFix}"`}
                                icon={Feather} 
                                color="text-yellow-400"
                            />
                        </div>
                        <ResultDisplay result={auditResult} isSubscribed={isSubscribed} />
                    </section>
                )}
            </main>

            <footer className="text-center mt-10 text-gray-600 text-sm">
                <p>Powered by Gemini. Built with React & Tailwind CSS.</p>
            </footer>
        </div>
    );
};

export default App;
