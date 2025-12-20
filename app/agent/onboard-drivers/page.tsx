"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Phone,
  IdCard,
  Car,
  MapPin,
  Upload,
  CheckCircle,
  XCircle,
  AlertCircle,
  Save,
  UserPlus,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation } from "@tanstack/react-query";
import Image from "next/image";

type EmploymentType = "self_employed" | "company_employed" | "platform_driver";
//   | "salaried" | "contract" |

type VehicleType = "car" | "motorcycle" | "truck" | "three_wheeler";

type GenderType = "male" | "female" | "other";

// Driver onboarding schema
const driverSchema = z.object({
  // Personal Information
  fullName: z.string().min(2, "Full name is required"),
  phoneNumber: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required").optional(),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"]),

  // Address Information
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  region: z.string().min(2, "Region is required"),

  // Vehicle Information
  vehicleType: z.enum(["car", "motorcycle", "truck", "three_wheeler"]),
  vehicleModel: z.string().min(2, "Vehicle model is required"),
  vehicleYear: z.string().min(4, "Vehicle year is required"),
  licensePlate: z.string().min(3, "License plate is required"),

  // Driving Information
  licenseNumber: z.string().min(5, "Driver's license number is required"),
  licenseExpiry: z.string().min(1, "License expiry date is required"),
  yearsDriving: z.number().min(0, "Years driving is required"),

  // Employment Information
  employmentType: z.enum([
    "self_employed",
    "company_employed",
    "platform_driver",
  ]),
  dailyTrips: z.number().min(1, "Daily trips is required"),
  estimatedDailyIncome: z.number().min(100, "Estimated income is required"),

  // Emergency Contact
  emergencyContactName: z.string().min(2, "Emergency contact name is required"),
  emergencyContactPhone: z
    .string()
    .min(10, "Emergency contact phone is required"),
  emergencyContactRelation: z.string().min(2, "Relationship is required"),

  // Additional Information
  notes: z.string().optional(),
});

type DriverFormData = z.infer<typeof driverSchema>;

// Mock API functions
const mockCreateDriver = async (data: DriverFormData) => {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API delay

  // Simulate success/failure
  const success = Math.random() > 0.2; // 80% success rate

  if (!success) {
    throw new Error("Network error or duplicate driver found");
  }

  return {
    success: true,
    driverId: `DRV-${Date.now().toString().slice(-6)}`,
    message: "Driver registered successfully",
    timestamp: new Date().toISOString(),
  };
};

const mockCheckDriverExists = async (phoneNumber: string) => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Mock: Assume some numbers already exist
  const existingNumbers = ["0912345678", "0923456789", "0934567890"];
  return {
    exists: existingNumbers.includes(phoneNumber),
    message: existingNumbers.includes(phoneNumber)
      ? "Driver with this phone already registered"
      : "Phone number available",
  };
};

