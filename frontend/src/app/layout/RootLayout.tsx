import { Outlet } from "@tanstack/react-router";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-blue-50 text-blue-900">
      <Outlet />
    </div>
  );
}
