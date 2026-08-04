import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Table from "@/components/elements/Table/Table";
import ButtonElement from "@/components/elements/Button/Button";
import TitleWithContent from "@/components/elements/TitleWithContent/TitleWithContent";
import { apiUrl } from "@/lib/api";

const ProjectDetailsPage = () => {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl("/api/media"));
        if (!res.ok) throw new Error("Failed to fetch API");

        const data = await res.json();
        const list = Array.isArray(data) ? data : [];

        const matchedProject = list.find(
          (p: any) =>
            p.projectId?.toString() === projectId ||
            p._id?.toString() === projectId,
        );

        setProject(matchedProject || null);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch project");
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [projectId]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else if (project?.category === "Completed Projects") {
      navigate("/projects/completed-subcategories");
    } else {
      navigate("/projects");
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-20 font-semibold text-gray-700">
        Loading project details...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-20 text-red-600 font-semibold">{error}</p>
    );
  }

  if (!project) {
    return (
      <div className="2xl:px-40 xl:px-35 lg:px-20 md:px-15 px-3 my-[5rem] text-center space-y-4">
        <p className="font-semibold text-gray-700">Project not found.</p>
        <ButtonElement
          btnText="Back to Projects"
          size="small"
          onClick={() => navigate("/projects")}
          className="rounded-sm"
        />
      </div>
    );
  }

  const subcategoryLabel = Array.isArray(project.subCategory)
    ? project.subCategory.filter(Boolean).join(", ")
    : project.subCategory || "N/A";

  return (
    <div className="2xl:px-40 xl:px-35 lg:px-20 md:px-15 px-3 my-[5rem]">
      <TitleWithContent title={project.title}>
        <div className="mb-6 mt-2">
          <ButtonElement
            btnText={
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">←</span>
                Back
              </span>
            }
            size="small"
            onClick={goBack}
            className="rounded-sm !mt-0"
          />
        </div>
      </TitleWithContent>

      <div
        style={{
          paddingLeft: "clamp(.2rem, 6vw, 8rem)",
          paddingRight: "clamp(.2rem, 6vw, 8rem)",
        }}
      >
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {project.type === "video" ? (
            <video
              src={project.url}
              controls
              className="mx-auto my-6 max-h-[600px] w-full max-w-[800px] object-contain"
            />
          ) : (
            <img
              src={project.url || "/images/fallback.jpg"}
              alt={project.title}
              className="mx-auto my-6 max-h-[600px] w-full max-w-[800px] object-contain"
            />
          )}
        </div>

        <div className="overflow-x-auto w-full mt-6">
          <Table
            items={{
              headings: [],
              rows: [
                ["Category", project.category || "N/A"],
                ["Sub Category", subcategoryLabel],
                ["Location", project.location || "N/A"],
                ["Client", project.client || "N/A"],
                ["Commencement Date", formatDate(project.commencementDate)],
                ["Finalization Date", formatDate(project.finalizationDate)],
                ["Scope of Work", project.description || "N/A"],
              ],
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
