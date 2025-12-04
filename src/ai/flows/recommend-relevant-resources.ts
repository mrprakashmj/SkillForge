'use server';

/**
 * @fileOverview A learning resource recommendation AI agent.
 *
 * - recommendRelevantResources - A function that recommends learning resources based on student progress and learning path.
 * - RecommendRelevantResourcesInput - The input type for the recommendRelevantResources function.
 * - RecommendRelevantResourcesOutput - The return type for the recommendRelevantResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendRelevantResourcesInputSchema = z.object({
  studentProgress: z
    .string()
    .describe('A summary of the student\'s current progress in their learning path.'),
  learningPath: z.string().describe('The student\'s current learning path.'),
  resourceTypes: z
    .string()
    .describe(
      'A comma-separated list of resource types to consider, e.g., documents, videos, presentations.'
    ),
});
export type RecommendRelevantResourcesInput = z.infer<
  typeof RecommendRelevantResourcesInputSchema
>;

const RecommendRelevantResourcesOutputSchema = z.object({
  recommendedResources: z
    .array(z.string())
    .describe('A list of recommended learning resources.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why these resources are recommended based on student progress and learning path.'
    ),
});
export type RecommendRelevantResourcesOutput = z.infer<
  typeof RecommendRelevantResourcesOutputSchema
>;

export async function recommendRelevantResources(
  input: RecommendRelevantResourcesInput
): Promise<RecommendRelevantResourcesOutput> {
  return recommendRelevantResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendRelevantResourcesPrompt',
  input: {schema: RecommendRelevantResourcesInputSchema},
  output: {schema: RecommendRelevantResourcesOutputSchema},
  prompt: `You are an AI learning resource recommender.

You will recommend new learning resources based on the student's progress and learning path. The student wants to discover additional materials that enhance their understanding.

Student Progress: {{{studentProgress}}}
Learning Path: {{{learningPath}}}
Resource Types: {{{resourceTypes}}}

Based on the student's progress and learning path, recommend resources of the specified types that would be most helpful for them to enhance their understanding.

Format your response as a JSON object with a 'recommendedResources' field (a list of resource names) and a 'reasoning' field (explanation of why these resources are recommended).`,
});

const recommendRelevantResourcesFlow = ai.defineFlow(
  {
    name: 'recommendRelevantResourcesFlow',
    inputSchema: RecommendRelevantResourcesInputSchema,
    outputSchema: RecommendRelevantResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
