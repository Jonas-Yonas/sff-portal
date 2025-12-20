import type { Metadata } from "next";
import { SuperSidebar } from "@/components/super-admin/super-sidebar";
import { Shield, Bell, Globe, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MobileSuperSidebar } from "@/components/super-admin/mobile-super-sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SignOutButton } from "@/components/auth/signout-button";

export const metadata: Metadata = {
  title: "Super Admin - Smart Fuel Financing",
  description: "System-wide administration and monitoring",
};

export default function SuperAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50">
      <SuperSidebar />
      <div className="lg:pl-64">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b px-4 py-3 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold">Super Admin</h1>
                <p className="text-xs text-gray-500">System Dashboard</p>
              </div>
            </div>
            <MobileSuperSidebar />
          </div>
        </div>

        {/* Desktop Header */}
        <header className="hidden lg:block bg-white border-b sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Shield className="h-6 w-6 text-purple-600" />
                  <div>
                    <h1 className="font-semibold text-lg">
                      Super Administration
                    </h1>
                    <p className="text-sm text-gray-500">
                      Kifiya • System Management
                    </p>
                  </div>
                </div>
                <Badge className="bg-purple-100 text-purple-700">
                  System Role
                </Badge>
              </div>

              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                    9
                  </Badge>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center space-x-3 p-2"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-purple-100 text-purple-700">
                          SA
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                        <p className="text-sm font-medium">
                          System Administrator
                        </p>
                        <p className="text-xs text-gray-500">
                          admin@kifiya.com
                        </p>
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <SignOutButton
                        className="w-full justify-start"
                        variant="ghost"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                      </SignOutButton>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-6">{children}</div>
      </div>
    </div>
  );
}
