"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shield,
  Building,
  AlertTriangle,
  Users,
  Fuel,
  Settings,
  BarChart3,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const superAdminNavItems = [
  {
    title: "System Overview",
    href: "/super-admin",
    icon: LayoutDashboard,
    description: "Total drivers, stations, fuel financed",
  },
  {
    title: "Risk Dashboard",
    href: "/super-admin/risk",
    icon: AlertTriangle,
    badge: "24",
    variant: "destructive" as const,
  },
  {
    title: "Bank Performance",
    href: "/super-admin/banks",
    icon: Building,
    description: "Compare bank metrics",
  },
  {
    title: "Policy Controls",
    href: "/super-admin/policy",
    icon: Shield,
    description: "Scoring rules & global limits",
  },
  {
    title: "Fuel Pricing",
    href: "/super-admin/pricing",
    icon: Fuel,
    description: "Configure fuel prices",
  },
  {
    title: "Station Management",
    href: "/super-admin/stations",
    icon: Users,
  },
  {
    title: "Analytics",
    href: "/super-admin/analytics",
    icon: BarChart3,
  },
  {
    title: "System Settings",
    href: "/super-admin/settings",
    icon: Settings,
  },
];

export function SuperSidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50">
      <div className="flex flex-col grow bg-white border-r pt-5 pb-4 overflow-y-auto">
        {/* SIDEBAR HEADER */}
        <div className="px-4 mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
              <Globe className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Super Admin</h2>
              <p className="text-sm text-gray-500">
                Kifiya • System Management
              </p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-purple-700">
                System Role
              </span>
              <Badge className="bg-purple-100 text-purple-700">
                Super Admin
              </Badge>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 space-y-1">
          {superAdminNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex flex-col px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Icon
                      className={cn(
                        "mr-3 h-5 w-5 shrink-0",
                        isActive ? "text-purple-600" : "text-gray-500"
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
                          : "bg-purple-100 text-purple-700"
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

        {/* SYSTEM STATS */}
        <div className="mt-auto px-4">
          <div className="bg-purple-50 rounded-xl p-4">
            <h4 className="font-medium text-sm text-purple-900 mb-2">
              System Stats
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-purple-700">Total Drivers</span>
                <span className="font-semibold">12,847</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-purple-700">Total Stations</span>
                <span className="font-semibold">348</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-purple-700">Fuel Financed</span>
                <span className="font-semibold">128,450L</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
