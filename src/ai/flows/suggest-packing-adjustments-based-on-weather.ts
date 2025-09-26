'use server';

/**
 * @fileOverview Adjusts packing list based on weather conditions at the destination.
 *
 * - suggestPackingAdjustmentsBasedOnWeather - A function that suggests packing adjustments based on weather.
 * - SuggestPackingAdjustmentsBasedOnWeatherInput - The input type for the suggestPackingAdjustmentsBasedOnWeather function.
 * - SuggestPackingAdjustmentsBasedOnWeatherOutput - The return type for the suggestPackingAdjustmentsBasedOnWeather function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPackingAdjustmentsBasedOnWeatherInputSchema = z.object({
  packingList: z
    .string()
    .describe('The current packing list as a string.'),
  destination: z.string().describe('The destination of the trip.'),
  weatherForecast: z
    .string()
    .describe('The weather forecast for the destination.'),
});
export type SuggestPackingAdjustmentsBasedOnWeatherInput = z.infer<
  typeof SuggestPackingAdjustmentsBasedOnWeatherInputSchema
>;

const SuggestPackingAdjustmentsBasedOnWeatherOutputSchema = z.object({
  adjustedPackingList: z
    .string()
    .describe('The adjusted packing list based on the weather forecast.'),
});
export type SuggestPackingAdjustmentsBasedOnWeatherOutput = z.infer<
  typeof SuggestPackingAdjustmentsBasedOnWeatherOutputSchema
>;

export async function suggestPackingAdjustmentsBasedOnWeather(
  input: SuggestPackingAdjustmentsBasedOnWeatherInput
): Promise<SuggestPackingAdjustmentsBasedOnWeatherOutput> {
  return suggestPackingAdjustmentsBasedOnWeatherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPackingAdjustmentsBasedOnWeatherPrompt',
  input: {schema: SuggestPackingAdjustmentsBasedOnWeatherInputSchema},
  output: {schema: SuggestPackingAdjustmentsBasedOnWeatherOutputSchema},
  prompt: `You are a packing assistant expert. Given the current packing list and weather forecast, suggest adjustments to the packing list.

Current Packing List: {{{packingList}}}
Destination: {{{destination}}}
Weather Forecast: {{{weatherForecast}}}

Adjusted Packing List:`,
});

const suggestPackingAdjustmentsBasedOnWeatherFlow = ai.defineFlow(
  {
    name: 'suggestPackingAdjustmentsBasedOnWeatherFlow',
    inputSchema: SuggestPackingAdjustmentsBasedOnWeatherInputSchema,
    outputSchema: SuggestPackingAdjustmentsBasedOnWeatherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
