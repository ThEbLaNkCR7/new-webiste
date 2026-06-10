import React, { Suspense, lazy } from "react";
import SanityServiceDetailPage from "./SanityServiceDetailPage"; // your fallback service page

const CementitiousWaterproofing = lazy(() => import("./CementitiousWaterproofing"));
const LiquidWaterproofingMembrane = lazy(() => import("./LiquidWaterproofingMembrane"));
const BituminousWaterproofingMembrane = lazy(() => import("./BituminousWaterproofingMembrane"));
const PolyurethaneWaterproofing = lazy(() => import("./PolyurethaneWaterproofing"));
const RoofWaterproofingSystems = lazy(() => import("./RoofWaterproofing"));
const InjectionWaterproofing = lazy(() => import("./InjectionWaterproofing"));
const Crystalline = lazy(() => import("./CrystallineWaterproofing"));
const SheetMembranes = lazy(() => import("./SheetMembranes"));
const ExpansionJoints = lazy(() => import("./ExpansionJoints"));

const serviceComponentMap: Record<string, React.ComponentType> = {
  "cementitious-waterproofing": CementitiousWaterproofing,
  "liquid-waterproofing-membrane": LiquidWaterproofingMembrane,
  "bituminous-waterproofing-membrane": BituminousWaterproofingMembrane,
  "polyurethane-waterproofing": PolyurethaneWaterproofing,
  "roof-waterproofing": RoofWaterproofingSystems,
  "injection-waterproofing": InjectionWaterproofing,
  "crystalline-waterproofing": Crystalline,
  "sheet-membranes": SheetMembranes,
  "expansion-joints": ExpansionJoints,
};

export const getServiceComponent = (slug: string) => {
  return serviceComponentMap[slug] || SanityServiceDetailPage;
};

export const ServiceDetailWrapper = ({ slug }: { slug: string }) => {
  const ServiceComponent = getServiceComponent(slug);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ServiceComponent />
    </Suspense>
  );
};

export default serviceComponentMap;
