import React from 'react';

interface MatchScoreProps {
  score: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
}

const MatchScore: React.FC<MatchScoreProps> = ({ score, size = 'md' }) => {
  // Determine color based on score
  const getColor = () => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-gray-600';
  };

  // Determine background color based on score
  const getBgColor = () => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-blue-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-gray-100';
  };

  // Size classes
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-base',
    lg: 'w-20 h-20 text-xl'
  };

  return (
    <div className={`${sizeClasses[size]} ${getBgColor()} ${getColor()} rounded-full flex items-center justify-center font-bold`}>
      {score}%
    </div>
  );
};

export default MatchScore;