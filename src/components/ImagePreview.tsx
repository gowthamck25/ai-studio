'use client';

import React from 'react';
import Image from 'next/image';

interface ImagePreviewProps {
  imageDataUrl: string;
  alt?: string;
  className?: string;
}

export const ImagePreview: React.FC<ImagePreviewProps> = React.memo(
  ({ imageDataUrl, alt = 'Image preview', className = '' }) => {
    return (
      <div className={`relative overflow-hidden rounded-lg ${className}`}>
        <Image
          src={imageDataUrl}
          alt={alt}
          width={400}
          height={300}
          className="w-full h-full object-cover"
          style={{ aspectRatio: '4/3' }}
          priority
        />
      </div>
    );
  }
);
