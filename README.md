# DICTALegal - Professional Legal Transcription Platform

A modern, professional web application for legal transcription services with recording, uploading, and document export capabilities.

## Branding Guidelines

### Fonts

- **Headings**: Manrope
- **Body**: Source Sans 3

### Color Palette

- **Navy**: `#0B132B` - Primary brand color, used for main UI elements
- **Red**: `#8B0000` - Accent color for delete actions and warnings
- **Brown**: `#3D251E` - Text color
- **White**: `#FAFAFA` - Background color

### Design Aesthetic

The platform features a professional yet modern, elevated and simplistic aesthetic suitable for legal professionals.

### UI Guidelines

- Minimal, modern, professional aesthetic
- Fixed sidebar navigation on dashboard
- Header with logo and brand name
- Footer with terms and privacy policy notice

## Project Structure

```
dictalegal-app/
├── app/
│   ├── components/
│   │   └── Layout.tsx          # Main layout with sidebar navigation
│   ├── dashboard/
│   │   └── page.tsx            # Dashboard with action cards
│   ├── record/
│   │   └── page.tsx            # Audio recording interface
│   ├── upload/
│   │   └── page.tsx            # File upload interface
│   ├── transcribing/
│   │   └── page.tsx            # Transcription progress page
│   ├── download/
│   │   └── page.tsx            # Download transcript page
│   ├── transcripts/
│   │   └── page.tsx            # List of all transcripts
│   ├── billing/
│   │   └── page.tsx            # Subscription management
│   ├── settings/
│   │   └── page.tsx            # User account settings
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── layout.tsx              # Root layout with fonts
│   ├── page.tsx                # Root page (redirects to login)
│   └── globals.css             # Global styles with Tailwind v4 config
└── package.json                # Dependencies
```

## Features

1. **Recording**: Browser-based audio recording with play, pause, and stop controls
2. **Upload**: Drag-and-drop or file selection for audio uploads (MP3, WAV)
3. **Transcription**: Progress tracking with visual feedback
4. **Export**: Word document (.docx) export functionality
5. **Subscription Management**: Three-tier pricing (FREE, SOLO, PROFESSIONAL)
6. **Account Settings**: User profile and usage tracking

## Getting Started

### Installation

```bash
yarn
```

### Development

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
yarn build
yarn start
```

## Navigation Flow

1. **Login** → Dashboard
2. **Dashboard** → Record/Upload options
3. **Record/Upload** → Transcribing → Download
4. **Transcripts** → View all previous transcriptions
5. **Billing** → Manage subscription plans
6. **Settings** → Update account information

## Technical Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (CSS-based configuration)
- **Fonts**: Google Fonts (Manrope, Source Sans 3)

## Tailwind CSS v4

This project uses Tailwind CSS v4, which introduces CSS-based configuration instead of JavaScript config files. All customizations are defined in `app/globals.css` using the `@theme` directive.

## Notes

- Files are stored temporarily and auto-deleted after 7 days
- Supported audio formats: MP3, WAV
- Professional styling with brand consistency throughout
- Responsive design for modern browsers
