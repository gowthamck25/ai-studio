'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Generation, Style, STYLE_OPTIONS } from '@/types';
import { ApiService } from '@/utils/api';
import { getHistory, saveToHistory, clearHistory } from '@/utils/storage';
import { ImageUpload } from './ImageUpload';
import { PromptInput } from './PromptInput';
import { StyleSelector } from './StyleSelector';
import { LiveSummary } from './LiveSummary';
import { GenerateButton } from './GenerateButton';
import { History } from './History';
import { ImagePreview } from './ImagePreview';

export const AIStudio: React.FC = () => {
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [prompt, setPrompt] = useState<string>('');
  const [style, setStyle] = useState<Style>(STYLE_OPTIONS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<Generation | null>(null);
  const [history, setHistory] = useState<Generation[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const canGenerate = imageDataUrl && prompt.trim();

  const handleGenerate = useCallback(async () => {
    if (!canGenerate || isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const response = await ApiService.generateImage({
        imageDataUrl,
        prompt: prompt.trim(),
        style,
      });

      setGeneratedImage(response);
      saveToHistory(response);
      setHistory(getHistory());
    } catch (err) {
      if (err instanceof Error && err.message === 'Request aborted') {
        // User aborted the request, don't show error
        return;
      }

      const errorMessage =
        err instanceof Error ? err.message : 'Generation failed';
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  }, [canGenerate, isGenerating, imageDataUrl, prompt, style]);

  const handleAbort = useCallback(() => {
    ApiService.abort();
    setIsGenerating(false);
  }, []);

  const handleHistoryItemClick = useCallback((generation: Generation) => {
    // Note: We can't restore the original uploaded image since we only store the generated result
    // But we can restore the prompt and style
    setPrompt(generation.prompt);
    setStyle(generation.style as Style);
    setGeneratedImage(generation);
    setError(null);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  const handleNewGeneration = useCallback(() => {
    setGeneratedImage(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Studio</h1>
          <p className="text-lg text-gray-600">
            Transform your images with AI-powered creativity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Input Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Result Display */}
            {generatedImage && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Generated Result
                  </h2>
                  <button
                    type="button"
                    onClick={handleNewGeneration}
                    className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    New Generation
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Generated Image
                    </h3>
                    <ImagePreview
                      imageDataUrl={generatedImage.imageUrl}
                      alt="Generated result"
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-1">
                        Style
                      </h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {generatedImage.style}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-1">
                        Prompt
                      </h3>
                      <p className="text-sm text-gray-600 bg-gray-50 rounded-md p-3">
                        {generatedImage.prompt}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-1">
                        Generated
                      </h3>
                      <p className="text-sm text-gray-500">
                        {new Date(generatedImage.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Input Form */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Create New Generation
              </h2>

              <div className="space-y-6">
                <ImageUpload
                  onImageSelect={setImageDataUrl}
                  disabled={isGenerating}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PromptInput
                    value={prompt}
                    onChange={setPrompt}
                    disabled={isGenerating}
                  />

                  <StyleSelector
                    value={style}
                    onChange={setStyle}
                    disabled={isGenerating}
                  />
                </div>

                {error && (
                  <div className="rounded-md bg-red-50 p-4" role="alert">
                    <div className="text-sm text-red-700">{error}</div>
                  </div>
                )}

                <GenerateButton
                  onClick={handleGenerate}
                  isLoading={isGenerating}
                  disabled={!canGenerate}
                  onAbort={handleAbort}
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LiveSummary
              imageDataUrl={imageDataUrl}
              prompt={prompt}
              style={style}
            />

            <History
              history={history}
              onItemClick={handleHistoryItemClick}
              onClear={handleClearHistory}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
