"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { ReactNode } from "react";

interface SignOutButtonProps {
  showIcon?: boolean;
  showLabel?: boolean;
  children?: ReactNode;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export function SignOutButton({
  showIcon = true,
  showLabel = true,
  children,
  variant = "ghost",
  size = "default",
  className = "",
  ...props
}: SignOutButtonProps) {
  const router = useRouter();

  const handleSignOut = () => {
    try {
      // Clear auth data
      localStorage.removeItem("token");
      localStorage.removeItem("sff_user_data");

      toast.success("Signed out successfully");
      router.push("/login");
    } catch (error) {
      toast.error("Failed to sign out");
      console.error("Sign out error:", error);
    }
  };

  return (
    <Button
      onClick={handleSignOut}
      variant={variant}
      size={size}
      className={`text-gray-700 hover:text-red-600 hover:bg-red-50 ${className}`}
      {...props}
    >
      {children || (
        <>
          {showIcon && <LogOut className="mr-2 h-4 w-4" />}
          {showLabel && "Sign Out"}
        </>
      )}
    </Button>
  );
}
