import projectService from "../../services/projectService";
import StatCard from "../../components/admin/StatCard";

const Dashboard = () => {
  const projectData = projectService();
  const totalProjects = projectData.getProjects().length;

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold main-text mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Total Projects" value={totalProjects} />
          <StatCard title="Messages" value={null} />
        </div>

        <p className="muted-text mt-6 text-sm">
          Messages will load once the backend is connected.
        </p>

      </div>
    </section>
  );
};

export default Dashboard;