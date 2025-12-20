"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Check, X, Clock, User, Car, FileText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock driver data
const mockDrivers = [
  {
    id: "DRV-001",
    fullName: "Michael Johnson",
    phone: "+251 911 234 567",
    licenseNumber: "ET-1234567",
    vehicleType: "Truck",
    creditScore: 78,
    status: "pending",
    submittedDate: "2024-01-15",
    agentName: "Agent Alem",
    documents: ["license", "id", "vehicle_reg"],
    riskLevel: "medium",
  },
  {
    id: "DRV-002",
    fullName: "Sarah Ahmed",
    phone: "+251 922 345 678",
    licenseNumber: "ET-7654321",
    vehicleType: "Mini Truck",
    creditScore: 92,
    status: "pending",
    submittedDate: "2024-01-14",
    agentName: "Agent Beti",
    documents: ["license", "id"],
    riskLevel: "low",
  },
  {
    id: "DRV-003",
    fullName: "Thomas Gebre",
    phone: "+251 933 456 789",
    licenseNumber: "ET-9876543",
    vehicleType: "Pickup",
    creditScore: 45,
    status: "pending",
    submittedDate: "2024-01-13",
    agentName: "Agent Chala",
    documents: ["license", "id", "vehicle_reg", "insurance"],
    riskLevel: "high",
  },
  {
    id: "DRV-004",
    fullName: "Liya Tesfaye",
    phone: "+251 944 567 890",
    licenseNumber: "ET-1122334",
    vehicleType: "Truck",
    creditScore: 85,
    status: "approved",
    submittedDate: "2024-01-12",
    agentName: "Agent Dawit",
    documents: ["license", "id"],
    riskLevel: "low",
  },
  {
    id: "DRV-005",
    fullName: "Daniel Mekonnen",
    phone: "+251 955 678 901",
    licenseNumber: "ET-5566778",
    vehicleType: "Van",
    creditScore: 65,
    status: "rejected",
    submittedDate: "2024-01-11",
    agentName: "Agent Eden",
    documents: ["license", "id", "vehicle_reg"],
    riskLevel: "medium",
  },
];

export function DriverApproval() {
  const [drivers, setDrivers] = useState(mockDrivers);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const handleApprove = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === driverId ? { ...driver, status: "approved" } : driver
      )
    );
  };

  const handleReject = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === driverId ? { ...driver, status: "rejected" } : driver
      )
    );
  };

  const handleReview = (driverId: string) => {
    // Open driver details modal
    console.log("Review driver:", driverId);
  };

  // Filter drivers
  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.phone.includes(searchTerm);

    const matchesStatus =
      statusFilter === "all" || driver.status === statusFilter;

    const matchesRisk = riskFilter === "all" || driver.riskLevel === riskFilter;

    return matchesSearch && matchesStatus && matchesRisk;
  });

  const pendingCount = drivers.filter((d) => d.status === "pending").length;
  const approvedCount = drivers.filter((d) => d.status === "approved").length;
  const rejectedCount = drivers.filter((d) => d.status === "rejected").length;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Review</p>
                <p className="text-3xl font-bold mt-1">{pendingCount}</p>
              </div>
              <div className="p-3 rounded-full bg-amber-100">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Approved</p>
                <p className="text-3xl font-bold mt-1">{approvedCount}</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <Check className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Rejected</p>
                <p className="text-3xl font-bold mt-1">{rejectedCount}</p>
              </div>
              <div className="p-3 rounded-full bg-red-100">
                <X className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search drivers by name, ID, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-35">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>

              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-35">
                  <SelectValue placeholder="Risk Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Risk</SelectItem>
                  <SelectItem value="low">Low Risk</SelectItem>
                  <SelectItem value="medium">Medium Risk</SelectItem>
                  <SelectItem value="high">High Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver List */}
      <Card>
        <CardHeader>
          <CardTitle>Driver Approval Queue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Driver
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Details
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Risk Score
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.map((driver) => (
                  <tr key={driver.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 text-blue-700">
                            {driver.fullName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{driver.fullName}</p>
                          <p className="text-sm text-gray-500">{driver.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <User className="h-4 w-4 mr-2 text-gray-400" />
                          {driver.phone}
                        </div>
                        <div className="flex items-center text-sm">
                          <Car className="h-4 w-4 mr-2 text-gray-400" />
                          {driver.vehicleType} • {driver.licenseNumber}
                        </div>
                        <div className="flex items-center text-sm">
                          <FileText className="h-4 w-4 mr-2 text-gray-400" />
                          {driver.documents.length} documents
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                          <div
                            className={`h-2 rounded-full ${
                              driver.creditScore >= 70
                                ? "bg-green-500"
                                : driver.creditScore >= 50
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${driver.creditScore}%` }}
                          />
                        </div>
                        <span
                          className={`font-medium ${
                            driver.creditScore >= 70
                              ? "text-green-600"
                              : driver.creditScore >= 50
                              ? "text-yellow-600"
                              : "text-red-600"
                          }`}
                        >
                          {driver.creditScore}/100
                        </span>
                      </div>
                      <Badge
                        className={`mt-2 ${
                          driver.riskLevel === "low"
                            ? "bg-green-100 text-green-800"
                            : driver.riskLevel === "medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {driver.riskLevel.toUpperCase()} RISK
                      </Badge>
                    </td>

                    <td className="py-4 px-4">
                      <Badge
                        className={
                          driver.status === "pending"
                            ? "bg-amber-100 text-amber-800"
                            : driver.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }
                      >
                        {driver.status.toUpperCase()}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">
                        Submitted: {driver.submittedDate}
                      </p>
                      <p className="text-xs text-gray-500">
                        Agent: {driver.agentName}
                      </p>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-2 min-w-45">
                        {driver.status === "pending" && (
                          <>
                            <Button
                              onClick={() => handleApprove(driver.id)}
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Check className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              onClick={() => handleReject(driver.id)}
                              size="sm"
                              variant="outline"
                              className="border-red-300 text-red-600 hover:bg-red-50"
                            >
                              <X className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </>
                        )}
                        <Button
                          onClick={() => handleReview(driver.id)}
                          size="sm"
                          variant="ghost"
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          Review Details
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
    </div>
  );
}
