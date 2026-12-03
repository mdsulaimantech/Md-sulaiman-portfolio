import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const SessionSecurityPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border theme-border rounded-lg p-4">
          <dt className="muted-text text-sm">Name</dt>
          <dd className="main-text font-medium mt-1 break-words">
            {user?.name || "Not available"}
          </dd>
        </div>

        <div className="border theme-border rounded-lg p-4">
          <dt className="muted-text text-sm">Email</dt>
          <dd className="main-text font-medium mt-1 break-words">
            {user?.email || "Not available"}
          </dd>
        </div>

        <div className="border theme-border rounded-lg p-4">
          <dt className="muted-text text-sm">Session</dt>
          <dd className="main-text font-medium mt-1">Secure cookie session</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="px-6 py-3 rounded-lg border border-red-500/60 text-red-400 hover:bg-red-600 hover:text-white disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {isLoggingOut ? "Logging out..." : "Log Out"}
      </button>
    </div>
  );
};

export default SessionSecurityPanel;