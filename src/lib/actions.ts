'use server';

import { generatePackingList } from '@/ai/flows/generate-packing-list-from-history-and-prefs';
import { suggestPackingAdjustmentsBasedOnWeather } from '@/ai/flows/suggest-packing-adjustments-based-on-weather';
import { parsePackingList, stringifyPackingList } from '@/lib/utils';
import type { PackingList } from './types';

interface TripDetails {
  destination: string;
  tripType: string;
  duration?: number;
  activities?: string;
}

export async function generateListAction(
  details: TripDetails
): Promise<{ data?: PackingList; error?: string }> {
  try {
    // TODO: Replace with user data from Firestore
    const packingHistory = "User often packs for various trip types, including business trips to major cities and beach vacations. Frequently packs a laptop, chargers, a formal outfit, and casual wear. For vacations, user includes swimwear, sunscreen, and a good book.";
    const personalPreferences = "Prefers to travel light but efficiently. Values comfort and versatility in clothing. Needs a travel pillow for flights longer than 2 hours. Must have noise-cancelling headphones. Enjoys reading physical books.";

    const prompt = `Trip to ${details.destination} for a ${details.tripType} trip.
    ${details.duration ? `Duration: ${details.duration} days.` : ''}
    ${details.activities ? `Planned activities: ${details.activities}.` : ''}
    Generate a packing list in markdown format, with categories as ### headers and items as bullet points. Include quantities in parentheses, like (2).`;
    
    const result = await generatePackingList({
      packingHistory,
      personalPreferences,
      tripType: details.tripType,
      destination: details.destination,
    });

    if (!result.packingList) {
      return { error: 'The AI could not generate a packing list. Please try again.' };
    }
    
    const parsedList = parsePackingList(result.packingList);
    
    if (parsedList.length === 0) {
        return { error: 'The AI returned an empty or invalid list format. Please try again with more specific details.' };
    }

    return { data: parsedList };
  } catch (error) {
    console.error(error);
    return { error: 'An unexpected error occurred while generating the packing list.' };
  }
}

export async function getWeatherSuggestionsAction(
  packingList: PackingList,
  destination: string
): Promise<{ data?: PackingList; error?: string }> {
    try {
        // In a real app, you would fetch this from a weather API
        const weatherForecast = "The weather will be partly cloudy with a high of 75°F (24°C) and a low of 60°F (15°C). There's a 30% chance of rain on the second day.";
        
        const stringifiedList = stringifyPackingList(packingList);

        const result = await suggestPackingAdjustmentsBasedOnWeather({
            packingList: stringifiedList,
            destination,
            weatherForecast
        });

        if (!result.adjustedPackingList) {
            return { error: 'The AI could not generate weather suggestions. Please try again.' };
        }

        const parsedList = parsePackingList(result.adjustedPackingList);

        if (parsedList.length === 0) {
            return { error: 'The AI returned an empty or invalid list format for weather suggestions.' };
        }
        
        return { data: parsedList };

    } catch (error) {
        console.error(error);
        return { error: 'An unexpected error occurred while getting weather suggestions.' };
    }
}
