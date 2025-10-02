'use server';

/**
 * @fileOverview Predicts equipment failures in the grid infrastructure and suggests proactive maintenance.
 *
 * - predictEquipmentFailure - Predicts equipment failures and suggests maintenance.
 * - PredictEquipmentFailureInput - The input type for the predictEquipmentFailure function.
 * - PredictEquipmentFailureOutput - The return type for the predictEquipmentFailure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictEquipmentFailureInputSchema = z.object({
  equipmentType: z.string().describe('The type of equipment to predict failure for (e.g., transformer, circuit breaker).'),
  maintenanceHistory: z.string().describe('A summary of the maintenance history of the equipment.'),
  sensorData: z.string().describe('Real-time sensor data from the equipment (e.g., temperature, vibration, oil levels).'),
  environmentalConditions: z.string().describe('Environmental conditions affecting the equipment (e.g., humidity, temperature, weather).'),
});
export type PredictEquipmentFailureInput = z.infer<typeof PredictEquipmentFailureInputSchema>;

const PredictEquipmentFailureOutputSchema = z.object({
  failurePrediction: z.boolean().describe('Whether the equipment is predicted to fail.'),
  failureReason: z.string().describe('The predicted reason for the failure.'),
  suggestedMaintenance: z.string().describe('Suggested proactive maintenance actions to prevent the failure.'),
  confidenceLevel: z.number().describe('Confidence level of the failure prediction (0-1).'),
});
export type PredictEquipmentFailureOutput = z.infer<typeof PredictEquipmentFailureOutputSchema>;

export async function predictEquipmentFailure(input: PredictEquipmentFailureInput): Promise<PredictEquipmentFailureOutput> {
  return predictEquipmentFailureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictEquipmentFailurePrompt',
  input: {schema: PredictEquipmentFailureInputSchema},
  output: {schema: PredictEquipmentFailureOutputSchema},
  prompt: `You are an expert maintenance engineer specializing in predicting equipment failures in smart grids.

You will use the provided information to predict potential equipment failures and suggest proactive maintenance actions.

Consider the following factors:
- Equipment Type: {{{equipmentType}}}
- Maintenance History: {{{maintenanceHistory}}}
- Sensor Data: {{{sensorData}}}
- Environmental Conditions: {{{environmentalConditions}}}

Based on this information, determine if the equipment is likely to fail, the reason for the failure, suggested maintenance actions, and a confidence level.
`,
});

const predictEquipmentFailureFlow = ai.defineFlow(
  {
    name: 'predictEquipmentFailureFlow',
    inputSchema: PredictEquipmentFailureInputSchema,
    outputSchema: PredictEquipmentFailureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
