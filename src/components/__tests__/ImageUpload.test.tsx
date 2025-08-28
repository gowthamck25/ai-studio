import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ImageUpload } from '../ImageUpload';

// Mock the imageUtils module
jest.mock('../../utils/imageUtils', () => ({
  getImageDataUrl: jest.fn(),
}));

import { getImageDataUrl } from '../../utils/imageUtils';

describe('ImageUpload', () => {
  const mockOnImageSelect = jest.fn();
  const mockGetImageDataUrl = getImageDataUrl as jest.MockedFunction<
    typeof getImageDataUrl
  >;

  beforeEach(() => {
    mockOnImageSelect.mockClear();
    mockGetImageDataUrl.mockClear();
  });

  it('should render upload area', () => {
    render(<ImageUpload onImageSelect={mockOnImageSelect} />);

    expect(screen.getByText('Click to upload')).toBeInTheDocument();
    expect(screen.getByText('PNG, JPG up to 10MB')).toBeInTheDocument();
  });

  it('should be disabled when disabled prop is true', () => {
    render(<ImageUpload onImageSelect={mockOnImageSelect} disabled={true} />);

    const input = screen.getByLabelText('Upload image file');
    expect(input).toBeDisabled();
  });

  it('should handle file selection successfully', async () => {
    const mockDataUrl = 'data:image/jpeg;base64,test';
    mockGetImageDataUrl.mockResolvedValue(mockDataUrl);

    render(<ImageUpload onImageSelect={mockOnImageSelect} />);

    const file = new File(['test'], 'test.png', { type: 'image/png' });
    const input = screen.getByLabelText('Upload image file');

    await userEvent.upload(input, file);

    await waitFor(() => {
      expect(mockOnImageSelect).toHaveBeenCalledWith(mockDataUrl);
    });
  });

  it('should show error when file processing fails', async () => {
    const errorMessage = 'File too large';
    mockGetImageDataUrl.mockRejectedValue(new Error(errorMessage));

    render(<ImageUpload onImageSelect={mockOnImageSelect} />);

    const file = new File(['test'], 'test.png', { type: 'image/png' });
    const input = screen.getByLabelText('Upload image file');

    await userEvent.upload(input, file);

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('should show processing state while handling file', async () => {
    let resolvePromise: (value: string) => void;
    const promise = new Promise<string>((resolve) => {
      resolvePromise = resolve;
    });
    mockGetImageDataUrl.mockReturnValue(promise);

    render(<ImageUpload onImageSelect={mockOnImageSelect} />);

    const file = new File(['test'], 'test.png', { type: 'image/png' });
    const input = screen.getByLabelText('Upload image file');

    await userEvent.upload(input, file);

    expect(screen.getByText('Processing image...')).toBeInTheDocument();

    // Resolve the promise
    resolvePromise!('data:image/jpeg;base64,test');

    await waitFor(() => {
      expect(screen.queryByText('Processing image...')).not.toBeInTheDocument();
    });
  });
});
