import { config } from 'dotenv';
config();

import '@/ai/flows/generate-packing-list-from-history-and-prefs.ts';
import '@/ai/flows/suggest-packing-adjustments-based-on-weather.ts';