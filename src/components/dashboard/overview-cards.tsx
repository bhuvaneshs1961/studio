import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ShieldCheck, Zap, Leaf, AlertTriangle } from 'lucide-react';

const overviewData = [
  {
    title: 'Grid Stability',
    value: 'Optimal',
    icon: ShieldCheck,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10'
  },
  {
    title: 'Total Generation',
    value: '1,250 MWh',
    icon: Zap,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10'
  },
  {
    title: 'Carbon Savings',
    value: '620 Tons CO₂',
    icon: Leaf,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10'
  },
  {
    title: 'Active Alerts',
    value: '2',
    icon: AlertTriangle,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10'
  },
];

export function OverviewCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {overviewData.map((item, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.bgColor}`}>
                <item.icon className={`h-4 w-4 ${item.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">
              {index === 1 && '+20.1% from last month'}
              {index === 2 && 'Equivalent to 135 cars off the road'}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
