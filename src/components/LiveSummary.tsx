'use client';

import React from 'react';
import { ImagePreview } from './ImagePreview';
import { Style } from '@/types';

interface LiveSummaryProps {
  imageDataUrl?: string;
  prompt: string;
  style: Style;
}

export const LiveSummary: React.FC<LiveSummaryProps> = React.memo(
  ({ imageDataUrl, prompt, style }) => {
    const hasContent = imageDataUrl || prompt || style;

    if (!hasContent) {
      return (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
          <p className="text-gray-500 text-center">
            Upload an image and add a prompt to see your configuration
          </p>
        </div>
      );
    }

    return (
      <div className="border rounded-lg p-6 bg-white shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>

        <div className="space-y-4">
          {imageDataUrl && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Image</h4>
              <ImagePreview
                imageDataUrl={imageDataUrl}
                alt="Selected image for generation"
                className="w-full max-w-xs"
              />
            </div>
          )}

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-1">Style</h4>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {style}
            </span>
          </div>

          {prompt && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">Prompt</h4>
              <p className="text-sm text-gray-600 bg-gray-50 rounded-md p-3">
                {prompt}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }
);
