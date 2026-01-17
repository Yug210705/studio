# **App Name**: NeuroTrace

## Core Features:

- Firebase Authentication: Secure user authentication (teachers/caregivers) with email/password login and anonymous child sessions using Firebase Auth. Session persistence is enabled for seamless user experience.
- Child Profile Management: Teachers/caregivers can create and manage child profiles, storing relevant information in Firestore.  No manual configuration needed.
- Sound Match Game: A game where children match sounds to corresponding visuals. Captures reaction time, number of retries, and hesitation. Stores the game results in the database.
- Speak & Repeat Game: A game where AI speaks a word/syllable and the child repeats it. Utilizes the Web Speech API to capture audio.  Extracts pronunciation delay, clarity score, and phoneme mismatch data, storing the game results in the database.
- Cognitive Feature Extraction: Extracts features from audio, timing, and interaction patterns during gameplay. This tool analyzes speech patterns, response times, and interaction behavior to derive meaningful cognitive data.
- AI Inference Engine: An on-device AI inference pipeline that calculates a learning risk score (0-100) and identifies the dominant difficulty type (phonemic/memory/processing speed). Combines rule-based thresholds, statistical deviation, and a simple trained model for real-time cognitive assessment.
- Cognitive Learning Fingerprint Generation: Generates a Cognitive Learning Fingerprint for each child, storing metrics like processing speed, phoneme stability, error recovery, attention drift, and overall risk score in Firestore and IndexedDB for offline access and insights generation.
- Offline Data Management: The platform must fully function offline, leveraging IndexedDB for session management and result queuing. Autosync to Firestore upon network restoration with conflict resolution logic.
- AI-Powered Learning Insights: Provides teachers/caregivers with simple visual indicators (low/medium/high risk) and programmatically generated explanations in plain language (e.g., "The child responds accurately but with delayed phoneme recall, which often precedes reading difficulty.") based on cognitive data.
- Demo Child Mode: Allows judges to test platform without real child data using a 'Demo Child' option that simulates interactions and generates AI output automatically.

## Style Guidelines:

- Primary color: Deep violet (#9400D3). Evokes intellect, focus, and creativity, all concepts central to a learning platform.
- Background color: Very light lavender (#F0E6FF). A desaturated tint of the primary color provides a calm and unobtrusive backdrop.
- Accent color: Electric blue (#7DF9FF). Provides contrast with violet, while keeping the feel modern and techy.
- Headline font: 'Space Grotesk' sans-serif font for headlines, and 'Inter' sans-serif for body text. Space Grotesk provides a modern tech feel, while Inter is highly readable.
- Code font: 'Source Code Pro' for displaying code snippets. Clear, monospace font, and easily readable.
- Clean, minimalist icons to represent different cognitive skills and games.
- Intuitive layout with clear visual hierarchy to guide users through the assessment process.
- Subtle animations to provide feedback and enhance user engagement during gameplay and insights presentation.