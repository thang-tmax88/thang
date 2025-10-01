/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface PromptInputProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

/**
 * A component that provides a text area for prompt input and a button to trigger video generation.
 */
export const PromptInput: React.FC<PromptInputProps> = ({
  prompt,
  onPromptChange,
  onGenerate,
  isGenerating,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (prompt.trim() && !isGenerating) {
        onGenerate();
      }
    }
  };

  return (
    <div className="mb-8 p-6 bg-gray-800/50 rounded-lg shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
        Create Your Own Video
      </h2>
      <p className="text-gray-400 mb-4">
        Enter a detailed prompt to generate a new video with AI.
      </p>
      <div className="relative">
        <textarea
          className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 pr-10 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow duration-200 resize-none"
          rows={4}
          placeholder="e.g., A neon hologram of a cat driving at top speed in a futuristic city"
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Enter a prompt to generate a new video"
          disabled={isGenerating}
        />
      </div>
      <div className="flex justify-between items-center mt-4">
        <p className="text-xs text-gray-500">
          Press{' '}
          <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">
            Cmd/Ctrl
          </kbd>{' '}
          +{' '}
          <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">
            Enter
          </kbd>{' '}
          to generate.
        </p>
        <button
          onClick={onGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="px-6 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px]">
          {isGenerating ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating...</span>
            </>
          ) : (
            'Generate Video'
          )}
        </button>
      </div>
    </div>
  );
};
