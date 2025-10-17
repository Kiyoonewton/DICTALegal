# DICTALegal - Next.js Application

A modern legal dictation and transcription web application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **User Authentication**: Login page with email/password authentication
- **Dashboard**: Overview of recent transcriptions and quick actions
- **Audio Recording**: In-browser audio recording with play/pause/stop controls
- **File Upload**: Drag-and-drop audio file upload with format validation
- **Transcription Progress**: Real-time transcription progress indicator
- **Transcript Management**: View, export, and delete transcripts
- **Subscription Plans**: Three-tier pricing (Free, Solo, Professional)
- **Account Settings**: Manage profile and view usage statistics

## Tech Stack

- **Framework**: Next.js 15.5 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **State Management**: React Hooks

## Project Structure

```
dictalegal/
├── app/
│   ├── components/
│   │   └── Layout.tsx          # Sidebar navigation and layout wrapper
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── dashboard/
│   │   └── page.tsx            # Main dashboard
│   ├── record/
│   │   └── page.tsx            # Audio recording interface
│   ├── upload/
│   │   └── page.tsx            # File upload interface
│   ├── transcribing/
│   │   └── page.tsx            # Transcription progress page
│   ├── download/
│   │   └── page.tsx            # Download transcript page
│   ├── transcripts/
│   │   └── page.tsx            # All transcripts list
│   ├── billing/
│   │   └── page.tsx            # Subscription management
│   ├── settings/
│   │   └── page.tsx            # Account settings
│   └── page.tsx                # Root page (redirects to login)
├── public/                     # Static assets
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd dictalegal
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Pages Overview

### Authentication
- **/login** - User login page

### Main Application
- **/dashboard** - Home page with quick actions and recent transcripts
- **/record** - Record audio directly in the browser
- **/upload** - Upload audio files (MP3, WAV)
- **/transcribing** - View transcription progress
- **/download** - Download completed transcripts
- **/transcripts** - View all transcripts
- **/billing** - Manage subscription plans
- **/settings** - Account settings and usage statistics

## Features in Detail

### Audio Recording
- Play, pause, and stop controls
- Real-time recording timer
- Automatic navigation to download page on stop

### File Upload
- Drag-and-drop interface
- File type validation (MP3, WAV)
- Visual feedback during drag operations

### Transcription
- Animated progress bar
- Simulated progress (can be replaced with real API)
- Prevents closing during transcription

### Subscription Management
- Three pricing tiers
- Visual plan selection
- Usage tracking and display

## Customization

### Styling
The application uses Tailwind CSS for styling. You can customize the theme in `tailwind.config.ts`.

### Colors
Main color scheme:
- Primary: Blue (blue-600, blue-700, blue-900)
- Secondary: Gray (gray-50, gray-100, etc.)
- Accent: Red (for delete actions)

## Future Enhancements

- [ ] Integrate real audio recording API
- [ ] Connect to transcription service
- [ ] Add user authentication backend
- [ ] Implement file storage (AWS S3, etc.)
- [ ] Add payment processing (Stripe, etc.)
- [ ] Export to multiple formats (PDF, TXT)
- [ ] Add real-time collaboration features
- [ ] Implement advanced search and filters

## License

This project is provided as-is for demonstration purposes.

## Support

For issues or questions, please contact the development team.
