
import React from 'react';

interface SubscriptionToggleProps {
  isSubscribed: boolean;
  setIsSubscribed: (isSubscribed: boolean) => void;
}

const SubscriptionToggle: React.FC<SubscriptionToggleProps> = ({ isSubscribed, setIsSubscribed }) => {
  return (
    <div className="absolute top-4 right-4 flex items-center space-x-2 text-sm text-gray-400">
      <span className="font-semibold text-yellow-400">Premium View:</span>
      <label htmlFor="subscription-toggle" className="flex items-center cursor-pointer">
        <div className="relative">
          <input 
            type="checkbox" 
            id="subscription-toggle" 
            className="sr-only" 
            checked={isSubscribed} 
            onChange={() => setIsSubscribed(!isSubscribed)} 
          />
          <div className="block bg-gray-600 w-10 h-6 rounded-full"></div>
          <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${isSubscribed ? 'transform translate-x-full bg-yellow-400' : ''}`}></div>
        </div>
      </label>
    </div>
  );
};

export default SubscriptionToggle;
