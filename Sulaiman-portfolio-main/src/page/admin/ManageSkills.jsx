import { useState, useEffect } from "react";

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const savedSkills = localStorage.getItem("skills");

    setSkills(savedSkills ? JSON.parse(savedSkills) : []);
  }, []);

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold main-text">
            Manage Skills
          </h1>

          <p className="muted-text mt-2">
            Manage your portfolio skills.
          </p>
        </div>

        <div className="surface-bg border theme-border rounded-xl p-6">
          {skills.length === 0 ? (
            <p className="muted-text text-center py-10">
              No skills found.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill.id || index}
                  className="border theme-border rounded-lg p-4"
                >
                  <h2 className="main-text font-semibold">
                    {skill.name || skill}
                  </h2>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default ManageSkills;
``