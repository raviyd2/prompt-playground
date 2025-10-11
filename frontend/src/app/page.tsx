'use client';

import { useState, useEffect } from 'react';
import { healthCheck, getModels, generateText } from './services/api';
import { GenerateRequest, GenerateResponse, ModelInfo } from './types/api';

export default function Home() {
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [prompt, setPrompt] = useState<string>('');
  const [response, setResponse] = useState<GenerateResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Check backend health
        const health = await healthCheck();
        
        // Fetch available models
        const modelsData = await getModels();
        setModels(modelsData.models);
        if (modelsData.models.length > 0) {
          setSelectedModel(modelsData.models[0].name);
        }
      } catch (err) {
        console.error('Failed to initialize app:', err);
        setError('Failed to connect to the backend. Please make sure the backend server is running.');
      }
    };

    initializeApp();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !selectedModel) return;

    setIsLoading(true);
    setError(null);
    setResponse(null);
    
    try {
      const request: GenerateRequest = {
        prompt,
        model: selectedModel,
        temperature: 0.7,
        max_tokens: 150,
        top_p: 0.9,
        stream: false
      };
      
      const result = await generateText(request);
      setResponse(result);
    } catch (err) {
      console.error('Failed to generate text:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">LLM Playground</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Input Section */}
        <div className="mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Model Selection */}
            <div>
              <label htmlFor="model" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Model
              </label>
              <select
                id="model"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={models.length === 0}
              >
                {models.map((model) => (
                  <option key={model.name} value={model.name}>
                    {model.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Prompt Input */}
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Prompt
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your prompt here..."
                disabled={isLoading}
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={isLoading || !prompt.trim() || !selectedModel}
                className={`w-full px-4 py-2 rounded-md font-medium text-white ${
                  isLoading || !prompt.trim() || !selectedModel
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                }`}
              >
                {isLoading ? 'Generating...' : 'Generate Response'}
              </button>
            </div>
          </form>
        </div>

        {/* Response Section */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Response</h2>
          
          {error && (
            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
              <p className="text-red-800 dark:text-red-200">{error}</p>
            </div>
          )}
          
          {isLoading && (
            <div className="flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mr-2"></div>
              <span className="text-gray-600 dark:text-gray-400">Generating response...</span>
            </div>
          )}
          
          {response && (
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 mb-4">
                {response.completion}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-2">
                <span>Model: {response.model}</span> • <span>Tokens: {response.tokens_used}</span>
              </div>
            </div>
          )}
          
          {!response && !isLoading && !error && (
            <div className="p-8 text-center bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">
                Enter a prompt and click "Generate Response" to see the AI output here.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}