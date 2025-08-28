'use client';

import React from 'react';
import { Generation } from '@/types';
import { ImagePreview } from './ImagePreview';

interface HistoryProps {
  history: Generation[];
  onItemClick: (generation: Generation) => void;
  onClear?: () => void;
}

export const History: React.FC<HistoryProps> = ({
  history,
  onItemClick,
  onClear,
}) => {
  if (history.length === 0) {
    return (
      <div className="border rounded-lg p-6 bg-gray-50">
        <h3 className="text-lg font-medium text-gray-900 mb-2">History</h3>
        <p className="text-gray-500 text-center">
          Your recent generations will appear here
        </p>
      </div>
    );
  }

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="border rounded-lg p-6 bg-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">History</h3>
        {onClear && history.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Clear history"
          >
            Clear
          </button>
        )}
      </div>

      <div className="space-y-3">
        {history.map((generation, index) => (
          <button
            key={generation.id}
            type="button"
            onClick={() => onItemClick(generation)}
            className={`
              w-full text-left p-3 rounded-lg border transition-all
              hover:border-blue-300 hover:shadow-sm focus:outline-none
              focus:ring-2 focus:ring-blue-500 focus:border-transparent
              ${index === 0 ? 'border-blue-200 bg-blue-50' : 'border-gray-200'}
            `}
            aria-label={`Load generation: ${generation.prompt}`}
          >
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <ImagePreview
                  imageDataUrl={generation.imageUrl}
                  alt={`Generated image: ${generation.prompt}`}
                  className="w-16 h-12"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {generation.style}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(generation.createdAt)}
                  </span>
                </div>

                <p className="text-sm text-gray-900 line-clamp-2">
                  {generation.prompt}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