export default function OnboardDriversPage() {
  const [activeTab, setActiveTab] = useState("personal");
  const [documents, setDocuments] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DriverFormData>({
    resolver: zodResolver(driverSchema),
    defaultValues: {
      gender: "male",
      vehicleType: "car",
      employmentType: "self_employed",
      yearsDriving: 1,
      dailyTrips: 5,
      estimatedDailyIncome: 500,
    },
  });

  // Watch phone number for validation
  const phoneNumber = watch("phoneNumber");

  // Check if driver exists
  const { data: driverCheck, refetch: checkDriver } = useQuery({
    queryKey: ["check-driver", phoneNumber],
    queryFn: () => mockCheckDriverExists(phoneNumber || ""),
    enabled: false, // Don't run automatically
  });

  // Create driver mutation
  const createDriverMutation = useMutation({
    mutationFn: mockCreateDriver,
    onSuccess: (data) => {
      toast.success("Driver Onboarded Successfully!", {
        description: `Driver ID: ${data.driverId}. The driver can now apply for fuel credit.`,
        duration: 5000,
      });
      reset(); // Reset form
      setDocuments([]);
      setPreviewUrl(null);
      setActiveTab("personal");
    },
    onError: (error) => {
      toast.error("Registration Failed", {
        description:
          error.message || "Please check the information and try again.",
        duration: 5000,
      });
    },
  });

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newDocuments = Array.from(files);
    setDocuments((prev) => [...prev, ...newDocuments]);

    // Create preview for first image
    if (newDocuments[0] && newDocuments[0].type.startsWith("image/")) {
      const url = URL.createObjectURL(newDocuments[0]);
      setPreviewUrl(url);
    }
  };

  // Remove document
  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  // Check driver existence
  const handleCheckDriver = () => {
    if (phoneNumber && phoneNumber.length >= 10) {
      checkDriver();
    } else {
      toast.warning("Please enter a valid phone number first");
    }
  };

  // Form submission
  const onSubmit = async (data: DriverFormData) => {
    if (documents.length === 0) {
      toast.warning("Please upload at least one document");
      return;
    }

    await createDriverMutation.mutateAsync(data);
  };

  // Document types
  const documentTypes = [
    "Driver's License",
    "National ID",
    "Vehicle Registration",
    "Insurance Certificate",
    "Profile Photo",
    "Other",
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Onboard New Driver
          </h1>
          <p className="text-gray-600 mt-2">
            Register new drivers for fuel credit eligibility. Complete all
            required information.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-green-50 text-green-700">
            <UserPlus className="h-3 w-3 mr-1" />
            Agent Portal
          </Badge>
          <Badge className="bg-blue-100 text-blue-700">
            {documents.length} documents
          </Badge>
        </div>
      </div>

      {/* Progress & Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-blue-100 mr-3">
                <User className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Today&apos;s Onboarding</p>
                <p className="text-xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-green-100 mr-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Successful</p>
                <p className="text-xl font-bold">42</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-amber-100 mr-3">
                <AlertCircle className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Pending Review</p>
                <p className="text-xl font-bold">5</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-red-100 mr-3">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Rejected</p>
                <p className="text-xl font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Driver Registration Form</CardTitle>
              <CardDescription>
                Fill in all required information for driver registration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid grid-cols-5 mb-6">
                  <TabsTrigger value="personal">
                    <User className="h-4 w-4 mr-2" />
                    Personal
                  </TabsTrigger>
                  <TabsTrigger value="vehicle">
                    <Car className="h-4 w-4 mr-2" />
                    Vehicle
                  </TabsTrigger>
                  <TabsTrigger value="license">
                    <IdCard className="h-4 w-4 mr-2" />
                    License
                  </TabsTrigger>
                  <TabsTrigger value="employment">
                    <MapPin className="h-4 w-4 mr-2" />
                    Employment
                  </TabsTrigger>
                  <TabsTrigger value="emergency">
                    <Phone className="h-4 w-4 mr-2" />
                    Emergency
                  </TabsTrigger>
                </TabsList>

                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Personal Information Tab */}
                  <TabsContent value="personal" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="fullName"
                          placeholder="John Doe"
                          {...register("fullName")}
                          className={errors.fullName ? "border-red-500" : ""}
                        />
                        {errors.fullName && (
                          <p className="text-sm text-red-500">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phoneNumber">
                          Phone Number <span className="text-red-500">*</span>
                        </Label>
                        <div className="flex space-x-2">
                          <Input
                            id="phoneNumber"
                            placeholder="0912345678"
                            {...register("phoneNumber")}
                            className={
                              errors.phoneNumber ? "border-red-500" : ""
                            }
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={handleCheckDriver}
                            disabled={!phoneNumber || phoneNumber.length < 10}
                          >
                            Check
                          </Button>
                        </div>
                        {errors.phoneNumber && (
                          <p className="text-sm text-red-500">
                            {errors.phoneNumber.message}
                          </p>
                        )}
                        {driverCheck && (
                          <div
                            className={`text-sm ${
                              driverCheck.exists
                                ? "text-red-500"
                                : "text-green-500"
                            }`}
                          >
                            {driverCheck.message}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email (Optional)</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          {...register("email")}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">
                          Date of Birth <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          {...register("dateOfBirth")}
                          className={errors.dateOfBirth ? "border-red-500" : ""}
                        />
                        {errors.dateOfBirth && (
                          <p className="text-sm text-red-500">
                            {errors.dateOfBirth.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          onValueChange={(value) =>
                            setValue("gender", value as GenderType)
                          }
                          defaultValue="male"
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">
                        Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="address"
                        placeholder="Street, House Number"
                        {...register("address")}
                        className={errors.address ? "border-red-500" : ""}
                      />
                      {errors.address && (
                        <p className="text-sm text-red-500">
                          {errors.address.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">
                          City <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="city"
                          placeholder="Addis Ababa"
                          {...register("city")}
                          className={errors.city ? "border-red-500" : ""}
                        />
                        {errors.city && (
                          <p className="text-sm text-red-500">
                            {errors.city.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="region">
                          Region <span className="text-red-500">*</span>
                        </Label>
                        <Select
                          onValueChange={(value) => setValue("region", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select region" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="addis">Addis Ababa</SelectItem>
                            <SelectItem value="oromia">Oromia</SelectItem>
                            <SelectItem value="amhara">Amhara</SelectItem>
                            <SelectItem value="tigray">Tigray</SelectItem>
                            <SelectItem value="snnp">SNNP</SelectItem>
                            <SelectItem value="somali">Somali</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.region && (
                          <p className="text-sm text-red-500">
                            {errors.region.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Vehicle Information Tab */}
                  <TabsContent value="vehicle" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vehicleType">Vehicle Type</Label>
                        <Select
                          onValueChange={(value) =>
                            setValue("vehicleType", value as VehicleType)
                          }
                          defaultValue="car"
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select vehicle type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="car">Car</SelectItem>
                            <SelectItem value="motorcycle">
                              Motorcycle
                            </SelectItem>
                            <SelectItem value="truck">Truck</SelectItem>
                            <SelectItem value="three_wheeler">
                              Three Wheeler
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="vehicleModel">
                          Vehicle Model <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="vehicleModel"
                          placeholder="Toyota Corolla"
                          {...register("vehicleModel")}
                          className={
                            errors.vehicleModel ? "border-red-500" : ""
                          }
                        />
                        {errors.vehicleModel && (
                          <p className="text-sm text-red-500">
                            {errors.vehicleModel.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="vehicleYear">
                          Vehicle Year <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="vehicleYear"
                          type="number"
                          placeholder="2020"
                          min="2000"
                          max="2024"
                          {...register("vehicleYear", { valueAsNumber: true })}
                          className={errors.vehicleYear ? "border-red-500" : ""}
                        />
                        {errors.vehicleYear && (
                          <p className="text-sm text-red-500">
                            {errors.vehicleYear.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="licensePlate">
                          License Plate <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="licensePlate"
                          placeholder="AA-123-BB"
                          {...register("licensePlate")}
                          className={
                            errors.licensePlate ? "border-red-500" : ""
                          }
                        />
                        {errors.licensePlate && (
                          <p className="text-sm text-red-500">
                            {errors.licensePlate.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  {/* License Information Tab */}
                  <TabsContent value="license" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="licenseNumber">
                          License Number <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="licenseNumber"
                          placeholder="DL-1234567"
                          {...register("licenseNumber")}
                          className={
                            errors.licenseNumber ? "border-red-500" : ""
                          }
                        />
                        {errors.licenseNumber && (
                          <p className="text-sm text-red-500">
                            {errors.licenseNumber.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="licenseExpiry">
                          License Expiry <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="licenseExpiry"
                          type="date"
                          {...register("licenseExpiry")}
                          className={
                            errors.licenseExpiry ? "border-red-500" : ""
                          }
                        />
                        {errors.licenseExpiry && (
                          <p className="text-sm text-red-500">
                            {errors.licenseExpiry.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="yearsDriving">
                          Years Driving <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="yearsDriving"
                          type="number"
                          min="0"
                          max="50"
                          placeholder="5"
                          {...register("yearsDriving", { valueAsNumber: true })}
                          className={
                            errors.yearsDriving ? "border-red-500" : ""
                          }
                        />
                        {errors.yearsDriving && (
                          <p className="text-sm text-red-500">
                            {errors.yearsDriving.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Employment Information Tab */}
                  <TabsContent value="employment" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="employmentType">Employment Type</Label>
                        <Select
                          onValueChange={(value) =>
                            setValue("employmentType", value as EmploymentType)
                          }
                          defaultValue="self_employed"
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select employment type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="self_employed">
                              Self Employed
                            </SelectItem>
                            <SelectItem value="company_employed">
                              Company Employed
                            </SelectItem>
                            <SelectItem value="platform_driver">
                              Platform Driver (Uber/Bolt)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dailyTrips">
                          Daily Trips (Avg){" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="dailyTrips"
                          type="number"
                          min="1"
                          max="50"
                          placeholder="5"
                          {...register("dailyTrips", { valueAsNumber: true })}
                          className={errors.dailyTrips ? "border-red-500" : ""}
                        />
                        {errors.dailyTrips && (
                          <p className="text-sm text-red-500">
                            {errors.dailyTrips.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="estimatedDailyIncome">
                          Estimated Daily Income (ETB){" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="estimatedDailyIncome"
                          type="number"
                          min="100"
                          placeholder="500"
                          {...register("estimatedDailyIncome", {
                            valueAsNumber: true,
                          })}
                          className={
                            errors.estimatedDailyIncome ? "border-red-500" : ""
                          }
                        />
                        {errors.estimatedDailyIncome && (
                          <p className="text-sm text-red-500">
                            {errors.estimatedDailyIncome.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Emergency Contact Tab */}
                  <TabsContent value="emergency" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactName">
                          Contact Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="emergencyContactName"
                          placeholder="Jane Doe"
                          {...register("emergencyContactName")}
                          className={
                            errors.emergencyContactName ? "border-red-500" : ""
                          }
                        />
                        {errors.emergencyContactName && (
                          <p className="text-sm text-red-500">
                            {errors.emergencyContactName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactPhone">
                          Contact Phone <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="emergencyContactPhone"
                          placeholder="0912345678"
                          {...register("emergencyContactPhone")}
                          className={
                            errors.emergencyContactPhone ? "border-red-500" : ""
                          }
                        />
                        {errors.emergencyContactPhone && (
                          <p className="text-sm text-red-500">
                            {errors.emergencyContactPhone.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactRelation">
                          Relationship <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="emergencyContactRelation"
                          placeholder="Spouse, Parent, Sibling"
                          {...register("emergencyContactRelation")}
                          className={
                            errors.emergencyContactRelation
                              ? "border-red-500"
                              : ""
                          }
                        />
                        {errors.emergencyContactRelation && (
                          <p className="text-sm text-red-500">
                            {errors.emergencyContactRelation.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any additional information about the driver..."
                        rows={3}
                        {...register("notes")}
                      />
                    </div>
                  </TabsContent>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        const tabs = [
                          "personal",
                          "vehicle",
                          "license",
                          "employment",
                          "emergency",
                        ];
                        const currentIndex = tabs.indexOf(activeTab);
                        if (currentIndex > 0) {
                          setActiveTab(tabs[currentIndex - 1]);
                        }
                      }}
                      disabled={activeTab === "personal"}
                    >
                      Previous
                    </Button>

                    {activeTab !== "emergency" ? (
                      <Button
                        type="button"
                        onClick={() => {
                          const tabs = [
                            "personal",
                            "vehicle",
                            "license",
                            "employment",
                            "emergency",
                          ];
                          const currentIndex = tabs.indexOf(activeTab);
                          if (currentIndex < tabs.length - 1) {
                            setActiveTab(tabs[currentIndex + 1]);
                          }
                        }}
                      >
                        Next
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        disabled={
                          isSubmitting || createDriverMutation.isPending
                        }
                      >
                        {isSubmitting || createDriverMutation.isPending ? (
                          <>
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" />
                            Registering Driver...
                          </>
                        ) : (
                          <>
                            <Save className="mr-2 h-4 w-4" />
                            Complete Registration
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </form>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Documents & Preview */}
        <div className="space-y-6">
          {/* Document Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Required Documents</CardTitle>
              <CardDescription>
                Upload necessary documents for verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload driver&apos;s documents
                  </p>
                  <input
                    type="file"
                    id="document-upload"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Label htmlFor="document-upload">
                    <Button variant="outline" asChild>
                      <span>Choose Files</span>
                    </Button>
                  </Label>
                  <p className="text-xs text-gray-500 mt-2">
                    PDF, JPG, PNG up to 5MB each
                  </p>
                </div>

                {/* Document List */}
                {documents.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium">
                      Uploaded Documents ({documents.length})
                    </h4>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {documents.map((doc, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded"
                        >
                          <div className="flex items-center">
                            <FileText className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="text-sm truncate max-w-37.5">
                              {doc.name}
                            </span>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeDocument(index)}
                          >
                            <XCircle className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Document Types */}
                <div>
                  <h4 className="font-medium mb-2">Required Documents:</h4>
                  <ul className="space-y-1">
                    {documentTypes.map((type, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                        {type}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          {previewUrl && (
            <Card>
              <CardHeader>
                <CardTitle>Document Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={previewUrl}
                    alt="Document preview"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2 text-center">
                  First image preview
                </p>
              </CardContent>
            </Card>
          )}

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Onboarding Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Today&apos;s Target
                  </span>
                  <span className="font-medium">5 drivers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Monthly Target</span>
                  <span className="font-medium">100 drivers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="font-medium text-green-600">94%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Avg. Time</span>
                  <span className="font-medium">8 minutes</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
