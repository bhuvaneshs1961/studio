'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wrench, Shield, ShieldAlert, CheckCircle2 } from 'lucide-react';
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
import { predictEquipmentFailureAction } from '@/app/actions';
import type { PredictEquipmentFailureOutput } from '@/ai/flows/predict-equipment-failures';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

const formSchema = z.object({
  equipmentType: z.string().min(3, 'Equipment type is required.'),
  maintenanceHistory: z.string().min(10, 'Please provide more maintenance details.'),
  sensorData: z.string().min(10, 'Please provide more sensor data details.'),
  environmentalConditions: z.string().min(10, 'Please provide more environmental details.'),
});

export function EquipmentFailureCard() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PredictEquipmentFailureOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      equipmentType: 'Transformer TX-481',
      maintenanceHistory: 'Last serviced 6 months ago. Oil levels checked.',
      sensorData: 'Temperature: 75°C, Vibration: 0.2g, Oil pressure: normal',
      environmentalConditions: 'Humidity: 60%, Ambient Temp: 30°C, Sunny',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      setResult(null);
      const response = await predictEquipmentFailureAction(values);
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
        <CardTitle>Equipment Failure Prediction</CardTitle>
        <CardDescription>
          Predict infrastructure failures and get proactive maintenance suggestions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="equipmentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Equipment Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Transformer, Circuit Breaker" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="maintenanceHistory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maintenance History</FormLabel>
                      <FormControl>
                        <Textarea rows={2} placeholder="e.g., Last serviced 6 months ago..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="sensorData"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sensor Data</FormLabel>
                      <FormControl>
                        <Textarea rows={2} placeholder="e.g., Temperature: 75°C, Vibration: 0.2g" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="environmentalConditions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Environmental Conditions</FormLabel>
                      <FormControl>
                        <Textarea rows={2} placeholder="e.g., Humidity: 60%, Ambient Temp: 30°C" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isPending} className="w-full">
                  {isPending ? <Loader2 className="animate-spin" /> : 'Predict Failure Risk'}
                </Button>
                 {result && (
                    <Button variant="outline" onClick={() => setResult(null)} className="w-full">
                        New Prediction
                    </Button>
                )}
              </form>
            </Form>
          </div>
          <div className="flex items-center justify-center rounded-lg bg-muted/50 p-6">
            {isPending && <Loader2 className="h-10 w-10 animate-spin text-primary" />}
            {!isPending && !result && (
                <div className="text-center text-muted-foreground">
                    <Wrench className="mx-auto h-12 w-12" />
                    <p className="mt-2">Prediction results will be shown here.</p>
                </div>
            )}
            {result && (
                <div className="w-full space-y-4 text-center">
                    {result.failurePrediction ? (
                        <ShieldAlert className="mx-auto h-16 w-16 text-destructive" />
                    ) : (
                        <Shield className="mx-auto h-16 w-16 text-green-500" />
                    )}
                    <h3 className="text-lg font-bold">
                        {result.failurePrediction ? 'Failure Predicted' : 'No Failure Predicted'}
                    </h3>
                    
                    <div className='text-left space-y-4'>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium">Confidence</span>
                                <span className="text-sm font-bold text-primary">{Math.round(result.confidenceLevel * 100)}%</span>
                            </div>
                            <Progress value={result.confidenceLevel * 100} />
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm">Reason:</h4>
                            <p className="text-sm text-muted-foreground">{result.failureReason}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm">Suggested Maintenance:</h4>
                            <p className="text-sm text-muted-foreground">{result.suggestedMaintenance}</p>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
