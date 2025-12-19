"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  CreditCard,
  AlertTriangle,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const statsData = [
  {
    title: "Total Loan Volume",
    value: "ETB 4.2M",
    change: "+8.2%",
    trend: "up",
    icon: DollarSign,
    color: "blue",
  },
  {
    title: "Active Loans",
    value: "142",
    change: "+12",
    trend: "up",
    icon: CreditCard,
    color: "green",
  },
  {
    title: "Repayment Rate",
    value: "94.3%",
    change: "+2.1%",
    trend: "up",
    icon: TrendingUp,
    color: "purple",
  },
  {
    title: "Default Risk",
    value: "3.2%",
    change: "-0.8%",
    trend: "down",
    icon: AlertTriangle,
    color: "orange",
  },
  {
    title: "Active Drivers",
    value: "892",
    change: "+24",
    trend: "up",
    icon: Users,
    color: "indigo",
  },
  {
    title: "Avg. Loan Size",
    value: "ETB 29,500",
    change: "+ETB 1,200",
    trend: "up",
    icon: DollarSign,
    color: "teal",
  },
];

// Color mapping for Tailwind
const colorClasses = {
  blue: { bg: "bg-blue-100", text: "text-blue-600" },
  green: { bg: "bg-green-100", text: "text-green-600" },
  purple: { bg: "bg-purple-100", text: "text-purple-600" },
  orange: { bg: "bg-orange-100", text: "text-orange-600" },
  indigo: { bg: "bg-indigo-100", text: "text-indigo-600" },
  teal: { bg: "bg-teal-100", text: "text-teal-600" },
};

export function StatsOverview() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["bank-stats"],
    queryFn: async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      return statsData;
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="h-8 bg-gray-200 rounded animate-pulse mb-4"></div>
              <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats?.map((stat, index) => {
        const Icon = stat.icon;
        const isPositive = stat.trend === "up";
        const colors =
          colorClasses[stat.color as keyof typeof colorClasses] ||
          colorClasses.blue;

        return (
          <Card
            key={index}
            className="border-0 shadow-sm hover:shadow-md transition-shadow"
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${colors.bg}`}>
                  <Icon className={`h-5 w-5 ${colors.text}`} />
                </div>
                <div
                  className={`flex items-center text-sm font-medium px-2 py-1 rounded-full ${
                    isPositive
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {stat.change}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-600 mt-1">{stat.title}</p>
              </div>

              <div className="mt-4">
                <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      isPositive ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{ width: "70%" }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
