import React from "react";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./routes/index";

// Ensuring safe mock integration
const mockUser = {
  id: 1,
  name: "Demo User",
  email: "demo@example.com",
  email_verified_at: "2023-01-01",
  profile_photo_url: "https://ui-avatars.com/api/?name=Demo+User",
  profile_photo_path: undefined,
  created_at: "2023-01-01",
  updated_at: "2023-01-01",
};

export default function App() {
  return <RouterProvider router={router} />;
}
