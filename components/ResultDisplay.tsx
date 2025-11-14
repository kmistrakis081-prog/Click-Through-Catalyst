
import React from 'react';
import { AuditResult } from '../types';
import { Lock, DollarSign } from './icons';

interface ResultDisplayProps {
  result: AuditResult;
  isSubscribed: boolean;
}

const ResultSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-lg font-bold text-sky-400 mb-2">{title}</h3>
    <div className="text-gray-300 space-y-1">{children}</div>
  </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isSubscribed }) => {
  const freeContent = (
    <>
      <ResultSection title="Your Current Headline">
        <p className="p-3 bg-gray-800 rounded-md font-mono text-gray-400">"{result.originalHeadline}"</p>
      </ResultSection>
      <ResultSection title="The Single Biggest Win (Your Free Fix)">
        <p className="p-3 bg-green-900/40 border border-green-500/30 rounded-md font-semibold text-green-300">
          <span className="font-bold text-white">Core Fix:</span> {result.coreFix}
        </p>
      </ResultSection>
      <ResultSection title="Why It Works">
        <p>{result.fixRationale}</p>
      </ResultSection>
    </>
  );

  const premiumContent = (
    <>
      <h2 className="text-xl font-bold text-teal-300 mt-8 mb-4 border-t border-gray-700 pt-6">Optimized Alternatives (Premium)</h2>
      <ResultSection title="Alternative 1 (The Urgency Push)">
        <p className="p-3 bg-yellow-900/30 border border-yellow-500/30 rounded-md font-semibold text-yellow-300">"{result.alternativeUrgency}"</p>
      </ResultSection>
      <ResultSection title="Alternative 2 (The Curiosity Gap)">
        <p className="p-3 bg-purple-900/30 border border-purple-500/30 rounded-md font-semibold text-purple-300">"{result.alternativeCuriosity}"</p>
      </ResultSection>
    </>
  );

  const paywall = (
    <div className="relative mt-6 border-t border-gray-700 pt-4">
      <div className="absolute inset-0 bg-gray-900/90 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center p-8 text-center z-10">
        <Lock className="w-10 h-10 text-yellow-400 mb-4" />
        <p className="text-2xl font-bold text-white mb-2">Subscription Required!</p>
        <p className="text-gray-300 mb-4">Unlock high-converting alternatives for only $4.99/month.</p>
        <button className="flex items-center justify-center px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-full hover:bg-yellow-400 transition transform hover:scale-105 shadow-xl">
          <DollarSign className="w-5 h-5 mr-2" />
          Upgrade Now
        </button>
      </div>
      <div className="filter blur-sm pointer-events-none opacity-50">
        {premiumContent}
      </div>
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-teal-300 mb-4">Your Instant Click Analysis</h2>
      <div className="bg-gray-900/70 p-6 rounded-xl border border-gray-700 shadow-inner">
        {freeContent}
        {isSubscribed ? premiumContent : paywall}
      </div>
    </div>
  );
};

export default ResultDisplay;
