export interface Generation {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
}

export interface GenerationRequest {
  imageDataUrl: string;
  prompt: string;
  style: string;
}

export interface GenerationResponse {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
}

export interface ApiError {
  message: string;
}

export type Style = 'Editorial' | 'Streetwear' | 'Vintage';

export const STYLE_OPTIONS: Style[] = ['Editorial', 'Streetwear', 'Vintage'];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes
export const MAX_IMAGE_DIMENSION = 1920;
export const MAX_HISTORY_ITEMS = 5;
