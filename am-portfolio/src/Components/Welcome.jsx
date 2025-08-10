import React from 'react';

function Welcome() {
  return (
    <div className="h-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-center 
                    bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                    shadow-lg text-center sm:text-left">
      <p className="text-white text-base sm:text-lg font-semibold animate-pulse drop-shadow-md">
        Welcome my World!! 
        <a 
          href="https://www.linkedin.com/in/atanu-mandal1804/" 
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 underline font-light hover:text-yellow-300 transition-all duration-300"
        >
          connect with me
        </a>
      </p>
    </div>
  );
}

export default Welcome;
