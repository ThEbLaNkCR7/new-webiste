import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CardContainer,
  CardBody,
  CardItem,
} from "../../components/ui/cardthreedimension";

interface ProjectCardProps {
  id?: string;
  slug?: string;
  imageUrl: string;
  title: string;
  category?: string;
  projectId?: string;
  type?: "image" | "video" | string;
}

const cardItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1.02,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const hoverVariants = {
  scale: 1.05,
  boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.15)",
  transition: {
    type: "spring" as const,
    stiffness: 300,
    damping: 20,
    duration: 0.4,
  },
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  projectId,
  imageUrl,
  title,
  type = "image",
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (projectId) {
      navigate(`/projects/${projectId}`);
    }
  };

  return (
    <CardContainer className="w-full my-1.5" containerClassName="w-full">
      <motion.div
        variants={cardItemVariants}
        initial="hidden"
        animate="visible"
        whileHover={hoverVariants}
        className="w-full h-full flex flex-col"
      >
        <CardBody
          className="bg-white rounded-lg shadow-md overflow-hidden w-full h-auto flex flex-col cursor-pointer"
          onClick={handleClick}
        >
          <CardItem translateZ={5} className="flex-shrink-0">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-lg bg-gray-100">
              {type === "video" ? (
                <>
                  <video
                    src={imageUrl}
                    muted
                    playsInline
                    preload="metadata"
                    className="block w-full h-full object-cover"
                  />
                  <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    Video
                  </span>
                </>
              ) : (
                <img
                  src={imageUrl}
                  alt={title}
                  loading="lazy"
                  className="block w-full h-full object-cover"
                  draggable={false}
                />
              )}
            </div>
          </CardItem>
          <CardItem
            translateZ={5}
            className="p-4 text-center font-bold content-text-size text-gray-800 flex-1 flex items-center justify-center"
          >
            {title}
          </CardItem>
        </CardBody>
      </motion.div>
    </CardContainer>
  );
};

export default ProjectCard;
