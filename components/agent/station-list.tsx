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
import { Input } from "@/components/ui/input";
import { Search, Building, MapPin, Phone, Eye, Check, X } from "lucide-react";

interface Station {
  id: string;
  name: string;
  owner: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  status: "pending" | "approved" | "rejected" | "suspended";
  fuelTypes: string[];
  dailyCapacity: number;
  registrationDate: string;
  lastVerified: string;
}

const mockStations: Station[] = [
  {
    id: "STA-001",
    name: "Mega Fuel Addis",
    owner: "Samuel Tesfaye",
    phone: "0912345678",
    email: "samuel@megafuel.com",
    address: "Bole Road",
    city: "Addis Ababa",
    state: "Addis Ababa",
    status: "approved",
    fuelTypes: ["Petrol", "Diesel", "Kerosene"],
    dailyCapacity: 50000,
    registrationDate: "2023-11-10",
    lastVerified: "2024-01-15",
  },
  {
    id: "STA-002",
    name: "Capital Fuel Dire Dawa",
    owner: "Amina Mohammed",
    phone: "0923456789",
    email: "amina@capitalfuel.com",
    address: "Kezira",
    city: "Dire Dawa",
    state: "Dire Dawa",
    status: "approved",
    fuelTypes: ["Petrol", "Diesel", "CNG"],
    dailyCapacity: 35000,
    registrationDate: "2023-10-05",
    lastVerified: "2024-01-14",
  },
  {
    id: "STA-003",
    name: "New Horizon Bahir Dar",
    owner: "Tadele Bekele",
    phone: "0934567890",
    email: "tadele@newhorizon.com",
    address: "Tana Avenue",
    city: "Bahir Dar",
    state: "Amhara",
    status: "pending",
    fuelTypes: ["Petrol", "Diesel"],
    dailyCapacity: 25000,
    registrationDate: "2024-01-14",
    lastVerified: "2024-01-14",
  },
  {
    id: "STA-004",
    name: "Awash Fuel Mekelle",
    owner: "Kidane Gebre",
    phone: "0945678901",
    email: "kidane@awashfuel.com",
    address: "Hawelti Road",
    city: "Mekelle",
    state: "Tigray",
    status: "suspended",
    fuelTypes: ["Petrol", "Diesel", "Kerosene", "LPG"],
    dailyCapacity: 40000,
    registrationDate: "2023-09-15",
    lastVerified: "2024-01-10",
  },
  {
    id: "STA-005",
    name: "Blue Nile Fuel Jimma",
    owner: "Fasika Tadesse",
    phone: "0956789012",
    email: "fasika@bluenile.com",
    address: "Main Street",
    city: "Jimma",
    state: "Oromia",
    status: "approved",
    fuelTypes: ["Petrol", "Diesel"],
    dailyCapacity: 30000,
    registrationDate: "2023-12-01",
    lastVerified: "2024-01-13",
  },
  {
    id: "STA-006",
    name: "Debub Fuel Hawassa",
    owner: "Meron Assefa",
    phone: "0967890123",
    email: "meron@debubfuel.com",
    state: "SNNPR",
    city: "Hawassa",
    address: "Lake View Road",
    status: "rejected",
    fuelTypes: ["Petrol"],
    dailyCapacity: 20000,
    registrationDate: "2024-01-12",
    lastVerified: "2024-01-12",
  },
];

export function StationList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [stations, setStations] = useState<Station[]>(mockStations);

  const filteredStations = stations.filter((station) => {
    const matchesSearch =
      station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      station.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      station.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      station.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || station.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Station["status"]) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800">Pending Review</Badge>
        );
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "suspended":
        return <Badge className="bg-red-100 text-red-800">Suspended</Badge>;
      case "rejected":
        return <Badge className="bg-gray-100 text-gray-800">Rejected</Badge>;
    }
  };

  const handleApprove = (stationId: string) => {
    setStations((prev) =>
      prev.map((station) =>
        station.id === stationId
          ? { ...station, status: "approved" as const }
          : station
      )
    );
  };

  const handleReject = (stationId: string) => {
    setStations((prev) =>
      prev.map((station) =>
        station.id === stationId
          ? { ...station, status: "rejected" as const }
          : station
      )
    );
  };

  const handleSuspend = (stationId: string) => {
    setStations((prev) =>
      prev.map((station) =>
        station.id === stationId
          ? { ...station, status: "suspended" as const }
          : station
      )
    );
  };

  const handleActivate = (stationId: string) => {
    setStations((prev) =>
      prev.map((station) =>
        station.id === stationId
          ? { ...station, status: "approved" as const }
          : station
      )
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Stations</CardTitle>
        <CardDescription>
          View and manage all registered fuel stations
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search stations by name, owner, or location..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={statusFilter === "all" ? "default" : "outline"}
              onClick={() => setStatusFilter("all")}
            >
              All
            </Button>
            <Button
              variant={statusFilter === "approved" ? "default" : "outline"}
              onClick={() => setStatusFilter("approved")}
            >
              Active
            </Button>
            <Button
              variant={statusFilter === "pending" ? "default" : "outline"}
              onClick={() => setStatusFilter("pending")}
            >
              Pending
            </Button>
            <Button
              variant={statusFilter === "suspended" ? "default" : "outline"}
              onClick={() => setStatusFilter("suspended")}
            >
              Suspended
            </Button>
          </div>
        </div>

        {/* Stations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStations.map((station) => (
            <Card
              key={station.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{station.name}</h3>
                    <p className="text-sm text-gray-500">{station.id}</p>
                  </div>
                  {getStatusBadge(station.status)}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start">
                    <Building className="h-4 w-4 text-gray-400 mt-0.5 mr-2 shrink-0" />
                    <div>
                      <p className="font-medium">{station.owner}</p>
                      <p className="text-sm text-gray-500">Owner</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 mr-2 shrink-0" />
                    <div>
                      <p className="font-medium">
                        {station.city}, {station.state}
                      </p>
                      <p className="text-sm text-gray-500">{station.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-4 w-4 text-gray-400 mt-0.5 mr-2 shrink-0" />
                    <div>
                      <p className="font-medium">{station.phone}</p>
                      <p className="text-sm text-gray-500">{station.email}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Fuel Types</p>
                    <div className="flex flex-wrap gap-1">
                      {station.fuelTypes.map((fuel, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {fuel}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">
                      Daily Capacity
                    </span>
                    <span className="font-medium">
                      {station.dailyCapacity.toLocaleString()}L
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Registered</span>
                    <span className="font-medium">
                      {new Date(station.registrationDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>

                    {station.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          variant="default"
                          onClick={() => handleApprove(station.id)}
                        >
                          <Check className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(station.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </>
                    )}

                    {station.status === "approved" && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleSuspend(station.id)}
                        className="flex-1"
                      >
                        Suspend
                      </Button>
                    )}

                    {station.status === "suspended" && (
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleActivate(station.id)}
                        className="flex-1"
                      >
                        Activate
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStations.length === 0 && (
          <div className="text-center py-12">
            <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">
              No stations found
            </h3>
            <p className="text-gray-600 mt-1">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
