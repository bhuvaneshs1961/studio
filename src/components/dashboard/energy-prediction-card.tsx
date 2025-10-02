'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sun, Wind, Zap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { predictEnergyGenerationAction } from '@/app/actions';
import type { PredictEnergyGenerationOutput } from '@/ai/flows/predict-energy-generation';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  weatherForecast: z.string().min(10, 'Please provide more details for the weather forecast.'),
  historicalData: z.string().min(10, 'Please provide more details for historical data.'),
  location: z.string().min(2, 'Location is required.'),
});

export function EnergyPredictionCard() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PredictEnergyGenerationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weatherForecast: '',
      historicalData: '',
      location: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      setResult(null);
      const response = await predictEnergyGenerationAction(values);
      if (response.success && response.data) {
        setResult(response.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'Prediction Failed',
          description: response.error,
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Energy Generation Prediction</CardTitle>
        <CardDescription>
          Predict solar and wind generation using weather forecasts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!result && !isPending && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="weatherForecast"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weather Forecast</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Sunny, 25°C, wind 15km/h, high solar irradiance" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Historical Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Average solar output 500 MWh in similar conditions" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., California, USA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? <Loader2 className="animate-spin" /> : 'Predict Generation'}
              </Button>
            </form>
          </Form>
        )}
        {isPending && (
          <div className="flex h-60 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <Sun className="mx-auto h-6 w-6 text-yellow-500" />
                <p className="text-xs text-muted-foreground">Solar</p>
                <p className="font-bold">{result.solarEnergyPrediction.toLocaleString()} kWh</p>
              </div>
              <div>
                <Wind className="mx-auto h-6 w-6 text-blue-400" />
                <p className="text-xs text-muted-foreground">Wind</p>
                <p className="font-bold">{result.windEnergyPrediction.toLocaleString()} kWh</p>
              </div>
              <div>
                <Zap className="mx-auto h-6 w-6 text-green-500" />
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="font-bold">{result.overallEnergyPrediction.toLocaleString()} kWh</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold">Recommendations:</h4>
              <p className="text-sm text-muted-foreground">{result.recommendations}</p>
            </div>
            <Button variant="outline" onClick={() => setResult(null)} className="w-full">
              New Prediction
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
