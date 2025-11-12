// Implemented Genkit flow for dynamically adjusting fitness goals based on user performance data.

'use server';

/**
 * @fileOverview Dynamically adjusts fitness goals based on user performance data.
 *
 * - adjustFitnessGoals - A function that handles the adjustment of fitness goals.
 * - AdjustFitnessGoalsInput - The input type for the adjustFitnessGoals function.
 * - AdjustFitnessGoalsOutput - The return type for the adjustFitnessGoals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustFitnessGoalsInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  fitnessGoals: z.string().describe('The current fitness goals of the user.'),
  weeklyReport: z.string().describe('A summary of the user\'s weekly progress.'),
});
export type AdjustFitnessGoalsInput = z.infer<typeof AdjustFitnessGoalsInputSchema>;

const AdjustFitnessGoalsOutputSchema = z.object({
  adjustedGoals: z.string().describe('The adjusted fitness goals for the user.'),
  reasoning: z.string().describe('The reasoning behind the goal adjustments.'),
});
export type AdjustFitnessGoalsOutput = z.infer<typeof AdjustFitnessGoalsOutputSchema>;

export async function adjustFitnessGoals(input: AdjustFitnessGoalsInput): Promise<AdjustFitnessGoalsOutput> {
  return adjustFitnessGoalsFlow(input);
}

const adjustFitnessGoalsPrompt = ai.definePrompt({
  name: 'adjustFitnessGoalsPrompt',
  input: {schema: AdjustFitnessGoalsInputSchema},
  output: {schema: AdjustFitnessGoalsOutputSchema},
  prompt: `You are a personal fitness coach that analyzes user data to dynamically adjust fitness goals, ensuring they remain challenging but attainable based on actual performance.

  Analyze the user's current fitness goals and their weekly progress report, then adjust the goals accordingly. Provide a clear reasoning for the adjustments.

Current Fitness Goals: {{{fitnessGoals}}}
Weekly Progress Report: {{{weeklyReport}}}

Adjusted Fitness Goals:`,
});

const adjustFitnessGoalsFlow = ai.defineFlow(
  {
    name: 'adjustFitnessGoalsFlow',
    inputSchema: AdjustFitnessGoalsInputSchema,
    outputSchema: AdjustFitnessGoalsOutputSchema,
  },
  async input => {
    const {output} = await adjustFitnessGoalsPrompt(input);
    return output!;
  }
);
