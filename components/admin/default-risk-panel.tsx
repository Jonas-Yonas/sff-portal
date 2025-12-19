"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingUp, Shield, User, Zap } from "lucide-react";

interface RiskDriver {
  id: string;
  name: string;
  loanAmount: number;
  riskScore: number;
  lastPaymentDaysAgo: number;
  predictedDefaultProbability: number;
  alerts: string[];
}

export function DefaultRiskPanel() {
  // Mock data - In real app, this would come from API
  const highRiskDrivers: RiskDriver[] = [
    {
      id: "DRV-7845",
      name: "Chidi Okonkwo",
      loanAmount: 45000,
      riskScore: 32,
      lastPaymentDaysAgo: 8,
      predictedDefaultProbability: 78,
      alerts: [
        "Late payment trend",
        "High fuel consumption",
        "Unusual location pattern",
      ],
    },
    {
      id: "DRV-9123",
      name: "Amina Yusuf",
      loanAmount: 32000,
      riskScore: 41,
      lastPaymentDaysAgo: 12,
      predictedDefaultProbability: 65,
      alerts: ["Payment missed", "Multiple late payments"],
    },
    {
      id: "DRV-6712",
      name: "Tunde Adebayo",
      loanAmount: 55000,
      riskScore: 28,
      lastPaymentDaysAgo: 5,
      predictedDefaultProbability: 82,
      alerts: ["Rapid credit usage", "Declining repayment rate"],
    },
    {
      id: "DRV-3456",
      name: "Grace Chukwu",
      loanAmount: 28000,
      riskScore: 48,
      lastPaymentDaysAgo: 15,
      predictedDefaultProbability: 58,
      alerts: ["Payment pattern change"],
    },
  ];

  const systemMetrics = {
    totalHighRisk: 8,
    totalMediumRisk: 23,
    totalLowRisk: 111,
    aiAccuracy: 92.4,
    avgInterventionSuccess: 76.8,
    alertsTriggeredToday: 12,
  };

  const getRiskColor = (score: number) => {
    if (score <= 30) return "text-red-600 bg-red-50";
    if (score <= 50) return "text-amber-600 bg-amber-50";
    return "text-green-600 bg-green-50";
  };

  const getRiskLabel = (score: number) => {
    if (score <= 30) return "High Risk";
    if (score <= 50) return "Medium Risk";
    return "Low Risk";
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ET", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-100">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold">AI Default Risk Detection</h2>
          </div>
          <p className="text-gray-600 mt-2">
            Predictive analytics to identify and prevent potential defaults
            before they occur
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            <Zap className="h-3 w-3 mr-1" />
            Real-time AI Analysis
          </Badge>
        </div>
      </div>

      {/* Risk Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">High Risk Drivers</p>
                <p className="text-2xl font-bold mt-1 text-red-600">
                  {systemMetrics.totalHighRisk}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">AI Model Accuracy</p>
                <p className="text-2xl font-bold mt-1 text-green-600">
                  {systemMetrics.aiAccuracy}%
                </p>
              </div>
              <div className="p-2 rounded-lg bg-green-100">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Based on historical data
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Intervention Success</p>
                <p className="text-2xl font-bold mt-1 text-blue-600">
                  {systemMetrics.avgInterventionSuccess}%
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Default prevention rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Today&apos;s Alerts</p>
                <p className="text-2xl font-bold mt-1 text-amber-600">
                  {systemMetrics.alertsTriggeredToday}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-amber-100">
                <Zap className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">AI-generated warnings</p>
          </CardContent>
        </Card>
      </div>

      {/* High Risk Drivers Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>High-Risk Drivers Requiring Attention</span>
            <Badge variant="destructive">
              {highRiskDrivers.length} Critical
            </Badge>
          </CardTitle>
          <CardDescription>
            AI has identified these drivers as having high probability of
            default
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Driver
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Risk Score
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Loan Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Last Payment
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Default Probability
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    AI Alerts
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {highRiskDrivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium">{driver.name}</p>
                          <p className="text-sm text-gray-500">{driver.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getRiskColor(driver.riskScore)}>
                        {driver.riskScore} - {getRiskLabel(driver.riskScore)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 font-medium">
                      {formatCurrency(driver.loanAmount)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div
                          className={`h-2 w-2 rounded-full mr-2 ${
                            driver.lastPaymentDaysAgo <= 3
                              ? "bg-green-500"
                              : driver.lastPaymentDaysAgo <= 7
                              ? "bg-amber-500"
                              : "bg-red-500"
                          }`}
                        />
                        <span>{driver.lastPaymentDaysAgo} days ago</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {driver.predictedDefaultProbability}%
                          </span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              driver.predictedDefaultProbability > 70
                                ? "bg-red-500"
                                : driver.predictedDefaultProbability > 50
                                ? "bg-amber-500"
                                : "bg-green-500"
                            }`}
                            style={{
                              width: `${driver.predictedDefaultProbability}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        {driver.alerts.slice(0, 2).map((alert, idx) => (
                          <div key={idx} className="flex items-start">
                            <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 mr-2 shrink-0" />
                            <span className="text-xs text-gray-600">
                              {alert}
                            </span>
                          </div>
                        ))}
                        {driver.alerts.length > 2 && (
                          <span className="text-xs text-gray-500">
                            +{driver.alerts.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="text-xs">
                          Contact
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="text-xs"
                        >
                          Restrict
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* AI Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              AI Risk Factors Analysis
            </CardTitle>
            <CardDescription>
              Key factors contributing to high risk scores
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { factor: "Late Payment Trend", impact: 35, drivers: 42 },
                { factor: "High Credit Utilization", impact: 28, drivers: 31 },
                { factor: "Location Anomalies", impact: 18, drivers: 23 },
                { factor: "Fuel Consumption Spike", impact: 12, drivers: 15 },
                { factor: "Repayment Pattern Change", impact: 7, drivers: 9 },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium">{item.factor}</p>
                    <p className="text-sm text-gray-500">
                      {item.drivers} drivers affected
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-amber-600">{item.impact}%</p>
                    <p className="text-sm text-gray-500">Impact weight</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Recommended Actions
            </CardTitle>
            <CardDescription>
              AI-suggested interventions to reduce risk
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-100">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Proactive Communication</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Contact high-risk drivers with payment reminders and
                      flexible repayment options.
                      <span className="block font-medium mt-1 text-green-700">
                        Expected Success: 68%
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-100">
                    <Shield className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">
                      Temporary Credit Restriction
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Limit fuel credit for drivers showing consistent late
                      payments until repayment improves.
                      <span className="block font-medium mt-1 text-blue-700">
                        Expected Success: 82%
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-100">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Payment Plan Restructuring</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Offer smaller, more frequent payments to drivers
                      struggling with current repayment schedule.
                      <span className="block font-medium mt-1 text-amber-700">
                        Expected Success: 74%
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
