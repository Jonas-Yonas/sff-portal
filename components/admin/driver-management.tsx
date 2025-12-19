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
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  User,
  Check,
  X,
  Pause,
  Play,
  Eye,
  FileText,
  Filter,
  Download,
} from "lucide-react";

interface DriverApplication {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicleType: string;
  vehiclePlate: string;
  location: string;
  documents: {
    idCard: boolean;
    license: boolean;
    vehiclePapers: boolean;
    insurance: boolean;
  };
  applicationDate: string;
  status: "pending" | "approved" | "rejected" | "paused";
  riskScore: number;
  creditLimit?: number;
  notes?: string;
}

export function DriverManagement() {
  const [selectedTab, setSelectedTab] = useState("applications");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDriver, setSelectedDriver] =
    useState<DriverApplication | null>(null);
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);

  // Mock data
  const [drivers, setDrivers] = useState<DriverApplication[]>([
    {
      id: "APP-001",
      name: "Samuel Adeyemi",
      phone: "+2348012345678",
      email: "samuel@example.com",
      vehicleType: "Toyota Camry",
      vehiclePlate: "ABJ-123-ABC",
      location: "Lagos, Ikeja",
      documents: {
        idCard: true,
        license: true,
        vehiclePapers: true,
        insurance: true,
      },
      applicationDate: "2024-01-15",
      status: "pending",
      riskScore: 68,
      notes: "Good repayment history with previous loans",
    },
    {
      id: "APP-002",
      name: "Fatima Bello",
      phone: "+2348098765432",
      email: "fatima@example.com",
      vehicleType: "Honda Accord",
      vehiclePlate: "LAG-456-XYZ",
      location: "Abuja, Garki",
      documents: {
        idCard: true,
        license: true,
        vehiclePapers: false,
        insurance: true,
      },
      applicationDate: "2024-01-14",
      status: "pending",
      riskScore: 42,
      notes: "Missing vehicle papers",
    },
    {
      id: "APP-003",
      name: "Chinedu Okoro",
      phone: "+2348055512345",
      email: "chinedu@example.com",
      vehicleType: "Toyota Corolla",
      vehiclePlate: "KAN-789-DEF",
      location: "Kano, Nasarawa",
      documents: {
        idCard: true,
        license: true,
        vehiclePapers: true,
        insurance: false,
      },
      applicationDate: "2024-01-13",
      status: "pending",
      riskScore: 75,
      notes: "All documents verified",
    },
    {
      id: "DRV-045",
      name: "Aisha Mohammed",
      phone: "+2348077788999",
      email: "aisha@example.com",
      vehicleType: "Nissan Altima",
      vehiclePlate: "KAD-321-GHI",
      location: "Kaduna",
      documents: {
        idCard: true,
        license: true,
        vehiclePapers: true,
        insurance: true,
      },
      applicationDate: "2024-01-10",
      status: "approved",
      riskScore: 82,
      creditLimit: 50000,
      notes: "Active driver, good repayment record",
    },
    {
      id: "DRV-078",
      name: "Emeka Nwosu",
      phone: "+2348033344455",
      email: "emeka@example.com",
      vehicleType: "Ford Fusion",
      vehiclePlate: "ENU-654-JKL",
      location: "Enugu",
      documents: {
        idCard: true,
        license: true,
        vehiclePapers: true,
        insurance: true,
      },
      applicationDate: "2024-01-05",
      status: "paused",
      riskScore: 35,
      creditLimit: 25000,
      notes: "Temporarily paused - late payments",
    },
    {
      id: "REJ-012",
      name: "Tunde Adekunle",
      phone: "+2348066677788",
      email: "tunde@example.com",
      vehicleType: "Mercedes C300",
      vehiclePlate: "IBD-987-MNO",
      location: "Ibadan",
      documents: {
        idCard: false,
        license: true,
        vehiclePapers: false,
        insurance: false,
      },
      applicationDate: "2024-01-12",
      status: "rejected",
      riskScore: 28,
      notes: "Incomplete documentation",
    },
  ]);

  // Filter drivers based on selected tab and search
  const filteredDrivers = drivers.filter((driver) => {
    const matchesTab =
      selectedTab === "applications"
        ? driver.status === "pending"
        : selectedTab === "active"
        ? driver.status === "approved"
        : selectedTab === "paused"
        ? driver.status === "paused"
        : selectedTab === "rejected"
        ? driver.status === "rejected"
        : true;

    const matchesSearch =
      driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.phone.includes(searchTerm) ||
      driver.vehiclePlate.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const getStatusBadge = (status: DriverApplication["status"]) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
            Pending Review
          </Badge>
        );
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Active
          </Badge>
        );
      case "paused":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            Paused
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
            Rejected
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

  const getDocumentStatus = (documents: DriverApplication["documents"]) => {
    const total = Object.values(documents).length;
    const verified = Object.values(documents).filter(Boolean).length;
    return `${verified}/${total} verified`;
  };

  const handleApprove = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === driverId
          ? {
              ...driver,
              status: "approved" as const,
              creditLimit: driver.creditLimit || 30000,
            }
          : driver
      )
    );
  };

  const handleReject = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === driverId
          ? { ...driver, status: "rejected" as const }
          : driver
      )
    );
  };

  const handlePause = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === driverId
          ? { ...driver, status: "paused" as const }
          : driver
      )
    );
  };

  const handleActivate = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === driverId
          ? { ...driver, status: "approved" as const }
          : driver
      )
    );
  };

  const viewDocuments = (driver: DriverApplication) => {
    setSelectedDriver(driver);
    setShowDocumentViewer(true);
  };

  const stats = {
    totalApplications: drivers.filter((d) => d.status === "pending").length,
    totalActive: drivers.filter((d) => d.status === "approved").length,
    totalPaused: drivers.filter((d) => d.status === "paused").length,
    avgProcessingTime: "2.4", // days
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold">Driver Management</h2>
          </div>
          <p className="text-gray-600 mt-2">
            Review driver applications, verify documents, and manage driver
            status
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Applications</p>
                <p className="text-2xl font-bold mt-1 text-amber-600">
                  {stats.totalApplications}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-amber-100">
                <FileText className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Drivers</p>
                <p className="text-2xl font-bold mt-1 text-green-600">
                  {stats.totalActive}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-green-100">
                <User className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Currently approved</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Paused Drivers</p>
                <p className="text-2xl font-bold mt-1 text-red-600">
                  {stats.totalPaused}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-red-100">
                <Pause className="h-5 w-5 text-red-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Temporarily suspended</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg Processing Time</p>
                <p className="text-2xl font-bold mt-1">
                  {stats.avgProcessingTime} days
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100">
                <Filter className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Application review</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Tabs */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              placeholder="Search drivers by name, ID, or vehicle plate..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="applications" className="flex items-center gap-2">
            Applications
            <Badge className="ml-1 bg-amber-100 text-amber-800">
              {stats.totalApplications}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="active" className="flex items-center gap-2">
            Active Drivers
            <Badge className="ml-1 bg-green-100 text-green-800">
              {stats.totalActive}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="paused" className="flex items-center gap-2">
            Paused
            <Badge className="ml-1 bg-red-100 text-red-800">
              {stats.totalPaused}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="rejected" className="flex items-center gap-2">
            Rejected
            <Badge className="ml-1 bg-gray-100 text-gray-800">
              {drivers.filter((d) => d.status === "rejected").length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        {/* Applications Tab */}
        <TabsContent value="applications" className="space-y-4">
          {filteredDrivers.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">
                  No pending applications
                </h3>
                <p className="text-gray-600 mt-1">
                  All driver applications have been reviewed.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDrivers.map((driver) => (
                <Card key={driver.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{driver.name}</CardTitle>
                        <CardDescription className="mt-1">
                          {driver.id}
                        </CardDescription>
                      </div>
                      {getStatusBadge(driver.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Vehicle</span>
                        <span className="font-medium">
                          {driver.vehicleType}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Plate</span>
                        <span className="font-medium">
                          {driver.vehiclePlate}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Location</span>
                        <span className="font-medium">{driver.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Documents</span>
                        <span
                          className={`font-medium ${
                            getDocumentStatus(driver.documents).startsWith(
                              "4/4"
                            )
                              ? "text-green-600"
                              : "text-amber-600"
                          }`}
                        >
                          {getDocumentStatus(driver.documents)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">
                          Risk Score
                        </span>
                        <div>{getRiskBadge(driver.riskScore)}</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      {driver.notes && (
                        <p className="text-sm text-gray-600 mb-3">
                          {driver.notes}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="default"
                          onClick={() => handleApprove(driver.id)}
                          className="flex-1"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(driver.id)}
                          className="flex-1"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => viewDocuments(driver)}
                          className="w-full"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Documents
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Active Drivers Tab */}
        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Drivers</CardTitle>
              <CardDescription>
                Drivers currently approved and active in the system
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
                        Contact
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Vehicle
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Credit Limit
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Risk Score
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredDrivers.map((driver) => (
                      <tr key={driver.id} className="hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                              <User className="h-4 w-4 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium">{driver.name}</p>
                              <p className="text-sm text-gray-500">
                                {driver.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium">{driver.phone}</p>
                            <p className="text-sm text-gray-500">
                              {driver.email}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium">{driver.vehicleType}</p>
                            <p className="text-sm text-gray-500">
                              {driver.vehiclePlate}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">
                            {driver.creditLimit
                              ? `ETB ${driver.creditLimit.toLocaleString()}`
                              : "—"}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          {getRiskBadge(driver.riskScore)}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-col gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => viewDocuments(driver)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              Documents
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handlePause(driver.id)}
                            >
                              <Pause className="h-3 w-3 mr-1" />
                              Pause Driver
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
        </TabsContent>

        {/* Paused Drivers Tab */}
        <TabsContent value="paused" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Paused Drivers</CardTitle>
              <CardDescription>
                Drivers temporarily suspended from using the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDrivers.map((driver) => (
                  <Card key={driver.id} className="border-l-4 border-l-red-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-bold text-lg">{driver.name}</h3>
                          <p className="text-sm text-gray-500">{driver.id}</p>
                        </div>
                        {getStatusBadge(driver.status)}
                      </div>

                      <div className="space-y-3 mb-4">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Vehicle</span>
                          <span className="font-medium">
                            {driver.vehicleType}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Phone</span>
                          <span className="font-medium">{driver.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Credit Limit
                          </span>
                          <span className="font-medium">
                            ETB {driver.creditLimit?.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Risk Score
                          </span>
                          {getRiskBadge(driver.riskScore)}
                        </div>
                      </div>

                      {driver.notes && (
                        <div className="mb-4 p-3 bg-amber-50 rounded-lg">
                          <p className="text-sm text-amber-800">
                            {driver.notes}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="default"
                          onClick={() => handleActivate(driver.id)}
                          className="flex-1"
                        >
                          <Play className="h-3 w-3 mr-1" />
                          Activate
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => viewDocuments(driver)}
                          className="flex-1"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Documents
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rejected Tab */}
        <TabsContent value="rejected" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rejected Applications</CardTitle>
              <CardDescription>
                Driver applications that were not approved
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
                        Application Date
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Documents
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Risk Score
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredDrivers.map((driver) => (
                      <tr key={driver.id} className="hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                              <User className="h-4 w-4 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium">{driver.name}</p>
                              <p className="text-sm text-gray-500">
                                {driver.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium">
                            {new Date(
                              driver.applicationDate
                            ).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div
                            className={`font-medium ${
                              getDocumentStatus(driver.documents).startsWith(
                                "4/4"
                              )
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {getDocumentStatus(driver.documents)}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          {getRiskBadge(driver.riskScore)}
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-600 max-w-xs">
                            {driver.notes || "No notes provided"}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Document Viewer Modal */}
      {showDocumentViewer && selectedDriver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold">Document Verification</h3>
                  <p className="text-gray-600">
                    {selectedDriver.name} • {selectedDriver.id}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDocumentViewer(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">
                        National ID Card
                      </CardTitle>
                      <CardDescription>
                        Government-issued identification
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`p-4 rounded-lg ${
                          selectedDriver.documents.idCard
                            ? "bg-green-50 border border-green-200"
                            : "bg-red-50 border border-red-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium ${
                              selectedDriver.documents.idCard
                                ? "text-green-700"
                                : "text-red-700"
                            }`}
                          >
                            {selectedDriver.documents.idCard
                              ? "Verified"
                              : "Not Provided"}
                          </span>
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              selectedDriver.documents.idCard
                                ? "bg-green-100"
                                : "bg-red-100"
                            }`}
                          >
                            {selectedDriver.documents.idCard ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <X className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">
                        Driver&apos;s License
                      </CardTitle>
                      <CardDescription>Valid driving license</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`p-4 rounded-lg ${
                          selectedDriver.documents.license
                            ? "bg-green-50 border border-green-200"
                            : "bg-red-50 border border-red-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium ${
                              selectedDriver.documents.license
                                ? "text-green-700"
                                : "text-red-700"
                            }`}
                          >
                            {selectedDriver.documents.license
                              ? "Verified"
                              : "Not Provided"}
                          </span>
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              selectedDriver.documents.license
                                ? "bg-green-100"
                                : "bg-red-100"
                            }`}
                          >
                            {selectedDriver.documents.license ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <X className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">
                        Vehicle Papers
                      </CardTitle>
                      <CardDescription>
                        Vehicle registration documents
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`p-4 rounded-lg ${
                          selectedDriver.documents.vehiclePapers
                            ? "bg-green-50 border border-green-200"
                            : "bg-red-50 border border-red-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium ${
                              selectedDriver.documents.vehiclePapers
                                ? "text-green-700"
                                : "text-red-700"
                            }`}
                          >
                            {selectedDriver.documents.vehiclePapers
                              ? "Verified"
                              : "Not Provided"}
                          </span>
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              selectedDriver.documents.vehiclePapers
                                ? "bg-green-100"
                                : "bg-red-100"
                            }`}
                          >
                            {selectedDriver.documents.vehiclePapers ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <X className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Insurance</CardTitle>
                      <CardDescription>
                        Vehicle insurance certificate
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`p-4 rounded-lg ${
                          selectedDriver.documents.insurance
                            ? "bg-green-50 border border-green-200"
                            : "bg-red-50 border border-red-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium ${
                              selectedDriver.documents.insurance
                                ? "text-green-700"
                                : "text-red-700"
                            }`}
                          >
                            {selectedDriver.documents.insurance
                              ? "Verified"
                              : "Not Provided"}
                          </span>
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              selectedDriver.documents.insurance
                                ? "bg-green-100"
                                : "bg-red-100"
                            }`}
                          >
                            {selectedDriver.documents.insurance ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <X className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setShowDocumentViewer(false)}
                  >
                    Close
                  </Button>
                  {selectedDriver.status === "pending" && (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => handleReject(selectedDriver.id)}
                      >
                        Reject Application
                      </Button>
                      <Button onClick={() => handleApprove(selectedDriver.id)}>
                        Approve Application
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
