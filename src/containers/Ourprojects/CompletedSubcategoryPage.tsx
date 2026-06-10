import TitleWithContent from "@/components/elements/TitleWithContent/TitleWithContent";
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
import ProjectCard from "./ProjectCard";

const cardItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" as const },
  },
};

const CompletedSubcategoryPage = () => {
  const [projectList, setProjectList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/media");
        if (!res.ok) throw new Error("Failed to fetch API data");

        const data = await res.json();

        const subcategories = [
          "hotel",
          "hydropower",
          "parks",
          "institutional buildings",
          "residential",
        ];

        const mappedData = data.map((item: any, index: number) => ({
          ...item,
          subCategory: subcategories[index % subcategories.length],
        }));

        setProjectList(mappedData);
      } catch (err: any) {
        setError(err.message || "Error fetching projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const normalizeSubCategory = (subCategory: any): string[] => {
    if (!subCategory) return [];
    if (Array.isArray(subCategory)) return subCategory;
    if (typeof subCategory === "string") return [subCategory];
    return [];
  };

  const allSubcategories = useMemo(() => {
    return Array.from(
      new Set(
        projectList.flatMap((p) =>
          normalizeSubCategory(p.subCategory).map((s) =>
            s.toLowerCase().trim()
          )
        )
      )
    );
  }, [projectList]);

  const subcategoryImageMap = useMemo(() => {
    const map: Record<string, string[]> = {};

    projectList.forEach((project) => {
      const subs = normalizeSubCategory(project.subCategory).map((s) =>
        s.toLowerCase().trim()
      );

      subs.forEach((sub) => {
        if (!map[sub]) map[sub] = [];
        if (project.url && map[sub].length < 5) {
          map[sub].push(project.url);
        }
      });
    });

    return map;
  }, [projectList]);

  const filteredProjects = useMemo(() => {
    if (!activeSubcategory) return [];

    return projectList.filter((project) => {
      const normalized = normalizeSubCategory(project.subCategory).map((s) =>
        s.toLowerCase().trim()
      );

      return normalized.includes(activeSubcategory);
    });
  }, [activeSubcategory, projectList]);

  const fallbackImages: Record<string, string> = {
    hotel:
      "https://t3.ftcdn.net/jpg/00/53/12/40/360_F_53124059_B7jroTiZHENki6uIHXMbowJszy7l7R28.jpg",
    hydropower:
      "https://www.shutterstock.com/image-photo/aerial-view-hydropower-dam-construction-260nw-2756557101.jpg",
    parks:
      "https://thumbs.dreamstime.com/b/active-construction-site-public-park-454786516.jpg",
    residential:
      "https://thumbs.dreamstime.com/b/building-site-house-under-construction-59930644.jpg",
  };

  const getFallback = (sub: string) =>
    fallbackImages[sub.toLowerCase().trim()] ||
    "/images/subcategories/default.jpg";

  if (loading)
    return (
      <div className="text-center mt-20 text-lg font-semibold">
        Loading projects...
      </div>
    );

  if (error)
    return (
      <div className="text-center mt-20 text-red-600 font-semibold">
        Error loading projects: {error}
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <TitleWithContent title="Completed Projects" />

      {!activeSubcategory ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {allSubcategories.map((sub) => {
            const images = subcategoryImageMap[sub] || [];

            return (
              <motion.div
                key={sub}
                variants={cardItemVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.03 }}
                onClick={() => setActiveSubcategory(sub)}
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
                              loading="lazy"
                              className="w-full h-[180px] object-cover group-hover:scale-105"
                            />
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  ) : (
                    <img
                      src={getFallback(sub)}
                      className="w-full h-[180px] object-cover group-hover:scale-105"
                    />
                  )}

                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />

                  <CardContent className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <CardDescription className="text-white text-lg font-semibold capitalize">
                      {sub}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <motion.div
                key={project.projectId}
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
                  />
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="text-center col-span-full text-gray-500">
              No projects found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CompletedSubcategoryPage;