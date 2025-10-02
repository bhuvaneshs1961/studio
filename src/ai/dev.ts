import { config } from 'dotenv';
config();

import '@/ai/flows/predict-energy-generation.ts';
import '@/ai/flows/predict-equipment-failures.ts';
import '@/ai/flows/balance-demand-supply.ts';