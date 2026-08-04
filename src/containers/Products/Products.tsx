import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ButtonElement from "@/components/elements/Button/Button";
import CardWithImage from "@/components/elements/Card/CardThreeDImage";
import TitleWithContent from "@/components/elements/TitleWithContent/TitleWithContent";
import { products as localProducts } from "./ProductsArray";
import { client } from "@/lib/sanity";
import getProductImage from '@/assets/images/products/getProductImages';


const cardItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const dropdownItems = [
  "All Products",
  "Admixtures",
  "Surface Coatings",
  "Waterproofing",
];

const transitionDuration = 0.3;
const dropdownHeight = 140;

interface ProductsProps {
  showDropdown?: boolean;
}

// Define product shape including slug
interface Product {
  linkUrl: string;
  imageUrl: string;
  cardTitle: string;
  cardContent: string;
  category: string;
  slug?: string; // slug might be optional on local products but preferred to have
}

const Products: React.FC<ProductsProps> = ({ showDropdown = true }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [combinedProducts, setCombinedProducts] = useState<Product[]>(localProducts);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

useEffect(() => {
  const fetchSanityProducts = async () => {
    try {
      setLoading(true);

      // Map local products to add imageUrl from getProductImage function
      const localProductsWithImages = localProducts.map((p) => ({
        ...p,
        imageUrl: getProductImage(p.imageFileName),
      }));

      const sanityProducts: Product[] = await client.fetch(`*[_type == "product"]{
        "linkUrl": "/products/" + slug.current,
        "imageUrl": thumbnail.asset->url,
        "cardTitle": title,
        "cardContent": description,
        "category": category->title,
        "slug": slug.current
      }`);

      setCombinedProducts([...localProductsWithImages, ...sanityProducts]);
    } catch (err) {
      console.error("Failed to fetch Sanity products:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchSanityProducts();
}, []);

  // Filter by category (normalize casing for safer matching)
  let filteredProducts =
    selectedCategory === "All Products"
      ? combinedProducts
      : combinedProducts.filter(
          (p) =>
            p.category &&
            p.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  if (!showDropdown) {
    filteredProducts = filteredProducts.slice(0, 6);
  }

  const filteredDropdownItems = dropdownItems.filter(
    (item) => item !== selectedCategory
  );

  if (loading)
    return <p className="p-10 text-center">Loading products...</p>;

  return (
    <div className="2xl:px-40 xl:px-35 lg:px-30 md:px-20 px-3 my-[5rem]">
      {/* Title and Dropdown aligned in shared container */}
      <div className="mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.5 }}
        >
          <TitleWithContent title="Products" />
        </motion.div>

        {/* Dropdown only if showDropdown=true */}
        {showDropdown && (
          <div
            className="relative w-full max-w-[320px] mt-6 mx-auto 2xl:ml-[7rem] xl:ml-[5rem] lg:ml-[4rem]"
            ref={dropdownRef}
          >
            <ButtonElement
              btnText={
                <div className="flex justify-between items-center w-full pr-3">
                  <span>{selectedCategory}</span>
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={{ rotate: dropdownOpen ? 180 : 0 }}
                    transition={{ duration: transitionDuration }}
                    className="text-white ml-2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </div>
              }
              onClick={() => setDropdownOpen((open) => !open)}
              size="small"
              className="w-full text-left rounded-sm"
            />
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  key="dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: transitionDuration,
                    ease: "easeOut" as const,
                    delay: transitionDuration * 1.5,
                  }}
                  className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-sm mt-1 shadow-lg z-20 flex flex-col"
                  style={{ overflow: "visible" }}
                >
                  {filteredDropdownItems.map((item) => (
                    <motion.div
                      key={item}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.15)",
                        transition: {
                          type: "spring" as const,
                          stiffness: 300,
                          damping: 20,
                          duration: 0.4,
                        },
                      }}
                       className="px-0.5" // optional small padding to avoid clipping at edges
                    >
                      <ButtonElement
                        btnText={item}
                        onClick={() => {
                          setSelectedCategory(item);
                          setDropdownOpen(false);
                        }}
                        size="small"
                        className="w-full text-left rounded-sm border-0 bg-custom-secolor text-black hover:bg-custom-secolor hover:text-white mt-[1px] relative z-20"
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Products Grid container */}
      <div className="2xl:px-40 xl:px-35 lg:px-30 md:px-20 px-5 ">
        <motion.div
          animate={{ marginTop: dropdownOpen ? dropdownHeight : 40 }}
          transition={{ duration: transitionDuration, ease: "easeOut" as const }}
          className="transition-all duration-500 max-w-[1200px] mx-auto"
        >
          <motion.div
            className="grid grid-cols-1 gap-x-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 place-items-center"
            style={{ width: "100%", rowGap: "clamp(0.75rem, 5vh, 5rem)" }}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {filteredProducts.map((product, index) => {
              let scale = 1;
              if (hoveredIndex !== null) {
                scale = hoveredIndex === index ? 1.015 : 0.97;
              }
              return (
                <div
                  key={product.slug ?? index} // Use slug if available, fallback to index
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="w-full max-w-[280px] min-h-[300px] md:max-w-[330px] md:min-h-[380px]"
                  style={{
                    transform: `scale(${scale})`,
                    transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    boxShadow:
                      hoveredIndex === index
                        ? "0px 10px 20px rgba(0, 0, 0, 0.15)"
                        : "none",
                    minWidth: "250px",
                    maxWidth: "300px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <CardWithImage
                    linkUrl={product.linkUrl}
                    imageUrl={product.imageUrl}
                    cardTitle={product.cardTitle}
                    cardContent={product.cardContent}
                  />
                </div>
              );
            })}
          </motion.div>

          {!showDropdown && (
            <div className="mt-6 text-center">
              <ButtonElement
                btnText="See More Products"
                size="small"
                overrideTextColor={true}
                className="bg-transparent text-custom-secolor hover:text-white hover:bg-custom-secolor border border-custom-secolor rounded-sm"
                onClick={() => (window.location.href = "/products")}
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
