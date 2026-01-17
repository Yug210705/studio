import { config } from 'dotenv';
config();

import '@/ai/flows/generate-cognitive-learning-fingerprint.ts';
import '@/ai/flows/extract-cognitive-features.ts';
import '@/ai/flows/generate-plain-language-explanation.ts';