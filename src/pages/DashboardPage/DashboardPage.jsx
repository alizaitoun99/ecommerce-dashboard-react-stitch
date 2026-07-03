import CategoryPanel from "./CategoryPanel/CategoryPanel";
import DashboardMetricGrid from "./DashboardMetricGrid/DashboardMetricGrid";
import DashboardSidebar from "./DashboardSidebar/DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar/DashboardTopbar";
import OperationsPanel from "./OperationsPanel/OperationsPanel";
import OrdersTable from "./OrdersTable/OrdersTable";
import RevenuePanel from "./RevenuePanel/RevenuePanel";
import {
  categoryData,
  customerSegments,
  dashboardMetrics,
  inventoryAlerts,
  navigationItems,
  recentOrders,
  revenueData,
} from "./data/dashboard";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#faf5ee] text-[#3a302a]">
      <DashboardSidebar items={navigationItems} />
      <DashboardTopbar />

      <main className="px-4 py-6 md:px-6 lg:ml-[260px] lg:px-8 lg:py-8">
        <div className="mx-auto max-w-[1440px]">
          <section className="mb-6 flex flex-col justify-between gap-5 rounded-lg border border-[#d8d0c8]/70 bg-[#f6f0e8] p-6 shadow-[0_2px_16px_rgba(58,48,42,0.04)] md:p-8 xl:flex-row xl:items-end">
            <div className="max-w-3xl">
              <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.08em] text-[#8a4518]">
                Ecommerce command center
              </p>
              <h1 className="mt-3 font-[EB_Garamond] text-[42px] leading-[46px] text-[#3a302a] md:text-[56px] md:leading-[60px]">
                Dashboard overview
              </h1>
              <p className="mt-4 max-w-2xl font-[Manrope] text-base leading-7 text-[#605850]">
                Track revenue, order flow, inventory pressure, and customer quality
                from one warm, operational workspace.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <button className="rounded-lg bg-[#c2652a] px-5 py-3 font-[Manrope] text-sm font-semibold text-white shadow-[0_2px_16px_rgba(58,48,42,0.08)]">
                Export report
              </button>
              <button className="rounded-lg border border-[#d8d0c8] bg-white px-5 py-3 font-[Manrope] text-sm font-semibold text-[#3a302a]">
                Add product
              </button>
            </div>
          </section>

          <DashboardMetricGrid metrics={dashboardMetrics} />

          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <RevenuePanel data={revenueData} />
            <CategoryPanel data={categoryData} />
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-12">
            <OrdersTable orders={recentOrders} />
            <OperationsPanel alerts={inventoryAlerts} segments={customerSegments} />
          </div>
        </div>
      </main>
    </div>
  );
}
