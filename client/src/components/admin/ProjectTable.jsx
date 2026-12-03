const ProjectTable = ({ projects, onEdit, onDelete }) => {
  if (projects.length === 0) {
    return <p className="muted-text text-center py-10">No projects found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b theme-border">
            <th className="py-3 px-4 font-semibold main-text">Title</th>
            <th className="py-3 px-4 font-semibold main-text">Category</th>
            <th className="py-3 px-4 font-semibold main-text">Technologies</th>
            <th className="py-3 px-4 font-semibold main-text text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="border-b theme-border">
              <td className="py-3 px-4 font-medium main-text">{project.title}</td>
              <td className="py-3 px-4 muted-text">{project.category}</td>
              <td className="py-3 px-4 muted-text">
                {project.technologies.join(", ")}
              </td>
              <td className="py-3 px-4">
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => onEdit(project)}
                    className="px-4 py-2 rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(project.id)}
                    className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectTable;