// @/app/actions.ts
'use server';

import {
  predictEnergyGeneration,
  PredictEnergyGenerationInput,
} from '@/ai/flows/predict-energy-generation';
import {
  balanceDemandSupply,
  BalanceDemandSupplyInput,
} from '@/ai/flows/balance-demand-supply';
import {
  predictEquipmentFailure,
  PredictEquipmentFailureInput,
} from '@/ai/flows/predict-equipment-failures';
import { z } from 'zod';

const PredictEnergyGenerationInputSchema = z.object({
  weatherForecast: z.string().min(1, 'Weather forecast is required.'),
  historicalData: z.string().min(1, 'Historical data is required.'),
  location: z.string().min(1, 'Location is required.'),
});

const BalanceDemandSupplyInputSchema = z.object({
    currentDemand: z.coerce.number(),
    currentSupply: z.coerce.number(),
    renewableSupply: z.coerce.number(),
    storageLevel: z.coerce.number(),
    'load sheddingCapacity': z.coerce.number(),
    'evChargingCapacity': z.coerce.number(),
});

const PredictEquipmentFailureInputSchema = z.object({
  equipmentType: z.string().min(1, 'Equipment type is required.'),
  maintenanceHistory: z.string().min(1, 'Maintenance history is required.'),
  sensorData: z.string().min(1, 'Sensor data is required.'),
  environmentalConditions: z.string().min(1, 'Environmental conditions are required.'),
});

export async function predictEnergyGenerationAction(input: PredictEnergyGenerationInput) {
    const validatedInput = PredictEnergyGenerationInputSchema.parse(input);
    try {
        const result = await predictEnergyGeneration(validatedInput);
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: 'Failed to predict energy generation.' };
    }
}

export async function balanceDemandSupplyAction(input: BalanceDemandSupplyInput) {
    const validatedInput = BalanceDemandSupplyInputSchema.parse(input);
    try {
        const result = await balanceDemandSupply(validatedInput);
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: 'Failed to balance demand and supply.' };
    }
}

export async function predictEquipmentFailureAction(input: PredictEquipmentFailureInput) {
    const validatedInput = PredictEquipmentFailureInputSchema.parse(input);
    try {
        const result = await predictEquipmentFailure(validatedInput);
        return { success: true, data: result };
    } catch (error) {
        return { success: false, error: 'Failed to predict equipment failure.' };
    }
}
