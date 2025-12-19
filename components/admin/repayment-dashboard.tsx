"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TrendingUp, TrendingDown, Download, Filter } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useQuery } from "@tanstack/react-query";

// Install Select component if not already
// npx shadcn@latest add select

// Mock data for charts
const repaymentTrendData = [
  { month: "Jan", repayment: 88, target: 90 },
  { month: "Feb", repayment: 89, target: 90 },
  { month: "Mar", repayment: 91, target: 90 },
  { month: "Apr", repayment: 90, target: 90 },
  { month: "May", repayment: 92, target: 90 },
  { month: "Jun", repayment: 93, target: 90 },
  { month: "Jul", repayment: 94, target: 90 },
  { month: "Aug", repayment: 93, target: 90 },
  { month: "Sep", repayment: 94, target: 90 },
  { month: "Oct", repayment: 95, target: 90 },
  { month: "Nov", repayment: 94, target: 90 },
  { month: "Dec", repayment: 95, target: 90 },
];

const dailyRepaymentData = [
  { day: "Mon", amount: 420000, count: 45 },
  { day: "Tue", amount: 520000, count: 58 },
  { day: "Wed", amount: 480000, count: 52 },
  { day: "Thu", amount: 610000, count: 68 },
  { day: "Fri", amount: 580000, count: 62 },
  { day: "Sat", amount: 390000, count: 42 },
  { day: "Sun", amount: 310000, count: 35 },
];

const repaymentStatusData = [
  { name: "On Time", value: 78, color: "#10b981" },
  { name: "1-3 Days Late", value: 15, color: "#f59e0b" },
  { name: "4-7 Days Late", value: 5, color: "#f97316" },
  { name: ">7 Days Late", value: 2, color: "#ef4444" },
];

const driverPerformanceData = [
  { name: "Top 20%", repayment: 98, count: 178 },
  { name: "Middle 60%", repayment: 92, count: 534 },
  { name: "Bottom 20%", repayment: 82, count: 178 },
];

