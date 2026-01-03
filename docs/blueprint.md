# **App Name**: VibeTune

## Core Features:

- Mood Selection: Allows users to select their current mood from a predefined list (happy, sad, calm, etc.) using pill buttons or emoji chips.
- Preference Selection: Allows users to specify language, genre, and release period using dropdowns or segmented controls.
- AI Song Recommendation: Uses Gemini AI to generate personalized song recommendations based on selected mood, language, genre, and release period; Gemini tool avoids repeating songs and mixes popular/underrated tracks, and returns results in a structured JSON format.
- Recommendation Display: Displays song title, artist, release year, and a short AI-generated explanation of why the song fits the selected mood using animated cards.
- Loading and Error Handling: Implements loading animations while fetching recommendations and graceful error handling for AI-related issues.
- Cloud Function Integration: Uses Firebase Cloud Functions to securely call the Gemini AI API with the API key stored as an environment variable.
- Data Persistence (Optional): Uses Firestore to store persistent app data and relevant application config, such as which AI models should be available, etc.

## Style Guidelines:

- Primary color: Soft lavender (#E6E6FA) for a calming and modern feel.
- Background color: Dark charcoal (#222222) for a sleek dark mode aesthetic.
- Accent color: Muted rose (#BC8F8F) to highlight key elements with a touch of warmth.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for a modern and neutral look.
- Use soft waveform / pulse visual elements for the minimal wordmark logo and throughout the UI.
- Employ a mobile-first, fully responsive single-page layout with subtle gradients and glassmorphism effects for a Gen-Z friendly aesthetic.
- Implement smooth transitions and loading animations to enhance user experience.