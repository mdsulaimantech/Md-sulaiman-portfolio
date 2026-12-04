import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import settingsService from "../../../services/settingsService";

const SessionSecurityPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isConfirmingAll, setIsConfirmingAll] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    navigate("/admin/login", { replace: true });
  };

  // সব device থেকে logout: এই browser-সহ সব session বাতিল
  const handleLogoutAll = async () => {
    setIsLoggingOut(true);
    setErrorMessage("");

    try {
      await settingsService().logoutAll();
      await logout();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
      setIsLoggingOut(false);
      setIsConfirmingAll(false);
    }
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

      {errorMessage && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
        >
          {errorMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="px-6 py-3 rounded-lg border border-red-500/60 text-red-400 hover:bg-red-600 hover:text-white disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {isLoggingOut && !isConfirmingAll ? "Logging out..." : "Log Out"}
        </button>

        {!isConfirmingAll ? (
          <button
            type="button"
            onClick={() => setIsConfirmingAll(true)}
            disabled={isLoggingOut}
            className="px-6 py-3 rounded-lg border theme-border main-text hover:border-red-500 hover:text-red-400 disabled:opacity-60 transition"
          >
            Log out from all devices
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <p className="main-text text-sm">
              This logs out every device, including this one. Continue?
            </p>

            <button
              type="button"
              onClick={handleLogoutAll}
              disabled={isLoggingOut}
              className="px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white disabled:opacity-60 transition"
            >
              {isLoggingOut ? "Logging out..." : "Yes, log out everywhere"}
            </button>

            <button
              type="button"
              onClick={() => setIsConfirmingAll(false)}
              disabled={isLoggingOut}
              className="px-5 py-3 rounded-lg border theme-border main-text hover:border-purple-500 disabled:opacity-60 transition"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionSecurityPanel;
