"use client";

import { useState } from "react";
import { StationDashboard } from "@/components/agent/station-dashboard";
import { StationRegistration } from "@/components/agent/station-registration";
import { StationList } from "@/components/agent/station-list";
import { Button } from "@/components/ui/button";
import { Plus, Building } from "lucide-react";

export function StationManagement() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "register" | "list">(
    "dashboard"
  );
  const [refreshKey, setRefreshKey] = useState(0);

  const handleStationAdded = () => {
    setRefreshKey((prev) => prev + 1);
    setActiveTab("list");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <Building className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold">Station Management</h2>
          </div>
          <p className="text-gray-600 mt-2">
            Register new stations and manage existing station partnerships
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant={activeTab === "dashboard" ? "default" : "outline"}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </Button>
          <Button
            variant={activeTab === "register" ? "default" : "outline"}
            onClick={() => setActiveTab("register")}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Register Station
          </Button>
          <Button
            variant={activeTab === "list" ? "default" : "outline"}
            onClick={() => setActiveTab("list")}
          >
            All Stations
          </Button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === "dashboard" && <StationDashboard key={refreshKey} />}
      {activeTab === "register" && (
        <StationRegistration onStationAdded={handleStationAdded} />
      )}
      {activeTab === "list" && <StationList key={refreshKey} />}
    </div>
  );
}
