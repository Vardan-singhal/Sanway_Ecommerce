export type MilestoneType = "foundation" | "manufacturing" | "expansion" | "innovation" | "achievement" | "leadership" | "present";

export type AboutPhoto = { src: string; alt: string };

export type CompanyMilestone = {
  id: string;
  year?: number;
  period?: string;
  title: string;
  description: string;
  type: MilestoneType;
  image: AboutPhoto;
  supportingImage?: AboutPhoto;
  person?: { name: string; designation: string; joiningYear: number; contribution: string };
  highlight?: "leadership";
  demo?: boolean;
};

const assets = "/images/sanway";
const manufacturing = `${assets}/manufacturing`;
const preview = `${assets}/about-preview`;

export const aboutPhotos = {
  moulding: { src: `${manufacturing}/moulding.webp`, alt: "SANWAY injection moulding machinery" },
  toolroom: { src: `${manufacturing}/toolroom.webp`, alt: "SANWAY tool room and machining equipment" },
  motor: { src: `${manufacturing}/motor.webp`, alt: "Motor manufacturing equipment at SANWAY" },
  mixer: { src: `${assets}/products/why-sanway-mixer.webp`, alt: "SANWAY mixer grinder with stainless steel jars" },
  portfolio: { src: `${assets}/products/turbo-jet-promix.jpg`, alt: "SANWAY Turbo Jet Promix and its attachments" },
  factory: { src: `${preview}/factory.webp`, alt: "Illustrative appliance manufacturing facility" },
  archive: { src: `${preview}/historic.webp`, alt: "Illustrative early manufacturing workshop" },
  assembly: { src: `${preview}/assembly.webp`, alt: "Illustrative stainless steel mixer jar assembly line" },
} satisfies Record<string, AboutPhoto>;

const demoPhoto = (file: string, role: string): AboutPhoto => ({
  src: `${preview}/${file}.webp`,
  alt: `Illustrative portrait for the ${role} milestone`,
});

const previewMilestones = ([
  { id: "beginning", year: 1985, title: "The Beginning of SANWAY", type: "foundation", image: demoPhoto("founder", "founding"), supportingImage: aboutPhotos.archive, highlight: "leadership", description: "A vision for dependable home appliances takes shape.", person: { name: "Arun Mehta", designation: "Demo founder", joiningYear: 1985, contribution: "Sets the direction for local appliance manufacturing and craftsmanship." } },
  { id: "facility", year: 1990, title: "Establishment of Manufacturing Facility", type: "manufacturing", image: aboutPhotos.archive, description: "The first workshop brings appliance fabrication and assembly under one roof." },
  { id: "infrastructure", year: 1995, title: "Manufacturing Infrastructure Expansion", type: "expansion", image: aboutPhotos.moulding, description: "Additional machinery and tooling make more production work possible in-house." },
  { id: "leadership", year: 2000, title: "A New Chapter of Leadership", type: "leadership", image: demoPhoto("director", "leadership"), highlight: "leadership", description: "The business enters a new phase of operational development.", person: { name: "Kavita Shah", designation: "Demo operations director", joiningYear: 2000, contribution: "Builds the systems needed to support a growing production team." } },
  { id: "innovation", year: 2005, title: "Product and Technology Innovation", type: "innovation", image: aboutPhotos.motor, description: "Motor development and refined appliance designs become a focus of product engineering." },
  { id: "capacity", year: 2010, title: "Production Capacity Expansion", type: "expansion", image: aboutPhotos.assembly, description: "Assembly capacity expands to support a broader mix of kitchen appliances." },
  { id: "portfolio", year: 2015, title: "Business and Product Portfolio Expansion", type: "achievement", image: aboutPhotos.portfolio, description: "The portfolio grows to serve a wider range of households and manufacturing partners." },
  { id: "next-generation", year: 2018, title: "Next-Generation Leadership Joins", type: "leadership", image: demoPhoto("next-generation", "next-generation leadership"), highlight: "leadership", description: "A new generation joins the business.", person: { name: "Rohan Sethi", designation: "Demo product lead", joiningYear: 2018, contribution: "Brings a focus on product development and digital collaboration with partners." } },
  { id: "advanced", year: 2022, title: "Advanced Manufacturing Capabilities", type: "manufacturing", image: aboutPhotos.toolroom, description: "Modern tooling and process improvements support more specialised manufacturing work." },
  { id: "today", year: 2026, title: "SANWAY Today & Beyond", type: "present", image: aboutPhotos.factory, description: "An integrated manufacturing operation brings product engineering, tooling and production together." },
] satisfies CompanyMilestone[]).map((item): CompanyMilestone => ({ ...item, demo: true }));

// Add approved historical records here. Undated entries describe documented capabilities.
const publishedMilestones: CompanyMilestone[] = [
  { id: "heritage", period: "Heritage", title: "Four Decades of Appliance Engineering", type: "foundation", image: aboutPhotos.portfolio, description: "SANWAY has built its reputation on reliable kitchen appliances and long-standing OEM partnerships." },
  { id: "tooling", period: "Tooling", title: "In-House Tool Room & Moulding", type: "manufacturing", image: aboutPhotos.toolroom, description: "In-house prototyping, die development and precision injection moulding support product development." },
  { id: "motors", period: "Innovation", title: "Motor Engineering", type: "innovation", image: aboutPhotos.motor, description: "Motor winding, balancing and endurance testing form part of SANWAY’s in-house capabilities." },
  { id: "present", period: "Today", title: "SANWAY Today & Beyond", type: "present", image: aboutPhotos.moulding, description: "SANWAY serves appliance brands and distributors through its manufacturing operations in Sonipat." },
];

const previewEnabled = process.env.SANWAY_ABOUT_DEMO === "1" ||
  (process.env.SANWAY_ABOUT_DEMO !== "0" && process.env.NODE_ENV === "development");

export const companyTimeline = {
  preview: previewEnabled,
  milestones: previewEnabled ? previewMilestones : publishedMilestones.filter(item => !item.demo),
};

