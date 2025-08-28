import { MAX_FILE_SIZE, MAX_IMAGE_DIMENSION } from '@/types';

export const validateFile = (file: File): string | null => {
  if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
    return 'Please upload a PNG or JPG image.';
  }

  if (file.size > MAX_FILE_SIZE) {
    return `File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB.`;
  }

  return null;
};

export const resizeImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      const { width, height } = img;

      // Calculate new dimensions while maintaining aspect ratio
      let newWidth = width;
      let newHeight = height;

      if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
        const ratio = Math.min(
          MAX_IMAGE_DIMENSION / width,
          MAX_IMAGE_DIMENSION / height
        );
        newWidth = Math.floor(width * ratio);
        newHeight = Math.floor(height * ratio);
      }

      canvas.width = newWidth;
      canvas.height = newHeight;

      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }

      ctx.drawImage(img, 0, 0, newWidth, newHeight);

      // Convert to data URL with quality optimization
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      resolve(dataUrl);
    };

    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
};

export const getImageDataUrl = async (file: File): Promise<string> => {
  const validation = validateFile(file);
  if (validation) {
    throw new Error(validation);
  }

  const img = new Image();
  const imageUrl = URL.createObjectURL(file);

  return new Promise((resolve, reject) => {
    img.onload = async () => {
      URL.revokeObjectURL(imageUrl);

      try {
        const resizedDataUrl = await resizeImage(file);
        resolve(resizedDataUrl);
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error('Failed to load image'));
    };

    img.src = imageUrl;
  });
};
