
import React, { useState, useCallback } from 'react';
import { editImageWithGemini } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { PhotoIcon } from './components/icons/PhotoIcon';
import { fileToGenerativePart } from './utils/fileUtils';
import type { FilePart } from './types';

const App: React.FC = () => {
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setOriginalImageFile(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setEditedImageUrl(null);
    setError(null);
    setPrompt('');
  };

  const handleEdit = useCallback(async () => {
    if (!originalImageFile || !prompt) {
      setError('Please upload an image and provide an editing prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setEditedImageUrl(null);

    try {
      const imagePart: FilePart = await fileToGenerativePart(originalImageFile);
      const newImageBase64 = await editImageWithGemini(imagePart, prompt);
      const newImageUrl = `data:image/jpeg;base64,${newImageBase64}`;
      setEditedImageUrl(newImageUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImageFile, prompt]);

  const handleReset = () => {
    setOriginalImageFile(null);
    setOriginalImageUrl(null);
    setEditedImageUrl(null);
    setPrompt('');
    setIsLoading(false);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans p-4">
      <header className="w-full max-w-2xl mx-auto text-center py-6">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
          Gemini Photo Editor
        </h1>
        <p className="text-gray-400 mt-2">Edit your photos with the power of AI</p>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center w-full max-w-2xl mx-auto space-y-6 pb-24">
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative w-full text-center">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!originalImageUrl ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : !editedImageUrl && !isLoading ? (
          <div className="w-full bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-4 text-center">Your Photo</h2>
            <img src={originalImageUrl} alt="Original" className="max-h-[50vh] rounded-lg shadow-md mb-6" />
            <button
              onClick={() => { setOriginalImageUrl(null); setOriginalImageFile(null); }}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Choose a different photo
            </button>
          </div>
        ) : null}

        {(isLoading || editedImageUrl) && originalImageUrl && (
          <ResultDisplay
            originalImageUrl={originalImageUrl}
            editedImageUrl={editedImageUrl}
            onReset={handleReset}
          />
        )}
      </main>

      {originalImageUrl && !isLoading && (
         <footer className="fixed bottom-0 left-0 right-0 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700 p-4">
          <div className="max-w-2xl mx-auto flex items-center gap-4">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'add a futuristic helmet'"
              className="flex-grow bg-gray-800 border border-gray-600 rounded-full py-3 px-5 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              disabled={isLoading}
            />
            <button
              onClick={handleEdit}
              disabled={isLoading || !prompt.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-indigo-500/50"
            >
              <SparklesIcon />
              <span>Generate</span>
            </button>
          </div>
        </footer>
      )}

      {isLoading && (
         <div className="fixed bottom-0 left-0 right-0 p-4 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700">
             <div className="max-w-2xl mx-auto">
                <Loader />
             </div>
        </div>
      )}
    </div>
  );
};

export default App;
