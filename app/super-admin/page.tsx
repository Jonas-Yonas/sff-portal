import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Shield,
  Users,
  Building,
  Fuel,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

export default function SuperAdminPage() {
  const systemStats = [
    { label: "Total Drivers", value: "12,847", icon: Users, change: "+12%" },
    { label: "Total Stations", value: "348", icon: Building, change: "+8%" },
    {
      label: "Station Anomalies",
      value: "7",
      icon: AlertTriangle,
      change: "-2",
    },
    { label: "Fuel Financed", value: "128,450L", icon: Fuel, change: "+15%" },
    { label: "Active Banks", value: "6", icon: Shield, change: "+1" },
    { label: "System Uptime", value: "99.9%", icon: BarChart3, change: "0%" },
    {
      label: "High Risk Alerts",
      value: "24",
      icon: AlertTriangle,
      change: "-3",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Super Administration Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          System-wide monitoring, policy controls, and risk management across
          all banks and agents.
        </p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {systemStats.map((stat, index) => {
          const Icon = stat.icon;
          const isPositive =
            !stat.label.includes("Risk") && !stat.change.includes("-");

          return (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div
                    className={`p-2 rounded-lg ${
                      stat.label.includes("Risk")
                        ? "bg-red-100"
                        : stat.label.includes("Uptime")
                        ? "bg-green-100"
                        : "bg-purple-100"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        stat.label.includes("Risk")
                          ? "text-red-600"
                          : stat.label.includes("Uptime")
                          ? "text-green-600"
                          : "text-purple-600"
                      }`}
                    />
                  </div>
                  <div
                    className={`text-sm font-medium px-2 py-1 rounded-full ${
                      isPositive
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Coming Soon Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Risk Dashboard</CardTitle>
            <CardDescription>
              High-risk drivers and station anomalies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">
                Risk Dashboard
              </h3>
              <p className="text-gray-600 mt-2">
                Coming soon - AI-powered risk analytics
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bank Performance</CardTitle>
            <CardDescription>
              Compare metrics across partner banks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">
                Bank Comparison
              </h3>
              <p className="text-gray-600 mt-2">
                Coming soon - Multi-bank analytics
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Policy Controls</CardTitle>
          <CardDescription>
            Scoring rules, global limits, and fuel price configuration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 mb-4">
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">
              Policy Management
            </h3>
            <p className="text-gray-600 mt-2">
              Coming soon - System-wide policy controls
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
