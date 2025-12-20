"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    full_name: "",
    phone_number: "",
    role: "agent" as "bank_admin" | "super_admin" | "agent" | "driver",
    driver_id: "",
    bank_id: "",
    merchant_id: "",
  });

  const { signup, isSigningUp, error } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (
    value: "bank_admin" | "super_admin" | "agent" | "driver"
  ) => {
    setFormData((prev) => ({ ...prev, role: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare data according to your schema
    const signupData = {
      email: formData.email,
      password: formData.password,
      username: formData.username,
      full_name: formData.full_name,
      phone_number: formData.phone_number,
      role: formData.role,
      ...(formData.driver_id && { driver_id: formData.driver_id }),
      ...(formData.bank_id && { bank_id: formData.bank_id }),
      ...(formData.merchant_id && { merchant_id: formData.merchant_id }),
    };

    try {
      await signup(signupData);
    } catch (err) {
      console.error("Signup failed:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Required Fields */}
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="user@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter password"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Username *</Label>
              <Input
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Enter username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name *</Label>
              <Input
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                placeholder="Enter full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone_number">Phone Number *</Label>
              <Input
                id="phone_number"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                required
                placeholder="Enter phone number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role *</Label>
              <Select value={formData.role} onValueChange={handleRoleChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank_admin">Bank Admin</SelectItem>
                  <SelectItem value="super_admin">Super Admin</SelectItem>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="driver">Driver</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Optional Fields */}
            {formData.role === "driver" && (
              <div className="space-y-2">
                <Label htmlFor="driver_id">Driver ID (Optional)</Label>
                <Input
                  id="driver_id"
                  name="driver_id"
                  value={formData.driver_id}
                  onChange={handleChange}
                  placeholder="Enter driver ID"
                />
              </div>
            )}

            {formData.role === "bank_admin" && (
              <div className="space-y-2">
                <Label htmlFor="bank_id">Bank ID (Optional)</Label>
                <Input
                  id="bank_id"
                  name="bank_id"
                  value={formData.bank_id}
                  onChange={handleChange}
                  placeholder="Enter bank ID"
                />
              </div>
            )}

            {formData.role === "agent" && (
              <div className="space-y-2">
                <Label htmlFor="merchant_id">Merchant ID (Optional)</Label>
                <Input
                  id="merchant_id"
                  name="merchant_id"
                  value={formData.merchant_id}
                  onChange={handleChange}
                  placeholder="Enter merchant ID"
                />
              </div>
            )}

            {error && (
              <div className="text-red-500 text-sm p-3 bg-red-50 rounded">
                {typeof error === "object" && "message" in error
                  ? error.message
                  : "Signup failed. Please try again."}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isSigningUp}>
              {isSigningUp ? "Creating account..." : "Create Account"}
            </Button>

            <div className="text-center mt-4">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:underline">
                  Login here
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
