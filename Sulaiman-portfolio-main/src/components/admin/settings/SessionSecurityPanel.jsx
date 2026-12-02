import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const SessionSecurityPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isPreview = user?.role === "preview";
  const userName = user?.name || user?.email || "Not available";
  const sessionType = isPreview
    ? "Development preview (not a real login)"
    : "Details not available until the backend is connected";

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="border theme-border rounded-lg p-4">
          <dt className="muted-text text-sm">Signed in as</dt>
          <dd className="main-text font-medium mt-1 wrap-break-word">{userName}</dd>
        </div>

        <div className="border theme-border rounded-lg p-4">
          <dt className="muted-text text-sm">Session type</dt>
          <dd className="main-text font-medium mt-1">{sessionType}</dd>
        </div>
      </dl>

      {isPreview && (
        <p className="muted-text text-sm">
          Preview mode is for development only. Logging out here ends it until the page is reloaded.
        </p>
      )}

      <button
        type="button"
        onClick={handleLogout}
        className="px-6 py-3 rounded-lg border border-red-500/60 text-red-400 hover:bg-red-600 hover:text-white transition"
      >
        Log Out
      </button>
    </div>
  );
};

export default SessionSecurityPanel;