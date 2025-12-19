import type { Metadata } from "next";
import { BankSidebar } from "@/components/admin/bank-sidebar";
import { MobileSidebar } from "@/components/admin/mobile-sidebar";
import { Building, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const metadata: Metadata = {
  title: "Bank Admin - Smart Fuel Financing",
  description: "Bank administration dashboard for fuel credit management",
};

export default function BankAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50">
      <BankSidebar />
      <div className="lg:pl-64">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b px-4 py-3 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Building className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold">Bank Admin</h1>
                <p className="text-xs text-gray-500">Dashboard</p>
              </div>
            </div>
            <MobileSidebar />
          </div>
        </div>

        {/* Desktop Header - Bank Admin Specific */}
        <header className="hidden lg:block bg-white border-b sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Building className="h-6 w-6 text-blue-600" />
                  <div>
                    <h1 className="font-semibold text-lg">
                      Bank Administration
                    </h1>
                    <p className="text-sm text-gray-500">
                      Commercial Bank of Ethiopia
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                    5
                  </Badge>
                </Button>

                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      BA
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="text-sm font-medium">Bank Manager</p>
                    <p className="text-xs text-gray-500">admin@cbe.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-6">{children}</div>
      </div>
    </div>
  );
}
