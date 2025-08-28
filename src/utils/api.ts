import { GenerationRequest, GenerationResponse, ApiError } from '@/types';

// Mock API configuration
const API_DELAY = 1500; // 1.5 seconds
const ERROR_RATE = 0.2; // 20% error rate
const MAX_RETRIES = 3;
const BASE_BACKOFF_DELAY = 1000; // 1 second

export class ApiService {
  private static abortController: AbortController | null = null;
  private static requestCache = new Map<string, Promise<GenerationResponse>>();

  // Performance optimization: Cache recent requests to avoid duplicate API calls

  static async generateImage(
    request: GenerationRequest,
    retryCount = 0
  ): Promise<GenerationResponse> {
    // Create cache key for deduplication
    const cacheKey = `${request.imageDataUrl.slice(0, 100)}-${request.prompt}-${request.style}`;

    // Return cached request if exists
    if (ApiService.requestCache.has(cacheKey)) {
      return ApiService.requestCache.get(cacheKey)!;
    }

    // Create new abort controller for this request
    ApiService.abortController = new AbortController();
    const { signal } = ApiService.abortController;

    try {
      // Simulate API delay
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, API_DELAY);

        signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new Error('Request aborted'));
        });
      });

      // Check if request was aborted
      if (signal.aborted) {
        throw new Error('Request aborted');
      }

      // Simulate error rate
      if (Math.random() < ERROR_RATE) {
        throw new Error('Model overloaded');
      }

      // Generate mock response
      const response: GenerationResponse = {
        id: `gen_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        imageUrl: ApiService.generateMockImageUrl(request.style),
        prompt: request.prompt,
        style: request.style,
        createdAt: new Date().toISOString(),
      };

      // Cache the successful response briefly
      const cachePromise = Promise.resolve(response);
      ApiService.requestCache.set(cacheKey, cachePromise);
      setTimeout(() => ApiService.requestCache.delete(cacheKey), 5000);

      return response;
    } catch (error) {
      if (error instanceof Error && error.message === 'Request aborted') {
        throw error;
      }

      // Handle retry logic with exponential backoff
      if (retryCount < MAX_RETRIES - 1) {
        const backoffDelay = BASE_BACKOFF_DELAY * Math.pow(2, retryCount);

        console.log(
          `API call failed, retrying in ${backoffDelay}ms (attempt ${retryCount + 1}/${MAX_RETRIES})`
        );

        // Wait for backoff delay
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(resolve, backoffDelay);

          signal.addEventListener('abort', () => {
            clearTimeout(timeout);
            reject(new Error('Request aborted'));
          });
        });

        // Check if request was aborted during backoff
        if (signal.aborted) {
          throw new Error('Request aborted');
        }

        return ApiService.generateImage(request, retryCount + 1);
      }

      // Max retries reached, throw the error
      const apiError: ApiError = {
        message: error instanceof Error ? error.message : 'Model overloaded',
      };
      throw apiError;
    }
  }

  static abort(): void {
    if (ApiService.abortController) {
      ApiService.abortController.abort();
      ApiService.abortController = null;
    }
  }

  private static generateMockImageUrl(style: string): string {
    // Generate different placeholder images based on style
    const styleSeeds = {
      Editorial: 1,
      Streetwear: 2,
      Vintage: 3,
    };

    const seed = styleSeeds[style as keyof typeof styleSeeds] || 1;
    const randomId = Math.floor(Math.random() * 1000) + seed * 100;

    // Using picsum.photos for realistic placeholder images
    return `https://picsum.photos/seed/${randomId}/800/600`;
  }
}
