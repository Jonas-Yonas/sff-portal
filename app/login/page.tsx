"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoggingIn, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  // Test data based on your schema
  const testUsers = [
    {
      email: "bank@demo.com",
      password: "demo123",
      role: "bank_admin",
      username: "bankadmin",
      full_name: "Bank Admin",
      phone_number: "+1234567890",
    },
    {
      email: "super@demo.com",
      password: "demo123",
      role: "super_admin",
      username: "superadmin",
      full_name: "Super Admin",
      phone_number: "+1234567891",
    },
    {
      email: "agent@demo.com",
      password: "demo123",
      role: "agent",
      username: "fieldagent",
      full_name: "Field Agent",
      phone_number: "+1234567892",
    },
  ];

  const handleTestUser = (user: (typeof testUsers)[0]) => {
    setEmail(user.email);
    setPassword(user.password);

    // Auto-submit after a delay
    setTimeout(() => {
      login({ email: user.email, password: user.password });
    }, 100);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Login to Smart Fuel Portal</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="text-red-500 text-sm p-3 bg-red-50 rounded">
                {typeof error === "object" && "message" in error
                  ? error.message
                  : "Login failed. Please check your credentials."}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoggingIn}>
              {isLoggingIn ? "Logging in..." : "Login"}
            </Button>

            {/* Test user buttons */}
            <div className="space-y-2 mt-4">
              <p className="text-sm text-gray-500">Test accounts:</p>
              {testUsers.map((user) => (
                <Button
                  key={user.email}
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => handleTestUser(user)}
                  disabled={isLoggingIn}
                >
                  {user.role.replace("_", " ").toUpperCase()}
                </Button>
              ))}
            </div>

            <div className="text-center mt-4">
              <p className="text-sm text-gray-600">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="text-blue-600 hover:underline"
                >
                  Sign up here
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
