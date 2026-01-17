'use server';

/**
 * @fileOverview A Genkit flow for extracting cognitive features from game interactions.
 *
 * - extractCognitiveFeatures - A function that handles the extraction of cognitive features.
 * - ExtractCognitiveFeaturesInput - The input type for the extractCognitiveFeatures function.
 * - ExtractCognitiveFeaturesOutput - The return type for the extractCognitiveFeatures function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractCognitiveFeaturesInputSchema = z.object({
  gameType: z.enum(['soundMatch', 'speakAndRepeat']).describe('The type of game played.'),
  reactionTime: z.number().optional().describe('Reaction time in milliseconds (for soundMatch).'),
  retries: z.number().optional().describe('Number of retries (for soundMatch).'),
  hesitation: z.number().optional().describe('Hesitation duration in milliseconds (for soundMatch).'),
  audioDataUri: z.string().optional().describe(
    'Audio data URI of the child\u2019s speech, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'. For speakAndRepeat game.
  '),
  pronunciationDelay: z.number().optional().describe('Pronunciation delay in milliseconds (for speakAndRepeat).'),
  clarityScore: z.number().optional().describe('Clarity score of the speech (for speakAndRepeat).'),
  phonemeMismatch: z
    .number()
    .optional()
    .describe('Phoneme mismatch score (for speakAndRepeat). A higher number represents more mismatch.'),
});

export type ExtractCognitiveFeaturesInput = z.infer<typeof ExtractCognitiveFeaturesInputSchema>;

const ExtractCognitiveFeaturesOutputSchema = z.object({
  processingSpeed: z.number().describe('Processing speed score.'),
  phonemeStability: z.number().describe('Phoneme stability score.'),
  errorRecovery: z.number().describe('Error recovery score.'),
  attentionDrift: z.number().describe('Attention drift score.'),
  overallRiskScore: z.number().describe('Overall learning risk score (0-100).'),
  dominantDifficultyType: z.enum(['phonemic', 'memory', 'processingSpeed']).describe('The dominant difficulty type.'),
});

export type ExtractCognitiveFeaturesOutput = z.infer<typeof ExtractCognitiveFeaturesOutputSchema>;

export async function extractCognitiveFeatures(
  input: ExtractCognitiveFeaturesInput
): Promise<ExtractCognitiveFeaturesOutput> {
  return extractCognitiveFeaturesFlow(input);
}

const extractCognitiveFeaturesPrompt = ai.definePrompt({
  name: 'extractCognitiveFeaturesPrompt',
  input: {schema: ExtractCognitiveFeaturesInputSchema},
  output: {schema: ExtractCognitiveFeaturesOutputSchema},
  prompt: `You are an AI assistant designed to analyze cognitive features from children's learning games.

  Based on the game type and provided metrics (reaction time, retries, hesitation for Sound Match; audio analysis for Speak & Repeat), you will assess the child's cognitive profile and generate a Cognitive Learning Fingerprint.

  For the Sound Match game, consider:
  - Slower reaction times may indicate processing speed challenges.
  - Higher number of retries may indicate memory or attention difficulties.
  - Longer hesitations can suggest processing speed or memory retrieval issues.

  For the Speak & Repeat game, consider:
  - Pronunciation delay: Longer delays may indicate phonological processing issues.
  - Clarity score: Lower scores indicate potential speech articulation difficulties.
  - Phoneme mismatch: Higher scores suggest challenges in phoneme discrimination or production.

  Based on these inputs, generate the following:
  - processingSpeed: A score reflecting the child's processing speed.
  - phonemeStability: A score indicating the stability of phoneme production (Speak & Repeat).
  - errorRecovery: A score representing how well the child recovers from errors.
  - attentionDrift: A score indicating the level of attention drift during the game.
  - overallRiskScore: An overall learning risk score (0-100), with higher scores indicating higher risk.
  - dominantDifficultyType: The most prominent area of difficulty (phonemic, memory, processingSpeed).

  Sound Match Game Data: reactionTime={{{reactionTime}}}, retries={{{retries}}}, hesitation={{{hesitation}}}
  Speak & Repeat Game Data: pronunciationDelay={{{pronunciationDelay}}}, clarityScore={{{clarityScore}}}, phonemeMismatch={{{phonemeMismatch}}}
  Audio: {{#if audioDataUri}}{{media url=audioDataUri}}{{else}}No Audio Data{{/if}}

  Output the Cognitive Learning Fingerprint in JSON format.
  {
    "processingSpeed": number,
    "phonemeStability": number,
    "errorRecovery": number,
    "attentionDrift": number,
    "overallRiskScore": number,
    "dominantDifficultyType": string
  }`,
});

const extractCognitiveFeaturesFlow = ai.defineFlow(
  {
    name: 'extractCognitiveFeaturesFlow',
    inputSchema: ExtractCognitiveFeaturesInputSchema,
    outputSchema: ExtractCognitiveFeaturesOutputSchema,
  },
  async input => {
    const {output} = await extractCognitiveFeaturesPrompt(input);
    return output!;
  }
);
