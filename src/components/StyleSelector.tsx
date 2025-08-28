'use client';

import React from 'react';
import { Style, STYLE_OPTIONS } from '@/types';

interface StyleSelectorProps {
  value: Style;
  onChange: (style: Style) => void;
  disabled?: boolean;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      <label
        htmlFor="style-select"
        className="block text-sm font-medium mb-2"
        style={{ color: '#454545' }}
      >
        Style
      </label>
      <select
        id="style-select"
        value={value}
        onChange={(e) => onChange(e.target.value as Style)}
        disabled={disabled}
        className={`
          block w-full text-black-700 rounded-md border border-gray-300 px-3 py-2 text-sm
          shadow-sm transition-colors bg-white
          focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
          disabled:bg-gray-50 disabled:text-black-500 disabled:cursor-not-allowed
        `}
        aria-describedby="style-description"
        style={{ color: '#454545' }}
      >
        {STYLE_OPTIONS.map((style) => (
          <option key={style} value={style} className="text-black-700">
            {style}
          </option>
        ))}
      </select>
      <p id="style-description" className="mt-1 text-xs text-gray-500">
        Choose the artistic style for your image transformation.
      </p>
    </div>
  );
};
