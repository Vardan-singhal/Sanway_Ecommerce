export interface ClienteleEntry {
  id: string;
  name: string;
  category: string;
  partnership: string;
  location?: string;
  description: string;
  logo: string;
  kind: "manufacturing" | "distribution" | "development";
}

export const clienteleData: { illustrative: boolean; entries: ClienteleEntry[] } = {
  illustrative: true,
  entries: [
    {
      id: "aurevia",
      name: "Aurevia Home Appliances",
      category: "Home Appliances",
      partnership: "OEM Manufacturing",
      location: "New Delhi, India",
      description: "A sample home appliance brand representing OEM manufacturing and product development opportunities.",
      logo: "/images/sanway/clientele/aurevia.svg",
      kind: "manufacturing",
    },
    {
      id: "nexora",
      name: "Nexora Kitchen Systems",
      category: "Kitchen Appliances",
      partnership: "Private-Label Manufacturing",
      location: "Mumbai, India",
      description: "A sample kitchen appliance brand representing private-label product manufacturing.",
      logo: "/images/sanway/clientele/nexora.svg",
      kind: "manufacturing",
    },
    {
      id: "crestiva",
      name: "Crestiva Retail Network",
      category: "Retail & Distribution",
      partnership: "Distribution Partner",
      location: "Bengaluru, India",
      description: "A sample retail network representing regional appliance distribution opportunities.",
      logo: "/images/sanway/clientele/crestiva.svg",
      kind: "distribution",
    },
    {
      id: "urbanova",
      name: "Urbanova Living",
      category: "Lifestyle Appliances",
      partnership: "Product Development",
      location: "Pune, India",
      description: "A sample lifestyle brand representing modern household appliance development.",
      logo: "/images/sanway/clientele/urbanova.svg",
      kind: "development",
    },
    {
      id: "vertexa",
      name: "Vertexa Consumer Products",
      category: "Consumer Appliances",
      partnership: "OEM Partnership",
      location: "Ahmedabad, India",
      description: "A sample consumer appliance company representing manufacturing and supply partnerships.",
      logo: "/images/sanway/clientele/vertexa.svg",
      kind: "manufacturing",
    },
    {
      id: "meridian",
      name: "Meridian Trade Solutions",
      category: "Wholesale Distribution",
      partnership: "Wholesale Partner",
      location: "Jaipur, India",
      description: "A sample wholesale business representing appliance supply and market distribution.",
      logo: "/images/sanway/clientele/meridian.svg",
      kind: "distribution",
    },
    {
      id: "elevora",
      name: "Elevora Appliances",
      category: "Electrical Appliances",
      partnership: "Private-Label Partnership",
      location: "Hyderabad, India",
      description: "A sample electrical appliance brand representing customised manufacturing opportunities.",
      logo: "/images/sanway/clientele/elevora.svg",
      kind: "manufacturing",
    },
    {
      id: "primenest",
      name: "PrimeNest Retail",
      category: "Home & Kitchen Retail",
      partnership: "Retail Distribution",
      location: "Lucknow, India",
      description: "A sample retail company representing household and kitchen appliance distribution.",
      logo: "/images/sanway/clientele/primenest.svg",
      kind: "distribution",
    },
  ],
};
