import CustomLists from "@/components/elements/CustomLists/CustomLists"
import ListWithDescription from "@/components/elements/CustomLists/ListWithDescription"
import ImageWithContentLeft from "@/components/elements/ImageWithContent/ImageWithContentLeft"
import Paragraph from "@/components/elements/Paragraph/Paragraph"
import TitleBar from "@/components/elements/TitleBar/TitleBar"
import TitleWithContent from "@/components/elements/TitleWithContent/TitleWithContent"

const Geomembranes = () => {
    return (
        <>
         <div className="pb-0 px-4  2xl:px-40 xl:px-40 md:px-[3rem] my-[5rem]">

            <TitleBar title="Geomembranes (Synthetic Waterproofing Liners)" />
            <ImageWithContentLeft
                imageUrl="/src/assets/images/services/geomembranes.jpg"
                title="Description"
                content={
                    <>
                        Geomembranes are synthetic, impermeable membranes designed to control fluid or gas migration in various civil engineering and environmental applications. Made from polymers such as HDPE, LDPE, PVC, or EPDM, geomembranes provide excellent chemical resistance, UV stability, and puncture resistance, making them ideal for large-scale waterproofing projects.
                    </>
                }
            />

            <TitleWithContent title="Why Geomembranes?">
                <CustomLists
                    layout="stacked"
                    items={[
                        [
                            "Geomembranes provide reliable waterproofing and containment solutions, offering superior resistance to water, chemicals, and environmental factors.",
                            "Their versatility makes them ideal for a wide range of applications including landfills, ponds, reservoirs, and mining operations.",
                            "Durable and long-lasting, geomembranes ensure minimal maintenance and provide long-term protection against leaks and contamination.",
                            "With customizable thickness and material options, geomembranes can be tailored to meet the specific needs of each project."
                        ],
                        [
                            "Geomembranes are cost-effective and easy to install, reducing time and labor costs during the construction process.",
                            "They are environmentally friendly, reducing the risk of groundwater contamination and protecting natural resources.",
                            "The ability to create a seamless and uniform surface further enhances the geomembrane's effectiveness in preventing water migration."
                        ]
                    ]}
                />
            </TitleWithContent>

            <TitleWithContent title="Applications of Geomembranes">
                <CustomLists
                    layout="stacked"
                    items={[
                        [
                            "Used in landfills and waste containment systems to prevent contamination of soil and groundwater.",
                            "Applied in ponds, reservoirs, and canals for water storage and to avoid leakage.",
                            "Perfect for underground structures like tunnels and foundations to prevent water infiltration.",
                            "Used in mining sites for hazardous liquid containment."
                        ],
                        [
                            "Employed in roof gardens, landscaping, and green roofs for waterproofing layers.",
                            "Used for lining irrigation ponds, artificial lakes, and other water bodies."
                        ]
                    ]}
                />
            </TitleWithContent>

            <TitleWithContent title="Advantages of Geomembranes">
                <CustomLists
                    items={[
                        [
                            "High impermeability to prevent water or chemical migration.",
                            "Excellent resistance to UV rays, weathering, and temperature variations.",
                            "Chemical resistant, ideal for hazardous fluid containment.",
                            "Flexible and durable, making it suitable for large-scale and complex installations.",
                            "Environmentally friendly, reducing the risk of soil and water contamination."
                        ],
                        [
                            "Long-lasting performance with a lifespan of 20-50 years.",
                            "Customizable thickness and material options for specific project needs.",
                            "Quick and easy installation with welding or bonding for seamless coverage.",
                            "Highly cost-effective in comparison to traditional waterproofing methods."
                        ]
                    ]}
                />
            </TitleWithContent>

            <TitleWithContent title="Application Steps">
            <ListWithDescription
                layout="stacked"
                titleListType="decimal"
                items={[
                    {
                        title: "Surface Preparation",
                        content: [
                            "Clean the area where the geomembrane will be applied to ensure it is free of debris, dust, and sharp objects.",
                            "Level the surface, and repair any major imperfections that could puncture the membrane."
                        ]
                    },
                    {
                        title: "Unrolling the Geomembrane",
                        content: [
                            "Unroll the geomembrane in the direction of application to ensure easy installation.",
                            "Lay out the membrane with minimal wrinkles or folds for a uniform surface."
                        ]
                    },
                    {
                        title: "Seaming and Joining",
                        content: [
                            "Use welding, adhesive bonding, or extrusion methods to join adjacent sheets of the geomembrane.",
                            "Ensure a secure, seamless connection to prevent leaks and ensure full coverage."
                        ]
                    },
                    {
                        title: "Testing for Imperfections",
                        content: [
                            "Test the seams and membrane for integrity using methods like air pressure testing or visual inspection.",
                            "Fix any identified leaks or weak points before proceeding."
                        ]
                    },
                    {
                        title: "Final Inspection and Protection",
                        content: [
                            "Inspect the entire surface for uniformity and adherence to project specifications.",
                            "Cover the geomembrane with soil, sand, or other protective materials if required, especially for exposed applications."
                        ]
                    }
                ]}
            />
            <Paragraph content="By following these steps, you can ensure the geomembrane system provides effective waterproofing and fluid containment for a variety of environmental and construction applications." />
            </TitleWithContent>

            </div>
        </>
    )
}

export default Geomembranes;
