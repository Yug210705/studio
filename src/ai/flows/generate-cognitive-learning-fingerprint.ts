'use server';
/**
 * @fileOverview Generates a Cognitive Learning Fingerprint for each child based on AI inference engine output.
 *
 * - generateCognitiveLearningFingerprint - A function that generates the fingerprint.
 * - CognitiveLearningFingerprintInput - The input type for the function.
 * - CognitiveLearningFingerprintOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CognitiveLearningFingerprintInputSchema = z.object({
  processingSpeed: z.number().describe('Processing speed metric.'),
  phonemeStability: z.number().describe('Phoneme stability metric.'),
  errorRecovery: z.number().describe('Error recovery metric.'),
  attentionDrift: z.number().describe('Attention drift metric.'),
  overallRiskScore: z.number().describe('Overall learning risk score (0-100).'),
});
export type CognitiveLearningFingerprintInput = z.infer<
  typeof CognitiveLearningFingerprintInputSchema
>;

const CognitiveLearningFingerprintOutputSchema = z.object({
  processingSpeed: z.number().describe('Processing speed metric.'),
  phonemeStability: z.number().describe('Phoneme stability metric.'),
  errorRecovery: z.number().describe('Error recovery metric.'),
  attentionDrift: z.number().describe('Attention drift metric.'),
  overallRiskScore: z.number().describe('Overall learning risk score (0-100).'),
});
export type CognitiveLearningFingerprintOutput = z.infer<
  typeof CognitiveLearningFingerprintOutputSchema
>;

export async function generateCognitiveLearningFingerprint(
  input: CognitiveLearningFingerprintInput
): Promise<CognitiveLearningFingerprintOutput> {
  return generateCognitiveLearningFingerprintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cognitiveLearningFingerprintPrompt',
  input: {schema: CognitiveLearningFingerprintInputSchema},
  output: {schema: CognitiveLearningFingerprintOutputSchema},
  prompt: `You are an AI expert generating a cognitive learning fingerprint for a child.

  Based on the provided metrics, create a cognitive learning fingerprint.

  Processing Speed: {{{processingSpeed}}}
  Phoneme Stability: {{{phonemeStability}}}
  Error Recovery: {{{errorRecovery}}}
  Attention Drift: {{{attentionDrift}}}
  Overall Risk Score: {{{overallRiskScore}}}

  Return the cognitive learning fingerprint.
  `,
});

const generateCognitiveLearningFingerprintFlow = ai.defineFlow(
  {
    name: 'generateCognitiveLearningFingerprintFlow',
    inputSchema: CognitiveLearningFingerprintInputSchema,
    outputSchema: CognitiveLearningFingerprintOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
