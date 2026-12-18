import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSiteInfo } from '../hooks/useSiteInfo';
import { isMockPk } from '../config/mockPk';

interface RerunButtonProps {
  isQueued: boolean;
  setIsQueued: (value: boolean) => void;
  message: string | null;
  setMessage: (value: string | null) => void;
}

const RerunButton: React.FC<RerunButtonProps> = ({ 
  isQueued, 
  setIsQueued, 
  message, 
  setMessage 
}) => {
  const { pk } = useParams();
  const siteInfo = useSiteInfo();
  const [isLoading, setIsLoading] = useState(false);

  const handleRerun = async () => {
    if (!pk || !siteInfo) {
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      // Prepare the JSON data with UUID and WSO ID
      const jsonData = {
        uuid: pk,
        wsoid: siteInfo.workingsiteid || '',
        timestamp: new Date().toISOString(),
        source: 'frontend'
      };

      // Use WSO ID for filename, fallback to UUID if no WSO
      // When refreshing the blobUrl make sure to update the blob-fileaddress also
      const filename = (siteInfo.workingsiteid || pk) + '.json';
      const blobUrl = `https://hdcfharveststd01.blob.core.windows.net/updatedynamiskstakkekort/${filename}?sv=2023-01-03&spr=https%2Chttp&st=2025-09-03T15%3A10%3A39Z&se=2027-01-01T15%3A10%3A00Z&sr=c&sp=acw&sig=Nja9lfRqdmXgjnLMqdMXXxHeHrfQX6LiNgL3tmuvmp8%3D`;

      await fetch(blobUrl, {
        method: 'PUT',
        headers: {
          'x-ms-blob-type': 'BlockBlob',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(jsonData)
      });

      // Set state via props
      setIsQueued(true);
      setIsLoading(false);
    } catch (error) {
      console.error('Error uploading to blob:', error);
      setIsQueued(true);
      setIsLoading(false);
    }
  };  

  if (!siteInfo) {
    return null;
  }

  if (isMockPk(pk)) {
    return (
      <div className="px-4 py-3 border-t border-gray-200">
        <p className="text-xs text-center text-gray-500">
          Mock-kort: dataopdatering er slået fra
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 py-3 border-t border-gray-200">
      <button
        onClick={handleRerun}
        disabled={isLoading || isQueued}
        className={`w-full font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center ${
          isQueued 
            ? 'bg-gray-500 text-white cursor-not-allowed' 
            : 'bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Uploader...
          </>
        ) : isQueued ? (
          'Opdatering i kø'
        ) : (
          'Opdater data'
        )}
      </button>
      
      {message && (
        <div className="mt-2 text-sm text-center text-blue-600">
          {message}
        </div>
      )}
    </div>
  );
};

export default RerunButton; 