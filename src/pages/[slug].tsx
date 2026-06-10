import { useParams } from "react-router-dom";
import { ServiceDetailWrapper } from "@/containers/Services/SanityServiceRouter";

const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) return null;

  return <ServiceDetailWrapper slug={slug} />;
};

export default ServiceDetailPage;
