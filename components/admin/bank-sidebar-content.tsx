"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CreditCard,
  TrendingUp,
  AlertTriangle,
  Users,
  Settings,
  FileText,
  BarChart3,
  Building,
  Shield,
  FileCheck,
  Percent,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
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
    title: "Driver Management",
    href: "/admin/drivers",
    icon: Users,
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
  {
    title: "Reports",
    href: "/admin/reports",
    icon: FileText,
  },
];

export function BankSidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  const handleLinkClick = () => {
    if (onClose && window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <div className="flex flex-col h-full py-6">
      {/* Sidebar Header */}
      <div className="px-4 mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <Building className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Bank Admin</h2>
            <p className="text-sm text-gray-500">Fuel Credit Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              )}
              onClick={handleLinkClick}
            >
              <div className="flex items-center">
                <Icon
                  className={cn(
                    "mr-3 h-5 w-5 shrink-0",
                    isActive ? "text-blue-600" : "text-gray-500"
                  )}
                />
                {item.title}
              </div>
              {item.badge && (
                <span
                  className={cn(
                    "px-2 py-0.5 text-xs font-semibold rounded-full",
                    item.variant === "destructive"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Quick Stats */}
      <div className="mt-auto px-4">
        <div className="bg-blue-50 rounded-xl p-4">
          <h4 className="font-medium text-sm text-blue-900 mb-2">
            Quick Stats
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-blue-700">Today&apos;s Volume</span>
              <span className="font-semibold">₦2.4M</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-blue-700">Avg. Repayment</span>
              <span className="font-semibold">94.2%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-blue-700">Risk Score</span>
              <span className="font-semibold">Low (28)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
