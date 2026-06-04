'use server';
/**
 * @fileOverview A Genkit flow for generating a concise, AI-powered summary of recent team activities and task progress.
 *
 * - genAITeamPulseSummary - A function that generates a summary of team activity and task progress.
 * - TeamPulseSummaryInput - The input type for the genAITeamPulseSummary function.
 * - TeamPulseSummaryOutput - The return type for the genAITeamPulseSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TeamPulseSummaryInputSchema = z.object({
  eventHistory: z
    .string()
    .describe('A string containing the recent team activity and task progress history.'),
});
export type TeamPulseSummaryInput = z.infer<typeof TeamPulseSummaryInputSchema>;

const TeamPulseSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of recent team activities and task progress.'),
});
export type TeamPulseSummaryOutput = z.infer<typeof TeamPulseSummaryOutputSchema>;

export async function genAITeamPulseSummary(
  input: TeamPulseSummaryInput
): Promise<TeamPulseSummaryOutput> {
  return genAITeamPulseSummaryFlow(input);
}

const teamPulseSummaryPrompt = ai.definePrompt({
  name: 'teamPulseSummaryPrompt',
  input: { schema: TeamPulseSummaryInputSchema },
  output: { schema: TeamPulseSummaryOutputSchema },
  prompt: `As a helpful AI assistant for a team lead, your task is to generate a concise and informative summary of the recent team activities and task progress.

  Focus on key developments, achievements, roadblocks, and overall team status. The summary should be easy to read and understand at a glance.

  Recent Team Activity and Task Progress History:
  {{{eventHistory}}} `,
});

const genAITeamPulseSummaryFlow = ai.defineFlow(
  {
    name: 'genAITeamPulseSummaryFlow',
    inputSchema: TeamPulseSummaryInputSchema,
    outputSchema: TeamPulseSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await teamPulseSummaryPrompt(input);
    return output!;
  }
);
