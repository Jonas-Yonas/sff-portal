"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Building,
  MapPin,
  TrendingUp,
  AlertTriangle,
  Fuel,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data - in real app, this would come from API
const dashboardData = {
  stats: {
    totalStations: 42,
    activeStations: 35,
    pendingVerification: 7,
    suspendedStations: 3,
    totalMonthlyTransactions: 12500,
    totalFuelDispensed: 450000, // liters
  },
  recentActivity: [
    {
      station: "Mega Fuel Ikeja",
      action: "Registration Completed",
      time: "2 hours ago",
      status: "pending",
    },
    {
      station: "Capital Fuel Abuja",
      action: "Documents Verified",
      time: "4 hours ago",
      status: "approved",
    },
    {
      station: "New Horizon Ibadan",
      action: "Site Inspection",
      time: "Yesterday",
      status: "in-progress",
    },
    {
      station: "Port Harcourt Center",
      action: "Suspended",
      time: "2 days ago",
      status: "suspended",
    },
  ],
  locationStats: [
    { state: "Lagos", stations: 12, active: 10 },
    { state: "Abuja", stations: 8, active: 7 },
    { state: "Kano", stations: 6, active: 5 },
    { state: "Port Harcourt", stations: 5, active: 4 },
  ],
};

// const formatCurrency = (amount: number) => {
//   return new Intl.NumberFormat('en-ET', {
//     style: 'currency',
//     currency: 'ETB',
//     minimumFractionDigits: 0
//   }).format(amount);
// };

export function StationDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Stations</p>
                <p className="text-2xl font-bold mt-1">
                  {dashboardData.stats.totalStations}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-2">
              <div className="text-xs text-green-600 font-medium mr-2">
                {dashboardData.stats.activeStations} active
              </div>
              <div className="text-xs text-amber-600 font-medium">
                {dashboardData.stats.pendingVerification} pending
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Monthly Transactions</p>
                <p className="text-2xl font-bold mt-1">
                  {dashboardData.stats.totalMonthlyTransactions.toLocaleString()}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-green-100">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Fuel credit transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Fuel Dispensed</p>
                <p className="text-2xl font-bold mt-1">
                  {dashboardData.stats.totalFuelDispensed.toLocaleString()}L
                </p>
              </div>
              <div className="p-2 rounded-lg bg-purple-100">
                <Fuel className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Locations</p>
                <p className="text-2xl font-bold mt-1">
                  {dashboardData.locationStats.length}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-amber-100">
                <MapPin className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">States with stations</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Location Distribution */}
        <Card>
          <div className="p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Station Distribution
            </h3>
            <div className="space-y-4">
              {dashboardData.locationStats.map((location) => (
                <div
                  key={location.state}
                  className="flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{location.state}</span>
                      <span className="text-sm text-gray-600">
                        {location.active}/{location.stations} active
                      </span>
                    </div>
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{
                          width: `${
                            (location.active / location.stations) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <div className="p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {dashboardData.recentActivity.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{activity.station}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{activity.time}</p>
                    <Badge
                      className={`mt-1 ${
                        activity.status === "approved"
                          ? "bg-green-100 text-green-800"
                          : activity.status === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : activity.status === "suspended"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <div className="p-6">
          <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">
              <Building className="h-4 w-4 mr-2" />
              Register New Station
            </Button>
            <Button variant="outline">
              <MapPin className="h-4 w-4 mr-2" />
              Schedule Site Visit
            </Button>
            <Button variant="outline">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Generate Monthly Report
            </Button>
            <Button variant="outline">View All Documents</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
