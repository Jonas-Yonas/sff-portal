"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Download } from "lucide-react";

export function SimpleRepaymentDashboard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Repayment Dashboard</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Repayment analytics and trends
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-700">Current Rate</p>
            <p className="text-2xl font-bold mt-1">94.3%</p>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-sm text-green-600">+2.1%</span>
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-700">Total Repaid</p>
            <p className="text-2xl font-bold mt-1">ETB 3.2M</p>
            <p className="text-sm text-gray-600 mt-2">This month</p>
          </div>
          <div className="bg-amber-50 p-4 rounded-lg">
            <p className="text-sm text-amber-700">Avg. Delay</p>
            <p className="text-2xl font-bold mt-1">1.8 days</p>
            <p className="text-sm text-gray-600 mt-2">Across all loans</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-700">On-Time Rate</p>
            <p className="text-2xl font-bold mt-1">78%</p>
            <p className="text-sm text-gray-600 mt-2">Of all repayments</p>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="font-semibold mb-4">
            Repayment Trend (Last 6 Months)
          </h3>
          <div className="space-y-3">
            {[
              { month: "Jan", rate: 88, width: "88%" },
              { month: "Feb", rate: 89, width: "89%" },
              { month: "Mar", rate: 91, width: "91%" },
              { month: "Apr", rate: 90, width: "90%" },
              { month: "May", rate: 92, width: "92%" },
              { month: "Jun", rate: 93, width: "93%" },
            ].map((item) => (
              <div key={item.month} className="flex items-center">
                <span className="w-12 text-sm">{item.month}</span>
                <div className="flex-1 ml-4">
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
                <span className="ml-4 font-medium">{item.rate}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
