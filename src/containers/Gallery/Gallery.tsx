import TitleWithContent from '@/components/elements/TitleWithContent/TitleWithContent';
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
import { motion } from 'framer-motion';
import React, { useEffect, useMemo, useState } from 'react';
import Autoplay from "embla-carousel-autoplay";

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

const Gallery: React.FC = () => {
  const [galleryData, setGalleryData] = useState<CategoryItem[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryItem | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("/api/gallery");
        const result = await res.json();

        if (!result?.success) {
          throw new Error(result?.error || "Failed to fetch gallery");
        }

        setGalleryData(result.data);
      } catch (err) {
        console.error("❌ Error loading gallery:", err);
      }
    };

    fetchGallery();
  }, []);

  const categoryPreviewMap = useMemo(() => {
    const map: Record<string, string[]> = {};

    galleryData.forEach((category) => {
      map[category._id] = category.files
        ?.filter((f) => f.type === "image")
        .slice(0, 5)
        .map((f) => f.url) || [];
    });

    return map;
  }, [galleryData]);

  const categoryGrid = useMemo(() => {
    return galleryData.map((category) => {
      const images = categoryPreviewMap[category._id] || [];

      return (
        <motion.div
          key={category._id}
          variants={cardItemVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.03 }}
          onClick={() => setSelectedCategory(category)}
        >
          <Card className="relative overflow-hidden cursor-pointer border-0 p-0 h-56 sm:h-64 md:h-72 group">

            {/* CAROUSEL / IMAGE */}
            {images.length > 0 ? (
              <Carousel
                opts={{ loop: true }}
                plugins={[
                  Autoplay({
                    delay: 3000,
                    stopOnInteraction: false,
                  }),
                ]}
                className="w-full h-full"
              >
                <CarouselContent className="ml-0">
                  {images.map((img, i) => (
                    <CarouselItem key={i} className="pl-0">
                      <img
                        src={img}
                        loading="lazy"
                        alt={`${category.category}-${i}`}
                        className="w-full h-56 sm:h-64 md:h-72 object-cover transition duration-500 group-hover:scale-105"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            ) : (
              <img
                src={category.files?.[0]?.url}
                loading="lazy"
                alt={category.category}
                className="w-full h-56 sm:h-64 md:h-72 object-cover transition duration-500 group-hover:scale-105"
              />
            )}

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-300" />

            {/* TEXT */}
            <CardContent className="absolute inset-0 flex items-end justify-center p-4 sm:p-6">
              <div className="w-full text-center">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {category.category}
                </h2>

                <CardDescription className="text-sm sm:text-base mt-2 text-gray-200 hover:text-white">
                  {category.files.length} Files
                </CardDescription>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      );
    });
  }, [galleryData, categoryPreviewMap]);

  const fileView = selectedCategory?.files?.map((file, index) => (
    <motion.div
      key={index}
      variants={cardItemVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4 }}
    >
      <Card className="relative overflow-hidden border-0 p-0 shadow-md group">

        {file.type === "image" ? (
          <img
            src={file.url}
            loading="lazy"
            alt={file.title}
            className="w-full h-60 sm:h-72 object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <video
            src={file.url}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="w-full h-60 sm:h-72 object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        <CardContent className="absolute bottom-0 left-0 w-full flex justify-center p-3 sm:p-4">
          <CardDescription className="text-white text-base sm:text-lg font-medium text-center">
            {file.title}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  ));

  return (
    <div className="2xl:px-40 xl:px-32 lg:px-24 md:px-12 sm:px-6 px-3 my-12 md:my-16 lg:my-20">
      <TitleWithContent title="Gallery" />

      {/* CATEGORY GRID */}
      {!selectedCategory && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 lg:gap-8 mt-8 md:mt-10 px-0 sm:px-4 md:px-0">
          {categoryGrid}
        </div>
      )}

      {/* FILES VIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-8">
        {fileView}
      </div>
    </div>
  );
};

export default Gallery;