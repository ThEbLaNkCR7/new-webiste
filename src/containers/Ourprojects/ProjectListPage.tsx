import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import TitleWithContent from "@/components/elements/TitleWithContent/TitleWithContent";
import { motion } from "framer-motion";
import ButtonElement from "@/components/elements/Button/Button";
import { apiUrl } from "@/lib/api";

const MAIN_CATEGORIES = ["Ongoing Projects", "Completed Projects"];

const ProjectListPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const initialCategory =
    location.pathname === "/projects/completed-subcategories"
      ? "Completed Projects"
      : "Ongoing Projects";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl("/api/media"));
        if (!res.ok) throw new Error("Failed to fetch projects");

        const data = await res.json();
        setProjects(Array.isArray(data) ? data : []);
      } catch (err: any) {
        console.error("Error loading projects", err);
        setError(err.message || "Failed to load projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    if (category === "Completed Projects") {
      navigate("/projects/completed-subcategories");
    } else {
      navigate("/projects");
    }
  };

  const filteredProjects = projects
    .filter((p) => p.category === selectedCategory)
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.updatedAt || 0).getTime() -
        new Date(a.createdAt || a.updatedAt || 0).getTime(),
    );

  if (loading) {
    return (
      <p className="text-center mt-20 font-semibold text-gray-700">
        Loading projects...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-20 font-semibold text-red-600">
        {error}
      </p>
    );
  }

  return (
    <div className="2xl:px-40 xl:px-35 lg:px-20 md:px-15 px-3 my-[5rem]">
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.5 }}
      >
        <TitleWithContent title="Project Categories" />
      </motion.div>

      <div className="flex flex-col md:flex-row gap-10 px-5 md:px-0">
        <div className="relative w-full max-w-[320px] mx-auto 2xl:ml-[7rem] xl:ml-[5rem] lg:ml-[4rem] flex flex-col">
          {MAIN_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <ButtonElement
                key={category}
                btnText={category}
                onClick={() => handleCategoryClick(category)}
                className={`w-full rounded-sm !py-3 flex text-left mt-[1px] ${
                  isActive
                    ? "bg-custom-secolor font-semibold border-l-4 border-white bg-opacity-70"
                    : "bg-custom-secolor hover:bg-custom-secolor"
                }`}
              />
            );
          })}
        </div>

        <div className="flex-1">
          {selectedCategory === "Ongoing Projects" && (
            filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.projectId || project._id}
                    projectId={project.projectId}
                    imageUrl={project.url}
                    title={project.title}
                    category={project.category}
                    type={project.type}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center text-gray-500">
                No ongoing projects uploaded yet.
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectListPage;
