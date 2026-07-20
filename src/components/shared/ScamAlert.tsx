"use client";

import { useState } from "react";

const ScamAlert = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed max-md:w-[90%] left-1/2 max-md:-translate-x-1/2 bottom-16 md:bottom-6 md:left-6 z-50 bg-white border border-cc-secondary px-4 py-3 rounded-lg shadow-lg md:max-w-sm">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-3">
          <strong className="font-bold text-cc-secondary">
            Alert: Scam Warning
          </strong>
          <p className="text-sm mt-1">
            Beware of fraudulent calls and messages offering paid remote work
            for online reviews. These are not from SEVEN VERSE Solutions. Ignore
            unless verified by an email from &ldquo;@sevenverse.in&rdquo;. Stay
            vigilant!
          </p>
          <p className="font-semibold">SEVEN VERSE Team</p>
        </div>
        <button
          onClick={handleDismiss}
          className="text-cc-secondary focus:outline-none text-xl leading-none"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default ScamAlert;
