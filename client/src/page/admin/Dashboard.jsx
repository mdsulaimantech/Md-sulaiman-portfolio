import { useCallback, useEffect, useState } from "react";
import projectService from "../../services/projectService";
import messageService from "../../services/messageService";
import useAuth from "../../hooks/useAuth";
import StatCard from "../../components/admin/StatCard";

const Dashboard = () => {
  const { logout } = useAuth();

  const [projectCount, setProjectCount] = useState(null);
  const [messageCounts, setMessageCounts] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // 401 মানে session শেষ: logout করলে ProtectedRoute নিজে login পাতায় পাঠায়
  const handleError = useCallback(
    async (error) => {
      if (error.status === 401) {
        await logout();
        return;
      }

      setErrorMessage(error.message);
    },
    [logout],
  );

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const [projects, messages] = await Promise.all([
        projectService().getAdminProjects(),
        messageService().getMessages({ limit: 1 }),
      ]);

      setProjectCount(projects.length);
      setMessageCounts(messages?.counts ?? null);
    } catch (error) {
      await handleError(error);
    } finally {
      setIsLoading(false);
    }
  }, [handleError]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold main-text mb-8">Dashboard</h1>

        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={loadDashboard}
              className="px-4 py-2 rounded-lg border border-red-500/60 hover:bg-red-600 hover:text-white transition"
            >
              Try again
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Projects"
            value={isLoading && projectCount === null ? "..." : projectCount}
          />
          <StatCard
            title="Total Messages"
            value={
              isLoading && !messageCounts
                ? "..."
                : (messageCounts?.total ?? null)
            }
          />
          <StatCard
            title="Unread Messages"
            value={
              isLoading && !messageCounts
                ? "..."
                : (messageCounts?.unread ?? null)
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
