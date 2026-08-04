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
import { motion } from "framer-motion";
import React, { useEffect, useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { apiUrl } from "@/lib/api";

const cardItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: "easeOut" as const,
    },
  },
};

type FileItem = {
  type: "image" | "video";
  url: string;
  title: string;
};

type CategoryItem = {
  _id: string;
  category: string;
  files: FileItem[];
};

const contentPad = {
  paddingLeft: "clamp(.2rem, 6vw, 8rem)",
  paddingRight: "clamp(.2rem, 6vw, 8rem)",
};

const Gallery: React.FC = () => {
  const [galleryData, setGalleryData] = useState<CategoryItem[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl("/api/gallery"));
        const result = await res.json();

        if (!result?.success) {
          throw new Error(result?.error || "Failed to fetch gallery");
        }

        setGalleryData(Array.isArray(result.data) ? result.data : []);
      } catch (err: any) {
        console.error("Error loading gallery:", err);
        setError(err.message || "Failed to load gallery");
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const categoryPreviewMap = useMemo(() => {
    const map: Record<string, string[]> = {};

    galleryData.forEach((category) => {
      map[category._id] =
        category.files
          ?.filter((f) => f.type === "image")
          .slice(0, 5)
          .map((f) => f.url) || [];
    });

    return map;
  }, [galleryData]);

  const pageTitle = selectedCategory?.category || "Gallery";

  const handleBack = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg font-semibold text-gray-700">
        Loading gallery...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20 text-red-600 font-semibold">
        Error loading gallery: {error}
      </div>
    );
  }

  return (
    <div className="2xl:px-40 xl:px-35 lg:px-20 md:px-15 px-3 my-[5rem]">
      <TitleWithContent title={pageTitle}>
        {selectedCategory && (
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
        )}
      </TitleWithContent>

      <div style={contentPad}>
        {!selectedCategory ? (
          galleryData.length === 0 ? (
            <div className="mt-8 text-center text-gray-500">
              No gallery items uploaded yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 mt-2 md:mt-4">
              {galleryData.map((category) => {
                const images = categoryPreviewMap[category._id] || [];
                const count = category.files?.length || 0;
                const fallback = category.files?.[0]?.url;

                return (
                  <motion.div
                    key={category._id}
                    variants={cardItemVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setSelectedCategory(category)}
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
                                  alt={`${category.category}-${i}`}
                                  loading="lazy"
                                  className="w-full h-[180px] object-cover transition duration-300 group-hover:scale-105"
                                />
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                        </Carousel>
                      ) : fallback ? (
                        fallback.match(/\.(mp4|webm|mov)(\?|$)/i) ||
                        category.files?.[0]?.type === "video" ? (
                          <div className="relative h-[180px] w-full bg-slate-800">
                            <video
                              src={fallback}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                              Video
                            </span>
                          </div>
                        ) : (
                          <img
                            src={fallback}
                            alt={category.category}
                            loading="lazy"
                            className="w-full h-[180px] object-cover transition duration-300 group-hover:scale-105"
                          />
                        )
                      ) : (
                        <div className="flex h-[180px] w-full items-center justify-center bg-slate-100 text-sm text-slate-500">
                          No preview
                        </div>
                      )}

                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />

                      <CardContent className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-1">
                        <CardDescription className="text-white text-lg font-semibold capitalize">
                          {category.category}
                        </CardDescription>
                        <span className="text-white/80 text-xs">
                          {count} file{count === 1 ? "" : "s"}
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
            {selectedCategory.files?.length > 0 ? (
              selectedCategory.files.map((file, index) => (
                <motion.div
                  key={`${file.url}-${index}`}
                  variants={cardItemVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ y: -4 }}
                >
                  <Card className="relative overflow-hidden border-0 p-0 rounded-2xl shadow-sm group">
                    {file.type === "image" ? (
                      <img
                        src={file.url}
                        loading="lazy"
                        alt={file.title}
                        className="w-full h-[180px] object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative">
                        <video
                          src={file.url}
                          muted
                          playsInline
                          preload="metadata"
                          controls
                          className="w-full h-[180px] object-cover"
                        />
                        <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          Video
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

                    <CardContent className="absolute bottom-0 left-0 w-full flex justify-center p-3 pointer-events-none">
                      <CardDescription className="text-white text-sm font-medium text-center truncate px-2">
                        {file.title || "Untitled"}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="text-center col-span-full text-gray-500 py-12">
                No files found in this category.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
