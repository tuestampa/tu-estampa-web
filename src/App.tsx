import { GoogleOAuthProvider } from "@react-oauth/google";
import { RouterProvider } from "react-router-dom";
import { router } from "./modules/routing/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./modules/auth/context/auth-context";
import { Toaster } from "./modules/shared/components/ui/toaster";
import { AxiosError } from "axios";
import { NuqsAdapter } from "nuqs/adapters/react-router/v6";
import { ZodError } from "zod";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (error instanceof AxiosError && error.response?.status === 401) {
          return false;
        }

        if (error instanceof ZodError) {
          return false;
        }

        if (failureCount < 3) {
          return true;
        }

        return false;
      },
    },
  },
});

const App = () => {
  return (
    <GoogleOAuthProvider clientId="724510993778-3hmtp5igg0skdna0ffu69k92usnmqsjf.apps.googleusercontent.com">
      <NuqsAdapter>
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <Toaster />
          </QueryClientProvider>
        </AuthProvider>
      </NuqsAdapter>
    </GoogleOAuthProvider>
  );
};

export default App;
