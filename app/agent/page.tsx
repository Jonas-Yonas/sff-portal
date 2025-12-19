import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Building,
  FileCheck,
  Eye,
  MapPin,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function AgentPage() {
  const fieldTasks = [
    {
      title: "Driver Onboarding",
      count: 5,
      icon: Users,
      description: "New drivers pending registration",
      color: "blue",
      href: "/agent/drivers",
    },
    {
      title: "Driver Management",
      count: 142,
      icon: Users,
      description: "Active drivers to manage",
      color: "green",
      href: "/agent/drivers",
    },
    {
      title: "Station Registration",
      count: 3,
      icon: Building,
      description: "Fuel stations to add",
      color: "purple",
      href: "/agent/stations?tab=register",
    },
    {
      title: "Station Management",
      count: 48,
      icon: Building,
      description: "Existing stations to update",
      color: "orange",
      href: "/agent/stations?tab=list",
    },
    {
      title: "Document Verification",
      count: 12,
      icon: FileCheck,
      description: "IDs and licenses to check",
      color: "amber",
      urgent: true,
      href: "/agent/documents",
    },
    {
      title: "Field Visits",
      count: 7,
      icon: MapPin,
      description: "Scheduled station visits",
      color: "purple",
      href: "/agent/monitoring",
    },
  ];

  return (
    <div className="space-y-6 mx-auto">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Agent Portal Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Field operations, driver onboarding, station management, and document
          verification.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-blue-100">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                5 pending
              </Badge>
            </div>
            <h3 className="font-bold text-lg">Onboard Driver</h3>
            <p className="text-sm text-gray-600 mt-1">Register new driver</p>
            <Link href="/agent/drivers">
              <Button className="w-full mt-4">Start Now</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 hover:border-green-300 transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-green-100">
                <Building className="h-6 w-6 text-green-600" />
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                3 pending
              </Badge>
            </div>
            <h3 className="font-bold text-lg">Register Station</h3>
            <p className="text-sm text-gray-600 mt-1">Add fuel station</p>
            <Link href="/agent/stations?tab=register">
              <Button className="w-full mt-4" variant="outline">
                Start Now
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 hover:border-amber-300 transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-amber-100">
                <FileCheck className="h-6 w-6 text-amber-600" />
              </div>
              <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                12 pending
              </Badge>
            </div>
            <h3 className="font-bold text-lg">Verify Documents</h3>
            <p className="text-sm text-gray-600 mt-1">Check IDs & licenses</p>
            <Link href="/agent/documents">
              <Button className="w-full mt-4">Start Now</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 hover:border-purple-300 transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-purple-100">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                Active
              </Badge>
            </div>
            <h3 className="font-bold text-lg">Field Monitoring</h3>
            <p className="text-sm text-gray-600 mt-1">Live driver activity</p>
            <Link href="/agent/monitoring">
              <Button className="w-full mt-4" variant="outline">
                View Live
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Section */}
      <Card className="border-amber-200 border-2">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-100 shrink-0">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Urgent Attention Required</h3>
              <p className="text-gray-600 mt-1">
                3 station registrations have been pending for over 48 hours.
                Please review and process them immediately to avoid delays in
                service activation.
              </p>
            </div>
            <Link href="/agent/stations?tab=applications">
              <Button variant="default">
                Review Now
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Pending Tasks */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Pending Tasks</CardTitle>
              <CardDescription>
                Field operations requiring attention
              </CardDescription>
            </div>
            <Link href="/agent/tasks">
              <Button variant="ghost" size="sm">
                View All Tasks
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {fieldTasks.map((task, index) => {
              const Icon = task.icon;
              const colorClasses = {
                blue: "bg-blue-50 border-blue-200 hover:bg-blue-100",
                green: "bg-green-50 border-green-200 hover:bg-green-100",
                orange: "bg-orange-50 border-orange-200 hover:bg-orange-100",
                amber: "bg-amber-50 border-amber-200 hover:bg-amber-100",
                purple: "bg-purple-50 border-purple-200 hover:bg-purple-100",
              };

              return (
                <Link key={index} href={task.href} className="space-y-4">
                  <div
                    className={`p-4 rounded-lg border mb-3 ${
                      colorClasses[task.color as keyof typeof colorClasses]
                    } transition-colors cursor-pointer`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div
                          className={`p-2 rounded-lg ${
                            task.color === "blue"
                              ? "bg-blue-100"
                              : task.color === "green"
                              ? "bg-green-100"
                              : task.color === "orange"
                              ? "bg-orange-100"
                              : task.color === "amber"
                              ? "bg-amber-100"
                              : "bg-purple-100"
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${
                              task.color === "blue"
                                ? "text-blue-600"
                                : task.color === "green"
                                ? "text-green-600"
                                : task.color === "orange"
                                ? "text-orange-600"
                                : task.color === "amber"
                                ? "text-amber-600"
                                : "text-purple-600"
                            }`}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{task.title}</h4>
                            {task.urgent && (
                              <Badge className="bg-red-100 text-red-700 hover:bg-red-100 text-xs">
                                Urgent
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">
                            {task.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="font-bold text-lg">{task.count}</span>
                        <Button size="sm" variant="outline">
                          Process
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s Activity</CardTitle>
            <CardDescription>Field operations summary</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Drivers Onboarded</span>
                  <div className="text-xs text-gray-500">
                    +15% from yesterday
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-2xl">8</span>
                  <div className="text-xs text-green-600 font-medium">
                    ✓ On target
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Stations Visited</span>
                  <div className="text-xs text-gray-500">Site inspections</div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-2xl">3</span>
                  <div className="text-xs text-green-600 font-medium">
                    +1 today
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Documents Verified</span>
                  <div className="text-xs text-gray-500">IDs & licenses</div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-2xl">24</span>
                  <div className="text-xs text-amber-600 font-medium">
                    12 pending
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Issues Reported</span>
                  <div className="text-xs text-gray-500">Field issues</div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-2xl">2</span>
                  <div className="text-xs text-green-600 font-medium">
                    All resolved
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest field operations</CardDescription>
              </div>
              <Link href="/agent/activity">
                <Button variant="ghost" size="sm">
                  View All Activity
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: "Driver registered",
                  details: "Abebe Kebede - ID: DRV-789",
                  time: "10:30 AM",
                  agent: "You",
                  status: "completed",
                },
                {
                  action: "Station visit completed",
                  details: "Shell Station - Addis Ababa",
                  time: "09:45 AM",
                  agent: "You",
                  status: "completed",
                },
                {
                  action: "Documents uploaded",
                  details: "3 license copies for review",
                  time: "Yesterday, 4:30 PM",
                  agent: "Agent 02",
                  status: "pending",
                },
                {
                  action: "Issue reported & resolved",
                  details: "Fuel pump malfunction at Mega Fuel",
                  time: "Yesterday, 2:15 PM",
                  agent: "Agent 03",
                  status: "resolved",
                },
                {
                  action: "Station registration submitted",
                  details: "New Horizon Fuel - Bahir Dar",
                  time: "Jan 14, 11:20 AM",
                  agent: "You",
                  status: "under-review",
                },
              ].map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{activity.action}</p>
                      <Badge
                        className={`text-xs ${
                          activity.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : activity.status === "pending"
                            ? "bg-amber-100 text-amber-800"
                            : activity.status === "resolved"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {activity.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{activity.details}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{activity.time}</p>
                    <p className="text-xs text-gray-500">{activity.agent}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom CTA */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h3 className="font-bold text-xl">Need Assistance?</h3>
            <p className="text-blue-100 mt-2">
              Contact support for field operation queries or technical issues
            </p>
          </div>
          <div className="flex gap-3 mt-4 lg:mt-0">
            <Button
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Contact Support
            </Button>
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              Download Field Guide
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
