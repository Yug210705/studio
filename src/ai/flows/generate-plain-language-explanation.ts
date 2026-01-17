'use server';

/**
 * @fileOverview Generates plain language explanations of cognitive learning fingerprints.
 *
 * - generatePlainLanguageExplanation - A function that generates plain language explanations.
 * - GeneratePlainLanguageExplanationInput - The input type for the generatePlainLanguageExplanation function.
 * - GeneratePlainLanguageExplanationOutput - The return type for the generatePlainLanguageExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlainLanguageExplanationInputSchema = z.object({
  processingSpeed: z.number().describe('The processing speed of the child.'),
  phonemeStability: z.number().describe('The phoneme stability of the child.'),
  errorRecovery: z.number().describe('The error recovery of the child.'),
  attentionDrift: z.number().describe('The attention drift of the child.'),
  overallRiskScore: z.number().describe('The overall risk score of the child.'),
});

export type GeneratePlainLanguageExplanationInput = z.infer<
  typeof GeneratePlainLanguageExplanationInputSchema
>;

const GeneratePlainLanguageExplanationOutputSchema = z.object({
  explanation: z.string().describe('The plain language explanation of the cognitive learning fingerprint.'),
});

export type GeneratePlainLanguageExplanationOutput = z.infer<
  typeof GeneratePlainLanguageExplanationOutputSchema
>;

export async function generatePlainLanguageExplanation(
  input: GeneratePlainLanguageExplanationInput
): Promise<GeneratePlainLanguageExplanationOutput> {
  return generatePlainLanguageExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlainLanguageExplanationPrompt',
  input: {schema: GeneratePlainLanguageExplanationInputSchema},
  output: {schema: GeneratePlainLanguageExplanationOutputSchema},
  prompt: `You are an AI assistant that translates cognitive learning data into plain language explanations for teachers and caregivers.

  Given the following cognitive learning fingerprint data, generate a concise and easily understandable explanation of the child's learning patterns and potential difficulties.

  Processing Speed: {{{processingSpeed}}}
  Phoneme Stability: {{{phonemeStability}}}
  Error Recovery: {{{errorRecovery}}}
  Attention Drift: {{{attentionDrift}}}
  Overall Risk Score: {{{overallRiskScore}}}
  
  Focus on providing insights into potential learning challenges, such as delayed phoneme recall or difficulties with attention, and suggest possible areas for support. Format the output as a single paragraph.
  `,
});

const generatePlainLanguageExplanationFlow = ai.defineFlow(
  {
    name: 'generatePlainLanguageExplanationFlow',
    inputSchema: GeneratePlainLanguageExplanationInputSchema,
    outputSchema: GeneratePlainLanguageExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
