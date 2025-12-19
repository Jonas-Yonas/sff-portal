"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  User,
  Check,
  X,
  Edit,
  Save,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Filter,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CreditLimitDriver {
  id: string;
  name: string;
  currentLimit: number;
  requestedLimit: number | null;
  utilization: number; // percentage
  repaymentRate: number;
  riskScore: number;
  status: "active" | "pending" | "restricted";
  lastUpdated: string;
  loanCount: number;
}

export function CreditLimitManager() {
  // Mock data
  const [drivers, setDrivers] = useState<CreditLimitDriver[]>([
    {
      id: "DRV-1234",
      name: "Chinedu Okafor",
      currentLimit: 50000,
      requestedLimit: 75000,
      utilization: 85,
      repaymentRate: 94,
      riskScore: 72,
      status: "pending",
      lastUpdated: "2024-01-15",
      loanCount: 12,
    },
    {
      id: "DRV-5678",
      name: "Aisha Bello",
      currentLimit: 30000,
      requestedLimit: null,
      utilization: 45,
      repaymentRate: 98,
      riskScore: 88,
      status: "active",
      lastUpdated: "2024-01-10",
      loanCount: 8,
    },
    {
      id: "DRV-9012",
      name: "Emeka Nwosu",
      currentLimit: 25000,
      requestedLimit: 40000,
      utilization: 92,
      repaymentRate: 82,
      riskScore: 42,
      status: "pending",
      lastUpdated: "2024-01-14",
      loanCount: 15,
    },
    {
      id: "DRV-3456",
      name: "Fatima Ahmed",
      currentLimit: 40000,
      requestedLimit: null,
      utilization: 60,
      repaymentRate: 96,
      riskScore: 78,
      status: "active",
      lastUpdated: "2024-01-12",
      loanCount: 10,
    },
    {
      id: "DRV-7890",
      name: "Tunde Adekunle",
      currentLimit: 20000,
      requestedLimit: 15000,
      utilization: 95,
      repaymentRate: 68,
      riskScore: 35,
      status: "restricted",
      lastUpdated: "2024-01-13",
      loanCount: 6,
    },
    {
      id: "DRV-2345",
      name: "Grace Chukwu",
      currentLimit: 35000,
      requestedLimit: 50000,
      utilization: 78,
      repaymentRate: 92,
      riskScore: 65,
      status: "pending",
      lastUpdated: "2024-01-16",
      loanCount: 9,
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Filter drivers based on search and status filter
  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || driver.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ET", {
      style: "currency",
      currency: "ETB",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: CreditLimitDriver["status"]) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Active
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
            Pending Review
          </Badge>
        );
      case "restricted":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            Restricted
          </Badge>
        );
    }
  };

  const getRiskBadge = (score: number) => {
    if (score >= 70)
      return <Badge className="bg-green-100 text-green-800">Low Risk</Badge>;
    if (score >= 40)
      return <Badge className="bg-amber-100 text-amber-800">Medium Risk</Badge>;
    return <Badge className="bg-red-100 text-red-800">High Risk</Badge>;
  };

  const handleApproveRequest = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) => {
        if (driver.id === driverId && driver.requestedLimit) {
          return {
            ...driver,
            currentLimit: driver.requestedLimit,
            requestedLimit: null,
            status: "active" as const,
            lastUpdated: new Date().toISOString().split("T")[0],
          };
        }
        return driver;
      })
    );
  };

  const handleRejectRequest = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) => {
        if (driver.id === driverId) {
          return {
            ...driver,
            requestedLimit: null,
            lastUpdated: new Date().toISOString().split("T")[0],
          };
        }
        return driver;
      })
    );
  };

  const handleStartEdit = (driverId: string, currentValue: number) => {
    setEditingId(driverId);
    setEditValue(currentValue.toString());
  };

  const handleSaveEdit = (driverId: string) => {
    const newValue = parseInt(editValue);
    if (!isNaN(newValue) && newValue > 0) {
      setDrivers((prev) =>
        prev.map((driver) => {
          if (driver.id === driverId) {
            return {
              ...driver,
              currentLimit: newValue,
              lastUpdated: new Date().toISOString().split("T")[0],
            };
          }
          return driver;
        })
      );
    }
    setEditingId(null);
    setEditValue("");
  };

  const handleBulkAction = (action: "approve" | "reject") => {
    // const pendingDrivers = drivers.filter((d) => d.status === "pending");

    if (action === "approve") {
      setDrivers((prev) =>
        prev.map((driver) => {
          if (driver.status === "pending" && driver.requestedLimit) {
            return {
              ...driver,
              currentLimit: driver.requestedLimit,
              requestedLimit: null,
              status: "active" as const,
              lastUpdated: new Date().toISOString().split("T")[0],
            };
          }
          return driver;
        })
      );
    } else {
      setDrivers((prev) =>
        prev.map((driver) => {
          if (driver.status === "pending") {
            return {
              ...driver,
              requestedLimit: null,
              lastUpdated: new Date().toISOString().split("T")[0],
            };
          }
          return driver;
        })
      );
    }
  };

  const stats = {
    totalDrivers: drivers.length,
    totalCredit: drivers.reduce((sum, driver) => sum + driver.currentLimit, 0),
    pendingRequests: drivers.filter((d) => d.status === "pending").length,
    avgUtilization: Math.round(
      drivers.reduce((sum, driver) => sum + driver.utilization, 0) /
        drivers.length
    ),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <DollarSign className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold">Credit Limit Manager</h2>
          </div>
          <p className="text-gray-600 mt-2">
            Manage credit limits, review limit increase requests, and monitor
            utilization
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => handleBulkAction("approve")}>
            <Check className="h-4 w-4 mr-2" />
            Approve All Pending
          </Button>
          <Button variant="outline" onClick={() => handleBulkAction("reject")}>
            <X className="h-4 w-4 mr-2" />
            Reject All Pending
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Credit Limit</p>
                <p className="text-2xl font-bold mt-1">
                  {formatCurrency(stats.totalCredit)}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Across all drivers</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Requests</p>
                <p className="text-2xl font-bold mt-1 text-amber-600">
                  {stats.pendingRequests}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-amber-100">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg Utilization</p>
                <p className="text-2xl font-bold mt-1 text-green-600">
                  {stats.avgUtilization}%
                </p>
              </div>
              <div className="p-2 rounded-lg bg-green-100">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Credit usage rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Drivers</p>
                <p className="text-2xl font-bold mt-1">{stats.totalDrivers}</p>
              </div>
              <div className="p-2 rounded-lg bg-purple-100">
                <User className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              With active credit limits
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search drivers by name or ID..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filterStatus === "all" ? "default" : "outline"}
            onClick={() => setFilterStatus("all")}
          >
            All
          </Button>
          <Button
            variant={filterStatus === "active" ? "default" : "outline"}
            onClick={() => setFilterStatus("active")}
          >
            Active
          </Button>
          <Button
            variant={filterStatus === "pending" ? "default" : "outline"}
            onClick={() => setFilterStatus("pending")}
          >
            Pending
          </Button>
          <Button
            variant={filterStatus === "restricted" ? "default" : "outline"}
            onClick={() => setFilterStatus("restricted")}
          >
            Restricted
          </Button>
        </div>
      </div>

      {/* Main Table */}
      <Card>
        <CardHeader>
          <CardTitle>Driver Credit Limits</CardTitle>
          <CardDescription>
            Manage individual credit limits and review pending requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Driver</TableHead>
                  <TableHead>Current Limit</TableHead>
                  <TableHead>Requested Limit</TableHead>
                  <TableHead>Utilization</TableHead>
                  <TableHead>Repayment Rate</TableHead>
                  <TableHead>Risk Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDrivers.map((driver) => (
                  <TableRow key={driver.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium">{driver.name}</p>
                          <p className="text-sm text-gray-500">{driver.id}</p>
                          <p className="text-xs text-gray-400">
                            {driver.loanCount} loans
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      {editingId === driver.id ? (
                        <div className="flex items-center gap-2">
                          <Input
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-32"
                            type="number"
                          />
                          <Button
                            size="sm"
                            onClick={() => handleSaveEdit(driver.id)}
                          >
                            <Save className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {formatCurrency(driver.currentLimit)}
                          </span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              handleStartEdit(driver.id, driver.currentLimit)
                            }
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </TableCell>

                    <TableCell>
                      {driver.requestedLimit ? (
                        <div className="space-y-2">
                          <div className="font-medium text-green-600">
                            {formatCurrency(driver.requestedLimit)}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 px-2"
                              onClick={() => handleApproveRequest(driver.id)}
                            >
                              <Check className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 px-2"
                              onClick={() => handleRejectRequest(driver.id)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </TableCell>

                    <TableCell>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {driver.utilization}%
                          </span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              driver.utilization > 90
                                ? "bg-red-500"
                                : driver.utilization > 70
                                ? "bg-amber-500"
                                : "bg-green-500"
                            }`}
                            style={{
                              width: `${Math.min(driver.utilization, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {driver.repaymentRate}%
                        </span>
                        {driver.repaymentRate >= 90 ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : driver.repaymentRate >= 75 ? (
                          <div className="h-4 w-4 text-amber-500">→</div>
                        ) : (
                          <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
                        )}
                      </div>
                    </TableCell>

                    <TableCell>{getRiskBadge(driver.riskScore)}</TableCell>

                    <TableCell>{getStatusBadge(driver.status)}</TableCell>

                    <TableCell>
                      <div className="flex flex-col gap-2">
                        <Button size="sm" variant="outline" className="text-xs">
                          View History
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs">
                          Adjust Limit
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Summary Footer */}
          <div className="mt-6 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              Showing {filteredDrivers.length} of {drivers.length} drivers
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="font-medium">AI Recommendation:</span>
                <span className="text-green-600 ml-2">
                  {filteredDrivers.filter((d) => d.repaymentRate >= 90).length}{" "}
                  drivers eligible for limit increase
                </span>
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Card */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Bulk operations and system settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Auto-approval Rules</h4>
              <p className="text-sm text-gray-600 mb-4">
                Configure automatic approval based on repayment rate and risk
                score
              </p>
              <Button size="sm" variant="outline">
                Configure Rules
              </Button>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Limit Increase Template</h4>
              <p className="text-sm text-gray-600 mb-4">
                Apply standard limit increase percentages to selected drivers
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  +10%
                </Button>
                <Button size="sm" variant="outline">
                  +25%
                </Button>
                <Button size="sm" variant="outline">
                  +50%
                </Button>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Restriction Settings</h4>
              <p className="text-sm text-gray-600 mb-4">
                Set thresholds for automatic credit restriction
              </p>
              <Button size="sm" variant="outline">
                Configure
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
