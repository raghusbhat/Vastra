# <img src="public/logo.png" alt="Vastra Logo" width="40" align="center"/> Vastra

![React](https://img.shields.io/badge/React-19.1.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

Festive photo transformation web application powered by Google's Gemini 2.5 Flash Image AI.

## Overview

Vastra allows users to upload their photo and transform it with festive themes or outfit transfers. The application uses AI to replace clothing while preserving the person's face, pose, and background.

## Features

- Photo upload with drag-and-drop interface
- Optional outfit image upload for outfit transfer
- Pre-defined festive themes (Diwali, Christmas, Holi, Wedding, Traditional, Party)
- Custom theme text input
- AI-powered clothing transformation
- Download transformed images
- Bilingual support (English/Hindi)
- Mobile-responsive design
- Dark theme interface

## Tech Stack

- React 19.1.1 + TypeScript
- Tailwind CSS 4
- shadcn/ui components (New York style)
- Google Gemini 2.5 Flash Image API
- Vite
- Lucide React icons

## Prerequisites

- Node.js (latest LTS version)
- npm package manager
- Google Gemini API key

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd vastra
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

4. Add your Gemini API key to `.env`:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

Get your API key from: https://aistudio.google.com/apikey

## Usage

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## How It Works

1. Upload your photo (JPEG, PNG, or WEBP, max 5MB)
2. Optionally upload an outfit image for outfit transfer
3. Select a festive theme or enter a custom theme
4. Click "Transform Photo"
5. Download or retry with different options

## Image Requirements

- Supported formats: JPEG, PNG, WEBP
- Maximum file size: 5MB
- Recommended dimensions: 1024px or larger
- Clear, bright photo with face visible

## Project Structure

```
src/
├── components/        # React components
│   ├── ui/           # shadcn/ui components
│   └── ...           # Feature components
├── services/         # API integration
├── utils/            # Helper functions
├── types/            # TypeScript types
├── constants/        # App constants
├── App.tsx           # Main application
└── main.tsx          # Entry point
```

## Security

- API key stored in environment variables
- Input validation for file uploads
- Client-side rate limiting
- Sanitized error messages
- No user data persistence

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## Deployment

The application can be deployed to any static hosting service:

- Vercel
- Netlify
- GitHub Pages

Ensure the `VITE_GEMINI_API_KEY` environment variable is set in your deployment platform.

## License

MIT
