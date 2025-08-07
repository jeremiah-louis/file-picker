# File Picker Application

A React application that integrates both Google Drive and Microsoft OneDrive file pickers.

## Features

- **Google Drive Picker**: Browse and select files from Google Drive
- **OneDrive Picker**: Browse and select files from Microsoft OneDrive
- Modern React with TypeScript
- MSAL authentication for Microsoft services

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Microsoft Azure App Registration
# Get your Client ID from: https://portal.azure.com/#blade/Microsoft_AAD_RegisteredApps/ApplicationsListBlade
VITE_MICROSOFT_CLIENT_ID=your_microsoft_client_id_here

# Google Drive API (if needed)
# VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### 3. Microsoft Azure Setup

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to "Azure Active Directory" > "App registrations"
3. Create a new registration or use an existing one
4. Copy the "Application (client) ID"
5. Add the following redirect URIs:
   - `http://localhost:5173` (for development)
   - `https://yourdomain.com` (for production)
6. Add the following API permissions:
   - Microsoft Graph > Files.Read.All
   - SharePoint > Files.Read.All

### 4. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Troubleshooting

### OneDrive Picker Issues

If you experience issues with the OneDrive picker:

1. **First click opens same page**: This was fixed by replacing the old OneDrive SDK with the modern MSAL-based implementation
2. **Authentication errors**: Make sure your Microsoft Client ID is correctly set in the `.env` file
3. **Popup blocked**: Allow popups for localhost in your browser settings

### Google Drive Picker Issues

If you experience issues with the Google Drive picker:

1. Make sure you have a valid Google Client ID configured
2. Check that the Google Drive API is enabled in your Google Cloud Console

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
