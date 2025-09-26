// use server'

/**
 * @fileOverview Generates a personalized packing list based on user history and preferences.
 *
 * - generatePackingList - A function that generates a packing list.
 * - GeneratePackingListInput - The input type for the generatePackingList function.
 * - GeneratePackingListOutput - The return type for the generatePackingList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePackingListInputSchema = z.object({
  packingHistory: z.string().describe("The user's past packing history."),
  personalPreferences: z.string().describe("The user's personal packing preferences."),
  tripType: z.string().describe('The type of trip the user is taking.'),
  destination: z.string().describe('The destination of the trip.'),
});
export type GeneratePackingListInput = z.infer<typeof GeneratePackingListInputSchema>;

const GeneratePackingListOutputSchema = z.object({
  packingList: z.string().describe('The generated packing list in Markdown format.'),
});
export type GeneratePackingListOutput = z.infer<typeof GeneratePackingListOutputSchema>;

export async function generatePackingList(input: GeneratePackingListInput): Promise<GeneratePackingListOutput> {
  return generatePackingListFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePackingListPrompt',
  input: {schema: GeneratePackingListInputSchema},
  output: {schema: GeneratePackingListOutputSchema},
  prompt: `You are a packing assistant that generates personalized packing lists based on user history and preferences, trip type, and destination.
  
Return the list in Markdown format. Categories should be ### level headers. Items should be bullet points. Include quantities in parentheses, like (2).

User Packing History: {{{packingHistory}}}
Personal Preferences: {{{personalPreferences}}}
Trip Type: {{{tripType}}}
Destination: {{{destination}}}

Generate a packing list:`,  
});

const generatePackingListFlow = ai.defineFlow(
  {
    name: 'generatePackingListFlow',
    inputSchema: GeneratePackingListInputSchema,
    outputSchema: GeneratePackingListOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
