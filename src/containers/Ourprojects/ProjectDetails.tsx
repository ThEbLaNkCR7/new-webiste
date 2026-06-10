import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Table from "@/components/elements/Table/Table";
// import { client } from "@/lib/sanity";

const ProjectDetailsPage = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchProjectDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        /*
        const [sanityProject, localProjects] = await Promise.allSettled([
        client.fetch(
          `*[_type == "project" && slug.current == $slug][0]{
            title,
            category,
            "slug": slug.current,
            "imageUrl": image.asset->url,
            location,
            client,
            scopeOfWork,
            commencement,
            finalizationDate
          }`,
          { slug }
        ),
          fetch("/projects.json").then((res) => res.json()),
        ]);
        */

        const res = await fetch("/api/media");
        if (!res.ok) throw new Error("Failed to fetch API");

        const data = await res.json();

        // 🔍 Find project by projectId
        const matchedProject = data.find(
          (p: any) =>
            p.projectId?.toString() === projectId ||
            p._id?.toString() === projectId
        );

        setProject(matchedProject || null);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch project");
      } finally {
        setLoading(false);
      }
    };

    console.log("Project ID from URL:", projectId);
    fetchProjectDetails();
  }, [projectId]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  if (loading)
    return <p className="text-center">Loading project details...</p>;

  if (error)
    return <p className="text-center text-red-600">{error}</p>;

  if (!project)
    return <p className="text-center">Project not found.</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4 py-10">
      <img
        src={project.url || "/images/fallback.jpg"} // 🔥 match your API field
        alt={project.title}
        className="my-10 object-contain mx-auto"
        style={{
          maxWidth: "800px",
          maxHeight: "600px",
          width: "100%",
          height: "auto",
        }}
      />

      <h1 className="text-2xl font-bold my-4 h1">
        {project.title}
      </h1>

      <div className="overflow-x-auto w-full">
        <Table
          items={{
            headings: [],
            rows: [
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
  );

};

export default ProjectDetailsPage;
