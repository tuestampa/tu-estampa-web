import { GoogleOAuthProvider } from "@react-oauth/google";
import { RouterProvider } from "react-router-dom";
import { router } from "./modules/routing/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./modules/auth/context/auth-context";
import { Toaster } from "./modules/shared/components/ui/toaster";

const queryClient = new QueryClient();

const App = () => {
  return (
    <GoogleOAuthProvider clientId="724510993778-3hmtp5igg0skdna0ffu69k92usnmqsjf.apps.googleusercontent.com">
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
};

export default App;
