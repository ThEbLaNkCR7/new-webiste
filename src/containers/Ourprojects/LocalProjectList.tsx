import { useState, useEffect } from "react";
import ProjectCard from "./ProjectCard";

const LocalProjectList = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/projects.json")   // Fetch JSON from public folder
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load projects JSON");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading local projects...</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          id={project.id}              // Use id here
          imageUrl={project.imageUrl}
          title={project.title}
          category={project.category}
        />
      ))}
    </div>
  );
};

export default LocalProjectList;
