import { ActiveLoansTable } from "@/components/admin/active-loans-table";
import { SimpleRepaymentDashboard } from "@/components/admin/simple-repayment-dashboard";
import { StatsOverview } from "@/components/admin/stats-overview";

export default function BankAdminPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Bank Administration Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Manage fuel credit loans, monitor repayment rates, and assess default
          risks in real-time.
        </p>
      </div>

      {/* Stats Overview */}
      <StatsOverview />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Loans Table */}
          <div className="bg-white rounded-xl border p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Active Loans</h2>
                <p className="text-gray-600">
                  Real-time monitoring of all active fuel credit loans
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">142 loans active</span>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
              </div>
            </div>
            <ActiveLoansTable />
          </div>

          {/* Simple Repayment Dashboard */}
          <SimpleRepaymentDashboard />
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          {/* Placeholder for Default Risk Panel */}
          <div className="bg-white rounded-xl border p-6">
            <h3 className="font-bold text-lg mb-4">Default Risk Panel</h3>
            <p className="text-gray-600">
              Coming soon - AI-powered risk assessment
            </p>
          </div>

          {/* Placeholder for Credit Limit Manager */}
          <div className="bg-white rounded-xl border p-6">
            <h3 className="font-bold text-lg mb-4">Credit Limit Manager</h3>
            <p className="text-gray-600">
              Coming soon - Set per-driver credit limits
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
