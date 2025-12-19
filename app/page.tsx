import { MainHeader } from "@/components/layout/main-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Fuel,
  Building,
  Shield,
  Users,
  ArrowRight,
  BarChart3,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const portals = [
    {
      title: "Bank Admin",
      description:
        "Manage loans, repayment rates, credit limits, and driver approvals",
      icon: Building,
      href: "/admin",
      color: "blue",
      features: [
        "Active Loans",
        "Repayment Dashboard",
        "Default Risk",
        "Credit Limits",
      ],
    },
    {
      title: "Super Admin",
      description:
        "System-wide overview, risk dashboard, policy controls, and bank performance",
      icon: Shield,
      href: "/super-admin",
      color: "purple",
      features: [
        "System Analytics",
        "Risk Dashboard",
        "Policy Controls",
        "Bank Comparison",
      ],
    },
    {
      title: "Agent Portal",
      description:
        "Onboard drivers & stations, verify documents, field monitoring",
      icon: Users,
      href: "/agent",
      color: "green",
      features: [
        "Driver Onboarding",
        "Station Registration",
        "Document Verification",
        "Field Monitoring",
      ],
    },
  ];

  const stats = [
    { label: "Total Drivers", value: "12,847", change: "+12%" },
    { label: "Active Loans", value: "ETB 4.2M", change: "+8%" },
    { label: "Repayment Rate", value: "94.3%", change: "+2.1%" },
    { label: "Fuel Financed", value: "128,450L", change: "+15%" },
  ];

  return (
    <>
      <MainHeader />
      <div className="p-6 space-y-8 px-48 mx-auto">
        {/* Hero Section */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="lg:flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <Fuel className="h-10 w-10" />
                <h1 className="text-3xl font-bold">Smart Fuel Financing</h1>
              </div>
              <p className="text-blue-100 text-lg lg:max-w-2xl">
                AI-powered fuel credit management system for banks, agents, and
                administrators. Monitor risk, manage loans, and drive financial
                inclusion.
              </p>
            </div>
            <div className="mt-6 lg:mt-0 lg:ml-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-2">Quick Stats</h3>
                <div className="space-y-2">
                  <div className="flex justify-between gap-2">
                    <span className="text-blue-200">System Uptime</span>
                    <span className="font-bold">99.9%</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-blue-200">AI Model Accuracy </span>
                    <span className="font-bold">92.4%</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-blue-200">Active Sessions</span>
                    <span className="font-bold">142</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      stat.change.startsWith("+")
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        stat.change.startsWith("+")
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: "75%" }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Portal Selection */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold">Administration Portals</h2>
              <p className="text-gray-600">
                Select your role to access the appropriate dashboard
              </p>
            </div>
            <Button variant="outline">
              <BarChart3 className="mr-2 h-4 w-4" />
              View All Analytics
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portals.map((portal) => {
              const Icon = portal.icon;
              const colorClasses = {
                blue: {
                  bg: "bg-blue-100",
                  text: "text-blue-600",
                  badge: "bg-blue-50 text-blue-700",
                },
                purple: {
                  bg: "bg-purple-100",
                  text: "text-purple-600",
                  badge: "bg-purple-50 text-purple-700",
                },
                green: {
                  bg: "bg-green-100",
                  text: "text-green-600",
                  badge: "bg-green-50 text-green-700",
                },
              };
              const colors =
                colorClasses[portal.color as keyof typeof colorClasses] ||
                colorClasses.blue;

              return (
                <Card
                  key={portal.title}
                  className="border-2 hover:border-blue-300 transition-all h-full"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-lg ${colors.bg}`}>
                        <Icon className={`h-6 w-6 ${colors.text}`} />
                      </div>
                      <Badge variant="outline" className={colors.badge}>
                        {portal.title.includes("Bank")
                          ? "Bank Role"
                          : portal.title.includes("Super")
                          ? "System Role"
                          : "Field Role"}
                      </Badge>
                    </div>
                    <CardTitle className="mt-4">{portal.title}</CardTitle>
                    <CardDescription>{portal.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col h-full">
                    <ul className="space-y-2 mb-6 flex-1">
                      {portal.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <div className="h-1.5 w-1.5 rounded-full bg-gray-400 mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={portal.href}>
                      <Button className="w-full" variant="default">
                        Access Portal
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Alerts & Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
                <CardTitle>System Alerts</CardTitle>
              </div>
              <CardDescription>
                Recent issues requiring attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start p-3 bg-amber-50 rounded-lg">
                  <div className="h-2 w-2 rounded-full bg-amber-500 mt-2 mr-3"></div>
                  <div className="flex-1">
                    <p className="font-medium">High Default Risk Detected</p>
                    <p className="text-sm text-gray-600">
                      5 drivers showing repayment delays
                    </p>
                    <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Review
                  </Button>
                </div>
                <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                  <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 mr-3"></div>
                  <div className="flex-1">
                    <p className="font-medium">New Station Registration</p>
                    <p className="text-sm text-gray-600">
                      3 stations pending verification
                    </p>
                    <p className="text-xs text-gray-500 mt-1">4 hours ago</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Verify
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest system transactions and updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    action: "Credit Approved",
                    user: "DRV-8923",
                    amount: "ETB 15,000",
                    time: "10:24 AM",
                  },
                  {
                    action: "Repayment Received",
                    user: "DRV-4512",
                    amount: "ETB 8,500",
                    time: "09:45 AM",
                  },
                  {
                    action: "Driver Onboarded",
                    user: "New Driver",
                    amount: "-",
                    time: "Yesterday",
                  },
                  {
                    action: "Risk Score Updated",
                    user: "DRV-6712",
                    amount: "Score: 68",
                    time: "Yesterday",
                  },
                ].map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.user}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{activity.amount}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
