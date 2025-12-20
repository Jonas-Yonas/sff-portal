import type { Metadata } from "next";
import { AgentSidebar } from "@/components/agent/agent-sidebar";
import { Car, Bell, MapPin, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MobileAgentSidebar } from "@/components/agent/mobile-agent-sidebar";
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
  title: "Agent Portal - Smart Fuel Financing",
  description: "Field operations and driver onboarding",
};

export default function AgentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AgentSidebar />
      <div className="lg:pl-64">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b px-4 py-3 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                <Car className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold">Agent Portal</h1>
                <p className="text-xs text-gray-500">Field Dashboard</p>
              </div>
            </div>
            <MobileAgentSidebar />
          </div>
        </div>

        {/* Desktop Header */}
        <header className="hidden lg:block bg-white border-b sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <div>
                    <h1 className="font-semibold text-lg">Agent Portal</h1>
                    <p className="text-sm text-gray-500">
                      Field Operations & Onboarding
                    </p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">
                  Field Agent
                </Badge>
              </div>

              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                    7
                  </Badge>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center space-x-3 p-2"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-green-100 text-green-700">
                          AG
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                        <p className="text-sm font-medium">Field Agent</p>
                        <p className="text-xs text-gray-500">
                          agent@kifiya.com
                        </p>
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Agent Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Agent Settings</span>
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
