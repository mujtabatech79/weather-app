import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-pulse-slow text-white text-sm">Loading</div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;