'use server';
/**
 * @fileOverview Generates personalized song recommendations based on user-selected mood, language, genre, and release period.
 *
 * - generateMusicRecommendations - A function that generates music recommendations.
 * - MusicRecommendationInput - The input type for the generateMusicRecommendations function.
 * - MusicRecommendationOutput - The return type for the generateMusicRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MusicRecommendationInputSchema = z.object({
  mood: z.string().describe('The user selected mood.'),
  language: z.string().describe('The user selected language.'),
  genre: z.string().describe('The user selected genre.'),
  releasePeriod: z.string().describe('The user selected release period.'),
});
export type MusicRecommendationInput = z.infer<typeof MusicRecommendationInputSchema>;

const MusicRecommendationOutputSchema = z.object({
  songs: z.array(
    z.object({
      title: z.string().describe('The title of the song.'),
      artist: z.string().describe('The artist of the song.'),
      releaseYear: z.string().describe('The release year of the song.'),
      explanation: z.string().describe('A short explanation of why the song fits the mood.'),
    })
  ).describe('A list of recommended songs.'),
});
export type MusicRecommendationOutput = z.infer<typeof MusicRecommendationOutputSchema>;

export async function generateMusicRecommendations(input: MusicRecommendationInput): Promise<MusicRecommendationOutput> {
  return generateMusicRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMusicRecommendationsPrompt',
  input: {schema: MusicRecommendationInputSchema},
  output: {schema: MusicRecommendationOutputSchema},
  prompt: `You are a music expert. Given the user's mood, language, genre, and release period preferences, you will generate a list of personalized song recommendations.

  Strictly follow the selected mood, language, genre, and era.
  Avoid repeating songs.
  Mix popular and underrated tracks.
  Keep explanations under 2 lines.

  Return the results in a structured JSON format for easy rendering.

  Mood: {{{mood}}}
  Language: {{{language}}}
  Genre: {{{genre}}}
  Release Period: {{{releasePeriod}}}
  `,
});

const generateMusicRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateMusicRecommendationsFlow',
    inputSchema: MusicRecommendationInputSchema,
    outputSchema: MusicRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
