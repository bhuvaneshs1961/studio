import { AppSidebar } from '@/components/layout/app-sidebar';
import { DashboardHeader } from '@/components/dashboard/header';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { PerformanceReports } from '@/components/dashboard/performance-reports';
import { EnergyPredictionCard } from '@/components/dashboard/energy-prediction-card';
import { DemandSupplyCard } from '@/components/dashboard/demand-supply-card';
import { EquipmentFailureCard } from '@/components/dashboard/equipment-failure-card';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8 !pb-0">
          <DashboardHeader />
          <main className="mt-6">
            <div className="grid gap-6">
              <OverviewCards />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <PerformanceReports />
                </div>
                <div className="space-y-6">
                  <EnergyPredictionCard />
                  <DemandSupplyCard />
                </div>
              </div>
              <EquipmentFailureCard />
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
