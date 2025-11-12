'use server';

/**
 * @fileOverview A personalized workout suggestion AI agent.
 *
 * - generatePersonalizedWorkout - A function that generates workout suggestions.
 * - GeneratePersonalizedWorkoutInput - The input type for the generatePersonalizedWorkout function.
 * - GeneratePersonalizedWorkoutOutput - The return type for the generatePersonalizedWorkout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutInputSchema = z.object({
  fitnessProfile: z
    .string()
    .describe(
      "The user's fitness profile, including information such as age, gender, weight, height, and current fitness level."
    ),
  goals: z
    .string()
    .describe("The user's fitness goals, such as weight loss, muscle gain, or improved endurance."),
  historicalData: z
    .string()
    .describe(
      'The user historical workout data, including workout types, duration, intensity, and frequency.'
    ),
});
export type GeneratePersonalizedWorkoutInput = z.infer<typeof GeneratePersonalizedWorkoutInputSchema>;

const GeneratePersonalizedWorkoutOutputSchema = z.object({
  workoutSuggestion: z
    .string()
    .describe('A personalized workout suggestion based on the user input.'),
});
export type GeneratePersonalizedWorkoutOutput = z.infer<typeof GeneratePersonalizedWorkoutOutputSchema>;

export async function generatePersonalizedWorkout(
  input: GeneratePersonalizedWorkoutInput
): Promise<GeneratePersonalizedWorkoutOutput> {
  return generatePersonalizedWorkoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPrompt',
  input: {schema: GeneratePersonalizedWorkoutInputSchema},
  output: {schema: GeneratePersonalizedWorkoutOutputSchema},
  prompt: `You are a personal fitness trainer. Based on the user's fitness profile, goals, and historical data, generate a personalized workout suggestion.

Fitness Profile: {{{fitnessProfile}}}
Goals: {{{goals}}}
Historical Data: {{{historicalData}}}

Workout Suggestion:`,
});

const generatePersonalizedWorkoutFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutFlow',
    inputSchema: GeneratePersonalizedWorkoutInputSchema,
    outputSchema: GeneratePersonalizedWorkoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
