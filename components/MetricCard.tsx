
import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon: Icon, color }) => (
  <div className="bg-gray-700/50 p-5 rounded-xl flex flex-col items-center justify-center shadow-lg transition duration-300 hover:scale-[1.02] border border-gray-600/50 hover:bg-gray-700">
    <Icon className={`w-8 h-8 mb-2 ${color}`} />
    <p className="text-sm font-semibold text-gray-400 uppercase text-center">{title}</p>
    <p className="text-2xl font-extrabold text-white mt-1 text-center">{value}</p>
  </div>
);

export default MetricCard;
