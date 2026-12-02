const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const formatDate = (value) => {
  if (!value) return "";

  const [year, month] = value.split("-");

  return `${MONTHS[Number(month) - 1] || ""} ${year}`.trim();
};

const getPeriod = (experience) =>
  `${formatDate(experience.startDate)} – ${
    experience.isCurrent ? "Present" : formatDate(experience.endDate)
  }`;

const statusClass = (status) =>
  status === "Published"
    ? "bg-green-500/10 text-green-400 border border-green-500/40"
    : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/40";

const ExperienceTable = ({ experiences, onEdit, onDelete, emptyMessage }) => {
  if (experiences.length === 0) {
    return <p className="muted-text text-center py-10">{emptyMessage}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b theme-border">
            <th className="py-3 px-4 font-semibold main-text">Title</th>
            <th className="py-3 px-4 font-semibold main-text">Company</th>
            <th className="py-3 px-4 font-semibold main-text">Period</th>
            <th className="py-3 px-4 font-semibold main-text">Type</th>
            <th className="py-3 px-4 font-semibold main-text">Status</th>
            <th className="py-3 px-4 font-semibold main-text text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {experiences.map((experience) => (
            <tr key={experience.id} className="border-b theme-border">
              <td className="py-3 px-4 font-medium main-text">{experience.title}</td>
              <td className="py-3 px-4 muted-text">{experience.company}</td>
              <td className="py-3 px-4 muted-text whitespace-nowrap">
                {getPeriod(experience)}
              </td>
              <td className="py-3 px-4 muted-text">
                {[experience.type, experience.employmentType].filter(Boolean).join(" · ")}
              </td>
              <td className="py-3 px-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusClass(
                    experience.status
                  )}`}
                >
                  {experience.status}
                </span>
              </td>
              <td className="py-3 px-4">
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => onEdit(experience)}
                    className="px-4 py-2 rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(experience.id)}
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

export default ExperienceTable;