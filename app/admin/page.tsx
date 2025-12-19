import { ActiveLoansTable } from "@/components/admin/active-loans-table";
import { SimpleRepaymentDashboard } from "@/components/admin/simple-repayment-dashboard";
import { StatsOverview } from "@/components/admin/stats-overview";
import { DefaultRiskPanel } from "@/components/admin/default-risk-panel";

export default function BankAdminPage() {
  return (
    <div className="space-y-6 mx-auto">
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

      {/* AI Default Risk Panel */}
      <DefaultRiskPanel />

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
          {/* System Performance Card */}
          <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-4">System Performance</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm opacity-90">AI Model Uptime</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">99.9%</span>
                  <div className="h-2 w-24 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-green-400 w-4/5"></div>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm opacity-90">Avg Response Time</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">128ms</span>
                  <div className="text-sm opacity-90">Excellent</div>
                </div>
              </div>
              <div>
                <p className="text-sm opacity-90">Data Processing</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">12.4K/s</span>
                  <div className="text-sm opacity-90">Transactions</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border p-6">
            <h3 className="font-bold text-lg mb-4">Recent Limit Changes</h3>
            <div className="space-y-4">
              {[
                {
                  driver: "Chinedu Okafor",
                  change: "+ETB25,000",
                  time: "2 hours ago",
                  status: "approved",
                },
                {
                  driver: "Aisha Bello",
                  change: "No change",
                  time: "Yesterday",
                  status: "reviewed",
                },
                {
                  driver: "Emeka Nwosu",
                  change: "-$10,000",
                  time: "Yesterday",
                  status: "restricted",
                },
                {
                  driver: "Fatima Ahmed",
                  change: "+$15,000",
                  time: "2 days ago",
                  status: "approved",
                },
              ].map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{activity.driver}</p>
                    <p
                      className={`text-sm ${
                        activity.change.startsWith("+")
                          ? "text-green-600"
                          : activity.change.startsWith("-")
                          ? "text-red-600"
                          : "text-gray-600"
                      }`}
                    >
                      {activity.change}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{activity.time}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        activity.status === "approved"
                          ? "bg-green-100 text-green-800"
                          : activity.status === "restricted"
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
