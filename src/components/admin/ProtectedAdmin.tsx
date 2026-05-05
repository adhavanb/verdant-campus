import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function ProtectedAdmin() {
  const { session, isAdmin, loading } = useAuth();
  if (loading) return <div className="p-10">Loading...</div>;
  if (!session) return <Navigate to="/auth" replace />;
  if (!isAdmin)
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center">
        <div>
          <h1 className="text-2xl font-bold mb-2">Access denied</h1>
          <p className="text-muted-foreground">Your account is signed in but does not have the admin role.</p>
          <p className="text-sm text-muted-foreground mt-2">Ask an existing admin to grant you access via the user_roles table.</p>
        </div>
      </div>
    );
  return <Outlet />;
}
