import { useEffect } from 'react';

declare global {
  interface Window {
    OneDrive: any;
  }
}

export function OneDrivePicker() {
  useEffect(() => {
    // Load the OneDrive SDK script
    const script = document.createElement('script');
    script.src = 'https://js.live.net/v7.2/OneDrive.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup - remove script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleClick = () => {
    const clientId = import.meta.env.VITE_MICROSOFT_CLIENT_ID;
    
    // Debug: Check if client ID is available
    console.log('Client ID:', clientId);
    console.log('OneDrive SDK available:', !!window.OneDrive);
    
    // Try configuration with explicit localhost redirect URI
    const odOptions = {
      clientId: clientId,
      action: 'query',
      multiSelect: true,
      // Use explicit localhost redirect URI
      redirectUri: 'http://localhost:3000',
      success: (files: any) => {
        console.log('Success - Files picked:', files);
        alert('Files picked: ' + JSON.stringify(files));
      },
      cancel: () => {
        console.log('User cancelled picker');
        alert('Picker was cancelled.');
      },
      error: (error: any) => {
        console.error('OneDrive Picker Error Details:', error);
        console.error('Error type:', typeof error);
        console.error('Error keys:', Object.keys(error || {}));
        
        // More detailed error message
        let errorMessage = 'Picker Error: ';
        if (error && error.message) {
          errorMessage += error.message;
        } else if (error && error.error) {
          errorMessage += error.error;
        } else {
          errorMessage += JSON.stringify(error);
        }
        
        alert(errorMessage);
      },
    };

    if (window.OneDrive) {
      console.log('Opening OneDrive picker with options:', odOptions);
      try {
        window.OneDrive.open(odOptions);
      } catch (err) {
        console.error('Exception when opening OneDrive picker:', err);
        alert('Failed to open OneDrive picker: ' + err);
      }
    } else {
      alert('OneDrive SDK not loaded yet. Please wait a moment and try again.');
    }
  };

  return (
    <button onClick={handleClick}>
      Open from OneDrive
    </button>
  );
}
