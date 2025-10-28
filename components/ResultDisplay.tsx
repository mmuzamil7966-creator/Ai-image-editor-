import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';

interface ResultDisplayProps {
  originalImageUrl: string;
  editedImageUrl: string | null;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImageUrl, editedImageUrl, onReset }) => {
  return (
    <div className="w-full flex flex-col items-center space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-400 mb-2">Original</h3>
          <img src={originalImageUrl} alt="Original" className="w-full h-auto object-contain rounded-lg shadow-lg" />
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-400 mb-2">Edited</h3>
          <div className="w-full aspect-square bg-gray-800 rounded-lg flex items-center justify-center relative group">
            {editedImageUrl ? (
              <>
                <img src={editedImageUrl} alt="Edited" className="w-full h-auto object-contain rounded-lg shadow-lg" />
                <a
                  href={editedImageUrl}
                  download="edited-image.jpg"
                  className="absolute top-2 right-2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:opacity-100"
                  aria-label="Download edited image"
                >
                  <DownloadIcon />
                </a>
              </>
            ) : (
                <div className="text-gray-500">Generating...</div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 mt-4">
        {editedImageUrl && (
            <a
                href={editedImageUrl}
                download="edited-image.jpg"
                className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-full flex items-center gap-2 transition-colors"
            >
                <DownloadIcon />
                <span>Download</span>
            </a>
        )}
        <button
          onClick={onReset}
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-full flex items-center gap-2 transition-colors"
        >
          <ArrowPathIcon />
          <span>Start Over</span>
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
