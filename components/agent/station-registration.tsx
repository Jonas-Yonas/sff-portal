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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, MapPin, Building, Phone, Mail } from "lucide-react";

interface StationRegistrationProps {
  onStationAdded: () => void;
}

export function StationRegistration({
  onStationAdded,
}: StationRegistrationProps) {
  const [formData, setFormData] = useState({
    stationName: "",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    fuelTypes: [] as string[],
    dailyCapacity: "",
    hasIdCard: false,
    hasLicense: false,
    hasBusinessPermit: false,
    hasTaxCertificate: false,
    notes: "",
  });

  const ethiopianStates = [
    "Addis Ababa",
    "Afar",
    "Amhara",
    "Benishangul-Gumuz",
    "Dire Dawa",
    "Gambela",
    "Harari",
    "Oromia",
    "Somali",
    "SNNPR",
    "Tigray",
  ];

  const fuelTypes = ["Petrol", "Diesel", "Kerosene", "CNG", "LPG"];

  const handleInputChange = (
    field: string,
    value: string | boolean | string[]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFuelTypeToggle = (fuelType: string) => {
    setFormData((prev) => ({
      ...prev,
      fuelTypes: prev.fuelTypes.includes(fuelType)
        ? prev.fuelTypes.filter((f) => f !== fuelType)
        : [...prev.fuelTypes, fuelType],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Station registration submitted:", formData);
    // In real app, this would make an API call
    alert("Station registration submitted successfully!");
    onStationAdded();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5" />
          Register New Fuel Station
        </CardTitle>
        <CardDescription>
          Fill in the station details and upload required documents
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Station Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Station Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stationName">Station Name *</Label>
                <Input
                  id="stationName"
                  placeholder="Enter station name"
                  value={formData.stationName}
                  onChange={(e) =>
                    handleInputChange("stationName", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name *</Label>
                <Input
                  id="ownerName"
                  placeholder="Enter owner's full name"
                  value={formData.ownerName}
                  onChange={(e) =>
                    handleInputChange("ownerName", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="flex">
                  <div className="flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md bg-gray-50">
                    <Phone className="h-4 w-4 text-gray-500" />
                  </div>
                  <Input
                    id="phone"
                    placeholder="0912345678"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="rounded-l-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="flex">
                  <div className="flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md bg-gray-50">
                    <Mail className="h-4 w-4 text-gray-500" />
                  </div>
                  <Input
                    id="email"
                    type="email"
                    placeholder="owner@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="rounded-l-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <div className="flex">
                <div className="flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md bg-gray-50">
                  <MapPin className="h-4 w-4 text-gray-500" />
                </div>
                <Input
                  id="address"
                  placeholder="Enter complete address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="rounded-l-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City/Town *</Label>
                <Input
                  id="city"
                  placeholder="Enter city or town"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State/Region *</Label>
                <Select
                  value={formData.state}
                  onValueChange={(value) => handleInputChange("state", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {ethiopianStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Fuel Types */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Fuel Types Available</h3>
            <div className="flex flex-wrap gap-3">
              {fuelTypes.map((fuel) => (
                <div key={fuel} className="flex items-center space-x-2">
                  <Checkbox
                    id={`fuel-${fuel}`}
                    checked={formData.fuelTypes.includes(fuel)}
                    onCheckedChange={() => handleFuelTypeToggle(fuel)}
                  />
                  <label
                    htmlFor={`fuel-${fuel}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {fuel}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Capacity */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Station Capacity</h3>
            <div className="space-y-2">
              <Label htmlFor="dailyCapacity">
                Estimated Daily Capacity (Liters) *
              </Label>
              <Input
                id="dailyCapacity"
                type="number"
                placeholder="Enter daily capacity in liters"
                value={formData.dailyCapacity}
                onChange={(e) =>
                  handleInputChange("dailyCapacity", e.target.value)
                }
                required
              />
              <p className="text-sm text-gray-500">
                Estimated maximum fuel that can be dispensed per day
              </p>
            </div>
          </div>

          {/* Required Documents */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Required Documents</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasIdCard"
                  checked={formData.hasIdCard}
                  onCheckedChange={(checked) =>
                    handleInputChange("hasIdCard", checked as boolean)
                  }
                />
                <label htmlFor="hasIdCard" className="text-sm font-medium">
                  Owner&apos;s ID Card (Scanned copy)
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasLicense"
                  checked={formData.hasLicense}
                  onCheckedChange={(checked) =>
                    handleInputChange("hasLicense", checked as boolean)
                  }
                />
                <label htmlFor="hasLicense" className="text-sm font-medium">
                  Business License
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasBusinessPermit"
                  checked={formData.hasBusinessPermit}
                  onCheckedChange={(checked) =>
                    handleInputChange("hasBusinessPermit", checked as boolean)
                  }
                />
                <label
                  htmlFor="hasBusinessPermit"
                  className="text-sm font-medium"
                >
                  Business Permit
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasTaxCertificate"
                  checked={formData.hasTaxCertificate}
                  onCheckedChange={(checked) =>
                    handleInputChange("hasTaxCertificate", checked as boolean)
                  }
                />
                <label
                  htmlFor="hasTaxCertificate"
                  className="text-sm font-medium"
                >
                  Tax Registration Certificate
                </label>
              </div>
            </div>

            <div className="pt-4">
              <Button variant="outline" type="button">
                <Upload className="h-4 w-4 mr-2" />
                Upload Supporting Documents
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                Upload scanned copies of all checked documents (PDF, JPG, PNG)
              </p>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Any additional information about the station..."
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-6 border-t">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit">Submit Registration</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
