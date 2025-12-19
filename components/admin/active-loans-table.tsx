"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, FileText, AlertCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data
const loansData = [
  {
    id: "LN-001",
    driver: "Abebe Kebede",
    driverId: "DRV-8923",
    amount: "ETB 45,000",
    issued: "2024-01-15",
    due: "2024-02-15",
    status: "active",
    risk: "Low",
    repayment: "On track",
    phone: "+251 91 234 5678",
  },
  {
    id: "LN-002",
    driver: "Mulugeta Assefa",
    driverId: "DRV-4512",
    amount: "ETB 32,500",
    issued: "2024-01-14",
    due: "2024-02-14",
    status: "active",
    risk: "Medium",
    repayment: "1 day late",
    phone: "+251 92 345 6789",
  },
  {
    id: "LN-003",
    driver: "Tigist Alemayehu",
    driverId: "DRV-6712",
    amount: "ETB 28,000",
    issued: "2024-01-13",
    due: "2024-02-13",
    status: "active",
    risk: "High",
    repayment: "2 days late",
    phone: "+251 93 456 7890",
  },
  {
    id: "LN-004",
    driver: "Dawit Solomon",
    driverId: "DRV-2345",
    amount: "ETB 51,000",
    issued: "2024-01-12",
    due: "2024-02-12",
    status: "active",
    risk: "Low",
    repayment: "On track",
    phone: "+251 94 567 8901",
  },
  {
    id: "LN-005",
    driver: "Frehiwot Tesfaye",
    driverId: "DRV-7890",
    amount: "ETB 38,500",
    issued: "2024-01-11",
    due: "2024-02-11",
    status: "warning",
    risk: "Medium",
    repayment: "3 days late",
    phone: "+251 95 678 9012",
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Active
        </Badge>
      );
    case "warning":
      return (
        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
          Warning
        </Badge>
      );
    case "default":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Default
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getRiskBadge = (risk: string) => {
  switch (risk) {
    case "Low":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Low
        </Badge>
      );
    case "Medium":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Medium
        </Badge>
      );
    case "High":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High</Badge>
      );
    default:
      return <Badge variant="outline">{risk}</Badge>;
  }
};

const getRepaymentStatus = (repayment: string) => {
  if (repayment.includes("late")) {
    return <span className="text-red-600 font-medium">{repayment}</span>;
  }
  if (repayment.includes("track")) {
    return <span className="text-green-600 font-medium">{repayment}</span>;
  }
  return <span>{repayment}</span>;
};

export function ActiveLoansTable() {
  const { data: loans, isLoading } = useQuery({
    queryKey: ["active-loans"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return loansData;
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 bg-gray-100 rounded animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Loan ID</TableHead>
            <TableHead>Driver</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Issued</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Risk</TableHead>
            <TableHead>Repayment</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loans?.map((loan) => (
            <TableRow key={loan.id} className="hover:bg-gray-50">
              <TableCell className="font-medium">{loan.id}</TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{loan.driver}</div>
                  <div className="text-sm text-gray-500">{loan.driverId}</div>
                </div>
              </TableCell>
              <TableCell className="font-bold">{loan.amount}</TableCell>
              <TableCell>{loan.issued}</TableCell>
              <TableCell>{loan.due}</TableCell>
              <TableCell>{getStatusBadge(loan.status)}</TableCell>
              <TableCell>{getRiskBadge(loan.risk)}</TableCell>
              <TableCell>{getRepaymentStatus(loan.repayment)}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Report
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-amber-600">
                      <AlertCircle className="mr-2 h-4 w-4" />
                      Flag for Review
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between p-4 border-t">
        <div className="text-sm text-gray-500">
          Showing 5 of 142 active loans
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
