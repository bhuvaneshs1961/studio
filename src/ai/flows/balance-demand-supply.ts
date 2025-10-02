'use server';

/**
 * @fileOverview A flow for balancing demand and supply in a smart grid.
 *
 * - balanceDemandSupply - A function that analyzes demand and supply in real-time and provides recommendations.
 * - BalanceDemandSupplyInput - The input type for the balanceDemandSupply function.
 * - BalanceDemandSupplyOutput - The return type for the balanceDemandSupply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BalanceDemandSupplyInputSchema = z.object({
  currentDemand: z.number().describe('The current energy demand in MW.'),
  currentSupply: z.number().describe('The current energy supply in MW.'),
  renewableSupply: z.number().describe('The current renewable energy supply in MW.'),
  storageLevel: z.number().describe('The current energy storage level in MWh.'),
  'load sheddingCapacity': z.number().describe('The available load shedding capacity in MW.'),
  'evChargingCapacity': z.number().describe('The available EV charging capacity in MW.'),
});
export type BalanceDemandSupplyInput = z.infer<typeof BalanceDemandSupplyInputSchema>;

const BalanceDemandSupplyOutputSchema = z.object({
  recommendations: z.string().describe('Recommendations for energy storage, load shedding, and smart charging of electric vehicles.'),
  gridStability: z.string().describe('An assessment of current grid stability.'),
});
export type BalanceDemandSupplyOutput = z.infer<typeof BalanceDemandSupplyOutputSchema>;

export async function balanceDemandSupply(input: BalanceDemandSupplyInput): Promise<BalanceDemandSupplyOutput> {
  return balanceDemandSupplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'balanceDemandSupplyPrompt',
  input: {schema: BalanceDemandSupplyInputSchema},
  output: {schema: BalanceDemandSupplyOutputSchema},
  prompt: `You are an expert smart grid operator.

You will analyze the current energy demand and supply, and provide recommendations for energy storage, load shedding, and smart charging of electric vehicles to maintain grid stability.

Current Demand: {{{currentDemand}}} MW
Current Supply: {{{currentSupply}}} MW
Renewable Supply: {{{renewableSupply}}} MW
Storage Level: {{{storageLevel}}} MWh
Load Shedding Capacity: {{{loadSheddingCapacity}}} MW
EV Charging Capacity: {{{evChargingCapacity}}} MW

Provide clear and actionable recommendations for:
- Energy Storage: Should energy be stored or released?
- Load Shedding: Should load shedding be initiated? If so, how much?
- Smart Charging of EVs: Should EV charging be encouraged or discouraged? 

Also, provide a brief assessment of the current grid stability based on the provided data.
`,
});

const balanceDemandSupplyFlow = ai.defineFlow(
  {
    name: 'balanceDemandSupplyFlow',
    inputSchema: BalanceDemandSupplyInputSchema,
    outputSchema: BalanceDemandSupplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
