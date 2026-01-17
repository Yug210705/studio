import { z } from 'zod';

export const UserSchema = z.object({
  uid: z.string(),
  email: z.string().email().optional(),
  name: z.string().optional(),
});
export type User = z.infer<typeof UserSchema>;

export const CognitiveFingerprintSchema = z.object({
  processingSpeed: z.number(),
  phonemeStability: z.number(),
  errorRecovery: z.number(),
  attentionDrift: z.number(),
  overallRiskScore: z.number(),
  dominantDifficultyType: z.enum(['phonemic', 'memory', 'processingSpeed']),
  createdAt: z.any(),
});
export type CognitiveFingerprint = z.infer<typeof CognitiveFingerprintSchema>;

export const ChildSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  teacherId: z.string(),
  avatarUrl: z.string().url(),
  createdAt: z.any(),
  latestFingerprint: CognitiveFingerprintSchema.optional(),
});
export type Child = z.infer<typeof ChildSchema>;
