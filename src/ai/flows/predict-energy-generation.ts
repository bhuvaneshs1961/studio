'use server';

/**
 * @fileOverview Predicts energy generation from solar and wind sources using weather forecasts.
 *
 * - predictEnergyGeneration - A function that predicts energy generation.
 * - PredictEnergyGenerationInput - The input type for the predictEnergyGeneration function.
 * - PredictEnergyGenerationOutput - The return type for the predictEnergyGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictEnergyGenerationInputSchema = z.object({
  weatherForecast: z
    .string()
    .describe('Weather forecast data including temperature, wind speed, and solar irradiance.'),
  historicalData: z
    .string()
    .describe('Historical energy generation data for solar and wind sources.'),
  location: z.string().describe('The geographical location for energy prediction.'),
});

export type PredictEnergyGenerationInput = z.infer<
  typeof PredictEnergyGenerationInputSchema
>;

const PredictEnergyGenerationOutputSchema = z.object({
  solarEnergyPrediction: z
    .number()
    .describe('Predicted solar energy generation in kWh.'),
  windEnergyPrediction: z
    .number()
    .describe('Predicted wind energy generation in kWh.'),
  overallEnergyPrediction: z
    .number()
    .describe('Predicted overall energy generation in kWh from solar and wind.'),
  recommendations: z
    .string()
    .describe(
      'Recommendations for grid operations based on the energy generation prediction.'
    ),
});

export type PredictEnergyGenerationOutput = z.infer<
  typeof PredictEnergyGenerationOutputSchema
>;

export async function predictEnergyGeneration(
  input: PredictEnergyGenerationInput
): Promise<PredictEnergyGenerationOutput> {
  return predictEnergyGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictEnergyGenerationPrompt',
  input: {schema: PredictEnergyGenerationInputSchema},
  output: {schema: PredictEnergyGenerationOutputSchema},
  prompt: `You are an expert in predicting renewable energy generation.

  Based on the weather forecast, historical data, and location, predict the energy generation from solar and wind sources.

  Weather Forecast: {{{weatherForecast}}}
  Historical Data: {{{historicalData}}}
  Location: {{{location}}}

  Provide predictions for solar energy, wind energy, and overall energy generation, as well as recommendations for grid operations.
  Ensure the output is in JSON format.

  Here is some additional context regarding the schema for the output:
  {{outputSchemaDescription}}`,
});

const predictEnergyGenerationFlow = ai.defineFlow(
  {
    name: 'predictEnergyGenerationFlow',
    inputSchema: PredictEnergyGenerationInputSchema,
    outputSchema: PredictEnergyGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt({
      ...input,
      outputSchemaDescription: JSON.stringify(
        PredictEnergyGenerationOutputSchema.describe
      ),
    });
    return output!;
  }
);