export function RepaymentDashboard() {
  const { data: repaymentStats, isLoading } = useQuery({
    queryKey: ["repayment-stats"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return {
        currentRate: 94.3,
        previousRate: 92.2,
        totalRepaid: 3285000,
        avgDelay: 1.8,
        onTimeRate: 78,
      };
    },
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-100 rounded animate-pulse"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Repayment Analytics</h2>
          <p className="text-gray-600">
            Track repayment rates, patterns, and performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="30days">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="1year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Current Rate</p>
                <p className="text-2xl font-bold mt-1">
                  {repaymentStats?.currentRate}%
                </p>
              </div>
              <div
                className={`p-2 rounded-lg ${
                  (repaymentStats?.currentRate || 0) >
                  (repaymentStats?.previousRate || 0)
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {(repaymentStats?.currentRate || 0) >
                (repaymentStats?.previousRate || 0) ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <TrendingDown className="h-5 w-5" />
                )}
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              <span
                className={
                  (repaymentStats?.currentRate || 0) >
                  (repaymentStats?.previousRate || 0)
                    ? "text-green-600"
                    : "text-red-600"
                }
              >
                {(repaymentStats?.currentRate || 0) >
                (repaymentStats?.previousRate || 0)
                  ? "+"
                  : ""}
                {(
                  (repaymentStats?.currentRate || 0) -
                  (repaymentStats?.previousRate || 0)
                ).toFixed(1)}
                %
              </span>{" "}
              from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-500">Total Repaid</p>
              <p className="text-2xl font-bold mt-1">
                ₦{((repaymentStats?.totalRepaid || 0) / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="mt-2 text-sm text-gray-600">This month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-500">Avg. Delay</p>
              <p className="text-2xl font-bold mt-1">
                {repaymentStats?.avgDelay} days
              </p>
            </div>
            <div className="mt-2 text-sm text-gray-600">Across all loans</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-500">On-Time Rate</p>
              <p className="text-2xl font-bold mt-1">
                {repaymentStats?.onTimeRate}%
              </p>
            </div>
            <div className="mt-2 text-sm text-gray-600">Of all repayments</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-500">Target</p>
              <p className="text-2xl font-bold mt-1">90%</p>
            </div>
            <div className="mt-2 text-sm text-gray-600">Monthly goal</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Tabs */}
      <Tabs defaultValue="trend" className="w-full">
        <TabsList className="grid grid-cols-4 w-full max-w-md">
          <TabsTrigger value="trend">Trend Analysis</TabsTrigger>
          <TabsTrigger value="daily">Daily Volume</TabsTrigger>
          <TabsTrigger value="status">Status Breakdown</TabsTrigger>
          <TabsTrigger value="performance">Driver Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="trend" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Repayment Trend</CardTitle>
              <CardDescription>
                12-month repayment rate vs target
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={repaymentTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" />
                    <YAxis
                      label={{
                        value: "Repayment %",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <Tooltip
                      formatter={(value) => [`${value}%`, "Rate"]}
                      labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="repayment"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Actual Repayment"
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#94a3b8"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Target"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="daily" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Daily Repayment Volume</CardTitle>
              <CardDescription>
                Amount and count of daily repayments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyRepaymentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" />
                    <YAxis
                      yAxisId="left"
                      label={{
                        value: "Amount (₦)",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      label={{
                        value: "Count",
                        angle: 90,
                        position: "insideRight",
                      }}
                    />
                    <Tooltip
                      formatter={(value, name) => {
                        if (name === "amount")
                          return [
                            `₦${Number(value).toLocaleString()}`,
                            "Amount",
                          ];
                        if (name === "count") return [value, "Count"];
                        return [value, name];
                      }}
                    />
                    <Bar
                      yAxisId="left"
                      dataKey="amount"
                      fill="#3b82f6"
                      name="Amount"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      yAxisId="right"
                      dataKey="count"
                      fill="#10b981"
                      name="Count"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="status" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Repayment Status Distribution</CardTitle>
                <CardDescription>
                  Breakdown of repayment timeliness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={repaymentStatusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {repaymentStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`${value}%`, "Percentage"]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Status Breakdown Details</CardTitle>
                <CardDescription>
                  Detailed view of each repayment category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {repaymentStatusData.map((status, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center">
                        <div
                          className="w-3 h-3 rounded-full mr-3"
                          style={{ backgroundColor: status.color }}
                        />
                        <div>
                          <p className="font-medium">{status.name}</p>
                          <p className="text-sm text-gray-600">
                            {status.value}% of total repayments
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{status.value}%</p>
                        <p className="text-sm text-gray-600">
                          Approx. {Math.round((status.value / 100) * 890)}{" "}
                          drivers
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Insight</p>
                  <p className="text-sm text-blue-700 mt-1">
                    78% of drivers repay on time. Focus intervention efforts on
                    the 7% that are more than 3 days late.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Driver Performance Tiers</CardTitle>
              <CardDescription>
                Repayment rates by driver performance segments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={driverPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" />
                    <YAxis
                      label={{
                        value: "Repayment Rate %",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <Tooltip
                      formatter={(value, name) => {
                        if (name === "repayment")
                          return [`${value}%`, "Repayment Rate"];
                        if (name === "count")
                          return [value, "Number of Drivers"];
                        return [value, name];
                      }}
                    />
                    <Bar
                      dataKey="repayment"
                      fill="#8b5cf6"
                      radius={[4, 4, 0, 0]}
                      name="Repayment Rate"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                {driverPerformanceData.map((segment, index) => (
                  <div
                    key={index}
                    className="text-center p-4 bg-gray-50 rounded-lg"
                  >
                    <p className="font-bold text-2xl">{segment.repayment}%</p>
                    <p className="text-sm text-gray-600 mt-1">{segment.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {segment.count} drivers
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* AI Insights */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-6">
          <div className="flex items-start">
            <div className="p-3 rounded-lg bg-blue-100 mr-4">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-blue-900">
                AI-Powered Insights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-blue-800">
                    Peak Repayment Times
                  </p>
                  <p className="text-sm text-blue-600 mt-1">
                    Most repayments occur between 10 AM - 2 PM on weekdays
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-blue-800">Risk Correlation</p>
                  <p className="text-sm text-blue-600 mt-1">
                    Drivers with 5+ trips/day have 40% better repayment rates
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="font-medium text-blue-800">Recommendation</p>
                  <p className="text-sm text-blue-600 mt-1">
                    Consider increasing limits for top 20% performers by 15%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
