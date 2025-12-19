"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CreditCard,
  TrendingUp,
  AlertTriangle,
  Shield,
  Settings,
  Percent,
  FileCheck,
  BarChart3,
  Building,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";

const bankAdminNavItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Active Loans",
    href: "/admin/loans",
    icon: CreditCard,
    badge: "142",
  },
  {
    title: "Repayment Rate",
    href: "/admin/repayment",
    icon: TrendingUp,
  },
  {
    title: "Default Risk",
    href: "/admin/risk",
    icon: AlertTriangle,
    badge: "12",
    variant: "destructive" as const,
  },
  {
    title: "Credit Limits",
    href: "/admin/limits",
    icon: Shield,
    description: "Set max fuel per driver",
  },
  {
    title: "Interest & Fees",
    href: "/admin/fees",
    icon: Percent,
    description: "Configure service charges",
  },
  {
    title: "Driver Approval",
    href: "/admin/approval",
    icon: FileCheck,
    badge: "8",
    description: "Approve or pause drivers",
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
  {
    title: "Bank Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export function BankSidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50">
      <div className="flex flex-col grow bg-white border-r pt-5 pb-4 overflow-y-auto">
        {/* SIDEBAR HEADER */}
        <div className="px-4 mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Building className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Bank Admin</h2>
              <p className="text-sm text-gray-500">
                Commercial Bank of Ethiopia
              </p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-700">Role</span>
              <Badge className="bg-blue-100 text-blue-700">
                Financial Admin
              </Badge>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 space-y-1">
          {bankAdminNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex flex-col px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Icon
                      className={cn(
                        "mr-3 h-5 w-5 shrink-0",
                        isActive ? "text-blue-600" : "text-gray-500"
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
                          : "bg-blue-100 text-blue-700"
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

        {/* QUICK STATS */}
        <div className="mt-auto px-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-medium text-sm text-blue-900 mb-2">
              Today&apos;s Snapshot
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-blue-700">Loan Volume</span>
                <span className="font-semibold">ETB 2.4M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-700">Pending Approval</span>
                <span className="font-semibold">8 drivers</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-700">Default Rate</span>
                <span className="font-semibold">3.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
