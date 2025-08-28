'use client';

import React from 'react';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
  onAbort?: () => void;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({
  onClick,
  isLoading,
  disabled = false,
  onAbort,
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={isLoading ? onAbort : onClick}
        disabled={isDisabled && !isLoading}
        className={`
          flex items-center justify-center px-6 py-3 rounded-md text-sm font-medium
          transition-all duration-200 min-w-[120px]
          ${
            isLoading
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : isDisabled
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'
          }
          focus:outline-none focus:ring-2 focus:ring-offset-2 
          ${isLoading ? 'focus:ring-red-500' : 'focus:ring-blue-500'}
        `}
        aria-describedby="generate-button-description"
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Abort
          </>
        ) : (
          'Generate'
        )}
      </button>

      <p id="generate-button-description" className="text-xs text-gray-500">
        {isLoading
          ? 'Click to cancel the current generation'
          : isDisabled
            ? 'Upload an image and add a prompt to generate'
            : 'Start generating your AI image'}
      </p>
    </div>
  );
};
