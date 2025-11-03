
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
        <div
        className="w-16 h-16 border-4 border-orange-400 border-t-transparent border-solid rounded-full animate-spin"
        role="status"
        >
        </div>
        <p className="text-gray-600">Loading menu...</p>
    </div>
  );
};

export default Spinner;
