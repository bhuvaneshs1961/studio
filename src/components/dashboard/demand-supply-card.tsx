'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Zap, ArrowDown, ArrowUp } from 'lucide-react';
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
import { balanceDemandSupplyAction } from '@/app/actions';
import type { BalanceDemandSupplyOutput } from '@/ai/flows/balance-demand-supply';

const formSchema = z.object({
  currentDemand: z.coerce.number().min(0, "Demand must be positive."),
  currentSupply: z.coerce.number().min(0, "Supply must be positive."),
  renewableSupply: z.coerce.number().min(0, "Renewable supply must be positive."),
  storageLevel: z.coerce.number().min(0, "Storage level must be positive."),
  'load sheddingCapacity': z.coerce.number().min(0, "Capacity must be positive."),
  'evChargingCapacity': z.coerce.number().min(0, "Capacity must be positive."),
});

export function DemandSupplyCard() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<BalanceDemandSupplyOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentDemand: 1200,
      currentSupply: 1100,
      renewableSupply: 600,
      storageLevel: 300,
      'load sheddingCapacity': 100,
      'evChargingCapacity': 150
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      setResult(null);
      const response = await balanceDemandSupplyAction(values);
      if (response.success && response.data) {
        setResult(response.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: response.error,
        });
      }
    });
  };

  const InfoField = ({ label, icon, value, unit }: { label: string, icon: React.ElementType, value: number, unit: string }) => (
    <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
            <icon className="h-4 w-4" />
            <span>{label}</span>
        </div>
        <span className="font-medium">{value} {unit}</span>
    </div>
  );

  if (result || isPending) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Demand & Supply Balance</CardTitle>
          <CardDescription>Real-time grid balancing recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
          {isPending && (
            <div className="flex h-60 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold">Grid Stability:</h4>
                <p className="text-sm text-muted-foreground">{result.gridStability}</p>
              </div>
              <div>
                <h4 className="font-semibold">Recommendations:</h4>
                <p className="text-sm text-muted-foreground">{result.recommendations}</p>
              </div>
              <Button variant="outline" onClick={() => setResult(null)} className="w-full">
                New Analysis
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Demand & Supply Balance</CardTitle>
        <CardDescription>Analyze real-time grid data for recommendations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="currentDemand"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Demand (MW)</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="currentSupply"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Supply (MW)</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            {/* Can add other fields if needed, or keep them as advanced options */}
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? <Loader2 className="animate-spin" /> : 'Analyze & Recommend'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
