import TitleWithContent from "@/components/elements/TitleWithContent/TitleWithContent";
import ButtonElement from "@/components/elements/Button/Button";
import {
  Card,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { apiUrl } from "@/lib/api";

const cardItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" as const },
  },
};

const SUBCATEGORY_ORDER = [
  "hotel",
  "hydropower",
  "parks",
  "institutional buildings",
  "residential",
];

const fallbackImages: Record<string, string> = {
  hotel:
    "https://t3.ftcdn.net/jpg/00/53/12/40/360_F_53124059_B7jroTiZHENki6uIHXMbowJszy7l7R28.jpg",
  hydropower:
    "https://www.shutterstock.com/image-photo/aerial-view-hydropower-dam-construction-260nw-2756557101.jpg",
  parks:
    "https://thumbs.dreamstime.com/b/active-construction-site-public-park-454786516.jpg",
  residential:
    "https://thumbs.dreamstime.com/b/building-site-house-under-construction-59930644.jpg",
  "institutional buildings":
    "https://thumbs.dreamstime.com/b/building-site-house-under-construction-59930644.jpg",
};

const normalizeSubCategory = (subCategory: unknown): string[] => {
  if (!subCategory) return [];
  if (Array.isArray(subCategory)) {
    return subCategory
      .map((s) => String(s).toLowerCase().trim())
      .filter(Boolean);
  }
  if (typeof subCategory === "string") {
    const value = subCategory.toLowerCase().trim();
    return value ? [value] : [];
  }
  return [];
};

const getFallback = (sub: string) =>
  fallbackImages[sub.toLowerCase().trim()] ||
  "/images/subcategories/default.jpg";

const CompletedSubcategoryPage = () => {
  const navigate = useNavigate();
  const [projectList, setProjectList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl("/api/media"));
        if (!res.ok) throw new Error("Failed to fetch projects");

        const data = await res.json();
        const completed = (Array.isArray(data) ? data : []).filter(
          (item: any) => item.category === "Completed Projects",
        );

        setProjectList(completed);
      } catch (err: any) {
        setError(err.message || "Error fetching projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const allSubcategories = useMemo(() => {
    const fromData = new Set(
      projectList.flatMap((p) => normalizeSubCategory(p.subCategory)),
    );

    const ordered = SUBCATEGORY_ORDER.filter((sub) => fromData.has(sub));
    const extras = Array.from(fromData).filter(
      (sub) => !SUBCATEGORY_ORDER.includes(sub),
    );

    return [...ordered, ...extras];
  }, [projectList]);

  const subcategoryImageMap = useMemo(() => {
    const map: Record<string, string[]> = {};

    projectList.forEach((project) => {
      const subs = normalizeSubCategory(project.subCategory);

      subs.forEach((sub) => {
        if (!map[sub]) map[sub] = [];
        if (project.url && project.type !== "video" && map[sub].length < 5) {
          map[sub].push(project.url);
        }
      });
    });

    return map;
  }, [projectList]);

  const subcategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    projectList.forEach((project) => {
      normalizeSubCategory(project.subCategory).forEach((sub) => {
        counts[sub] = (counts[sub] || 0) + 1;
      });
    });

    return counts;
  }, [projectList]);

  const filteredProjects = useMemo(() => {
    if (!activeSubcategory) return [];

    return projectList.filter((project) =>
      normalizeSubCategory(project.subCategory).includes(activeSubcategory),
    );
  }, [activeSubcategory, projectList]);

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg font-semibold text-gray-700">
        Loading projects...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20 text-red-600 font-semibold">
        Error loading projects: {error}
      </div>
    );
  }

  const contentPad = {
    paddingLeft: "clamp(.2rem, 6vw, 8rem)",
    paddingRight: "clamp(.2rem, 6vw, 8rem)",
  };

  const pageTitle = activeSubcategory
    ? activeSubcategory.replace(/\b\w/g, (c) => c.toUpperCase())
    : "Completed Projects";

  const handleBack = () => {
    if (activeSubcategory) {
      setActiveSubcategory(null);
      return;
    }
    navigate("/projects");
  };

  return (
    <div className="2xl:px-40 xl:px-35 lg:px-20 md:px-15 px-3 my-[5rem]">
      <TitleWithContent title={pageTitle}>
        <div className="mb-4 mt-2">
          <ButtonElement
            btnText={
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">←</span>
                Back
              </span>
            }
            size="small"
            onClick={handleBack}
            className="rounded-sm !mt-0"
          />
        </div>
      </TitleWithContent>

      <div style={contentPad}>
        {!activeSubcategory ? (
          allSubcategories.length === 0 ? (
            <div className="mt-8 text-center text-gray-500">
              No completed projects uploaded yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 mt-2 md:mt-4">
              {allSubcategories.map((sub) => {
                const images = subcategoryImageMap[sub] || [];
                const count = subcategoryCounts[sub] || 0;

                return (
                  <motion.div
                    key={sub}
                    variants={cardItemVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setActiveSubcategory(sub)}
                    className="cursor-pointer"
                  >
                    <Card className="relative overflow-hidden border-0 p-0 min-h-[180px] rounded-2xl group shadow-sm hover:shadow-lg">
                      {images.length > 0 ? (
                        <Carousel
                          opts={{ loop: true }}
                          plugins={[
                            Autoplay({
                              delay: 3000,
                              stopOnInteraction: false,
                            }),
                          ]}
                        >
                          <CarouselContent className="ml-0">
                            {images.map((img, i) => (
                              <CarouselItem key={i} className="pl-0">
                                <img
                                  src={img}
                                  alt={sub}
                                  loading="lazy"
                                  className="w-full h-[180px] object-cover transition duration-300 group-hover:scale-105"
                                />
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                        </Carousel>
                      ) : (
                        <img
                          src={getFallback(sub)}
                          alt={sub}
                          className="w-full h-[180px] object-cover transition duration-300 group-hover:scale-105"
                        />
                      )}

                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />

                      <CardContent className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-1">
                        <CardDescription className="text-white text-lg font-semibold capitalize">
                          {sub}
                        </CardDescription>
                        <span className="text-white/80 text-xs">
                          {count} project{count === 1 ? "" : "s"}
                        </span>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 mt-2 md:mt-4">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <motion.div
                  key={project.projectId || project._id}
                  variants={cardItemVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ y: -4 }}
                >
                  <Card className="border-0 overflow-hidden rounded-2xl shadow-sm">
                    <ProjectCard
                      projectId={project.projectId}
                      imageUrl={project.url}
                      title={project.title}
                      type={project.type}
                    />
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="text-center col-span-full text-gray-500 py-12">
                No projects found in this subcategory.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompletedSubcategoryPage;
