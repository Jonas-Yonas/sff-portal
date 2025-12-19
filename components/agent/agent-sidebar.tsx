"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building,
  FileCheck,
  Eye,
  MapPin,
  AlertCircle,
  Upload,
  Settings,
  Car,
  UserCog,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const agentNavItems = [
  {
    title: "Field Dashboard",
    href: "/agent",
    icon: LayoutDashboard,
  },
  {
    title: "Onboard Drivers",
    href: "/agent/onboard-drivers",
    icon: Users,
    badge: "5",
    description: "Register new drivers",
  },
  {
    title: "Driver Management",
    href: "/agent/drivers",
    icon: UserCog,
    description: "View and manage drivers",
  },
  {
    title: "Station Management",
    href: "/agent/stations",
    icon: Building,
    description: "Manage stations",
  },
  {
    title: "Document Verification",
    href: "/agent/verification",
    icon: FileCheck,
    badge: "12",
    variant: "destructive" as const,
    description: "Verify IDs & licenses",
  },
  {
    title: "Field Monitoring",
    href: "/agent/monitoring",
    icon: Eye,
    description: "Live driver activity",
  },
  {
    title: "Station Visits",
    href: "/agent/visits",
    icon: MapPin,
  },
  {
    title: "Issue Reporting",
    href: "/agent/issues",
    icon: AlertCircle,
    badge: "7",
  },
  {
    title: "Document Upload",
    href: "/agent/upload",
    icon: Upload,
  },
  {
    title: "Agent Settings",
    href: "/agent/settings",
    icon: Settings,
  },
];

export function AgentSidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50">
      <div className="flex flex-col grow bg-white border-r pt-5 pb-4 overflow-y-auto">
        {/* SIDEBAR HEADER */}
        <div className="px-4 mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
              <Car className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Agent Portal</h2>
              <p className="text-sm text-gray-500">
                Field Operations & Onboarding
              </p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-green-700">
                Field Role
              </span>
              <Badge className="bg-green-100 text-green-700">Field Agent</Badge>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 space-y-1">
          {agentNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex flex-col px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-green-50 text-green-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Icon
                      className={cn(
                        "mr-3 h-5 w-5 shrink-0",
                        isActive ? "text-green-600" : "text-gray-500"
                      )}
                    />
                    <span className="font-medium">{item.title}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={cn(
                        "px-2 py-0.5 text-xs font-semibold rounded-full",
                        item.variant === "destructive"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.description && (
                  <div className="mt-1 ml-8 text-xs text-gray-500">
                    {item.description}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* FIELD STATS */}
        <div className="mt-auto px-4">
          <div className="bg-green-50 rounded-xl p-4">
            <h4 className="font-medium text-sm text-green-900 mb-2">
              Field Stats
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-green-700">Today&apos;s Onboarding</span>
                <span className="font-semibold">8 drivers</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-green-700">Pending Verification</span>
                <span className="font-semibold">12 docs</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-green-700">Active in Field</span>
                <span className="font-semibold">142 drivers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
