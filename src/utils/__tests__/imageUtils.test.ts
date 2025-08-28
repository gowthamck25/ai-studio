import { validateFile } from '../imageUtils';
import { MAX_FILE_SIZE } from '@/types';

describe('imageUtils', () => {
  describe('validateFile', () => {
    it('should accept valid PNG files', () => {
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      Object.defineProperty(file, 'size', { value: 1024 * 1024 }); // 1MB

      const result = validateFile(file);
      expect(result).toBeNull();
    });

    it('should accept valid JPG files', () => {
      const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      Object.defineProperty(file, 'size', { value: 1024 * 1024 }); // 1MB

      const result = validateFile(file);
      expect(result).toBeNull();
    });

    it('should reject files that are too large', () => {
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      Object.defineProperty(file, 'size', { value: MAX_FILE_SIZE + 1 });

      const result = validateFile(file);
      expect(result).toContain('File size must be less than');
    });

    it('should reject unsupported file types', () => {
      const file = new File(['test'], 'test.gif', { type: 'image/gif' });
      Object.defineProperty(file, 'size', { value: 1024 * 1024 }); // 1MB

      const result = validateFile(file);
      expect(result).toBe('Please upload a PNG or JPG image.');
    });
  });
});
