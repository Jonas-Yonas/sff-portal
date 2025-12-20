import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";

// Types based on your schema
interface SignupData {
  email: string;
  password: string;
  username: string;
  full_name: string;
  phone_number: string;
  role: "bank_admin" | "super_admin" | "agent" | "driver";
  driver_id?: string;
  bank_id?: string;
  merchant_id?: string;
}

interface LoginData {
  email?: string;
  username: string;
  password: string;
}

interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    username: string;
    full_name: string;
    role: string;
  };
}

// API functions
const authApi = {
  signup: async (data: SignupData) => {
    const response = await apiClient.post("/users", data);
    return response.data;
  },

  login: async (data: LoginData) => {
    const response = await apiClient.post("/users/login", data);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await apiClient.get("/users/me");
    return response.data;
  },
};

// The ONE hook you need
export function useAuth() {
  const router = useRouter();

  // Get current user
  const userQuery = useQuery({
    queryKey: ["currentUser"],
    queryFn: authApi.getCurrentUser,
    enabled: typeof window !== "undefined" && !!localStorage.getItem("token"),
  });

  // Signup mutation - CREATE USER FIRST
  const signupMutation = useMutation({
    mutationFn: authApi.signup,
    onSuccess: (data: AuthResponse) => {
      // Store token after signup
      localStorage.setItem("token", data.access_token);

      // Auto-login after signup
      loginMutation.mutate({
        email: data.user.email,
        username: data.user.username,
        password: "", // Password not needed if we have token
      });
    },
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data: AuthResponse) => {
      document.cookie = `token=${data.access_token}; path=/; max-age=86400`;
      localStorage.setItem("token", data.access_token);

      // Redirect based on role
      if (data.user.role === "BANK_ADMIN" || data.user.role === "BANKER") {
        router.push("/admin");
      } else if (data.user.role === "SUPER_ADMIN") {
        router.push("/super-admin");
      } else if (data.user.role === "AGENT" || data.user.role === "DRIVER") {
        router.push("/agent");
      } else {
        router.push("/");
      }
    },
  });

  // Logout function
  const logout = () => {
    // Clear cookie
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

    localStorage.removeItem("token");
    router.push("/login");
  };

  return {
    // User state
    user: userQuery.data?.user,
    isLoading: userQuery.isLoading,
    isAuthenticated: !!userQuery.data?.user,

    // Signup
    signup: signupMutation.mutateAsync,
    isSigningUp: signupMutation.isPending,

    // Login
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,

    // Logout
    logout,

    // For debugging
    error: userQuery.error || signupMutation.error || loginMutation.error,
  };
}
