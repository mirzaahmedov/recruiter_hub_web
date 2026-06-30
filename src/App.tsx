import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import SignInPage from "./app/sign-in/SignInPage";
import AuthSuccessPage from "./app/auth-success/AuthSuccessPage";
import AppRoot from "./app/AppRoot";
import UsersPage from "./app/users/UsersPage";
import { AppLayout } from "./components/AppLayout";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/sign-in",
    element: <SignInPage />,
  },
  {
    path: "/auth-success",
    element: <AuthSuccessPage />,
  },
  {
    element: <AppRoot />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/users",
            element: <UsersPage />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
