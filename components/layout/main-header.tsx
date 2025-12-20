// import { Fuel, Bell } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// export function MainHeader() {
//   return (
//     <header className="bg-white border-b sticky top-0 z-40">
//       <div className="px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
//               <Fuel className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-gray-900">
//                 Smart Fuel Financing
//               </h1>
//               <p className="text-sm text-gray-600">Admin Portal</p>
//             </div>
//           </div>

//           <div className="flex items-center space-x-4">
//             <Button variant="ghost" size="icon" className="relative">
//               <Bell className="h-5 w-5" />
//               <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
//                 3
//               </Badge>
//             </Button>

//             <div className="flex items-center space-x-3">
//               <Avatar className="h-8 w-8">
//                 <AvatarFallback className="bg-blue-100 text-blue-700">
//                   AD
//                 </AvatarFallback>
//               </Avatar>
//               <div className="hidden md:block">
//                 <p className="text-sm font-medium">Administrator</p>
//                 <p className="text-xs text-gray-500">Select Portal</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// import { Fuel, Bell, LogIn, UserPlus, LogOut } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import Link from "next/link";
// import { useAuth } from "@/lib/hooks/use-auth"; // Your auth hook

// export function MainHeader() {
//   const { user, logout, isAuthenticated } = useAuth();

//   return (
//     <header className="bg-white border-b sticky top-0 z-40">
//       <div className="px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
//               <Fuel className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-gray-900">
//                 Smart Fuel Financing
//               </h1>
//               <p className="text-sm text-gray-600">Admin Portal</p>
//             </div>
//           </div>

//           <div className="flex items-center space-x-4">
//             {!isAuthenticated ? (
//               // Show Login/Signup when NOT authenticated
//               <>
//                 <Link href="/login">
//                   <Button variant="ghost" className="flex items-center gap-2">
//                     <LogIn className="h-4 w-4" />
//                     <span className="hidden sm:inline">Login</span>
//                   </Button>
//                 </Link>
//                 <Link href="/register">
//                   <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
//                     <UserPlus className="h-4 w-4" />
//                     <span className="hidden sm:inline">Sign Up</span>
//                   </Button>
//                 </Link>
//               </>
//             ) : (
//               // Show User Info and Logout when authenticated
//               <>
//                 <div className="flex items-center space-x-3">
//                   <Avatar className="h-8 w-8">
//                     <AvatarFallback className="bg-blue-100 text-blue-700">
//                       {user?.username?.charAt(0) ||
//                         user?.email?.charAt(0) ||
//                         "U"}
//                     </AvatarFallback>
//                   </Avatar>
//                   <div className="hidden md:block">
//                     <p className="text-sm font-medium">
//                       {user?.full_name || user?.username}
//                     </p>
//                     <p className="text-xs text-gray-500 capitalize">
//                       {user?.role?.replace("_", " ")}
//                     </p>
//                   </div>
//                 </div>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={logout}
//                   title="Logout"
//                 >
//                   <LogOut className="h-5 w-5" />
//                 </Button>
//               </>
//             )}

//             <Button variant="ghost" size="icon" className="relative">
//               <Bell className="h-5 w-5" />
//               <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
//                 3
//               </Badge>
//             </Button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

import { Fuel, Bell, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

export function MainHeader() {
  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <Fuel className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Smart Fuel Financing
              </h1>
              <p className="text-sm text-gray-600">Admin Portal</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Login Button */}
            <Link href="/login">
              <Button variant="ghost" className="flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Login</span>
              </Button>
            </Link>

            {/* Signup Button */}
            <Link href="/register">
              <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                <UserPlus className="h-4 w-4" />
                <span className="hidden sm:inline">Sign Up</span>
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                3
              </Badge>
            </Button>

            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-100 text-blue-700">
                  AD
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium">Administrator</p>
                <p className="text-xs text-gray-500">Select Portal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
