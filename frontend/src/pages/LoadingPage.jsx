import React from 'react';
import Loader from '../components/ui/Loader';

const LoadingPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader size="lg" />
        <p className="mt-4 text-gray-600">Loading AI Fitness Trainer...</p>
      </div>
    </div>
  );
};

export default LoadingPage;