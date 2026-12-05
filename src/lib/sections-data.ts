export type Section = {
  id: number;
  slug: string;
  name: string;
  description: string;
};

export const sections: Section[] = [
  // My Organizer (Row 1)
  { id: 1, slug: "my-organizer-01", name: "My Organizer", description: "Task Management" },
  { id: 2, slug: "my-organizer-02", name: "My Organizer", description: "Calendar Events" },
  { id: 3, slug: "my-organizer-03", name: "My Organizer", description: "Notes & Ideas" },
  { id: 4, slug: "my-organizer-04", name: "My Organizer", description: "Project Tracking" },
  
  // My Cars (Row 2)
  { id: 5, slug: "my-cars-01", name: "My Cars", description: "Vehicle Registry" },
  { id: 6, slug: "my-cars-02", name: "My Cars", description: "Maintenance Log" },
  { id: 7, slug: "my-cars-03", name: "My Cars", description: "Parts Inventory" },
  { id: 8, slug: "my-cars-04", name: "My Cars", description: "Service History" },
  
  // My Real Estate (Row 3)
  { id: 9, slug: "my-real-estate-01", name: "My Real Estate", description: "Property Portfolio" },
  { id: 10, slug: "my-real-estate-02", name: "My Real Estate", description: "Listings" },
  { id: 11, slug: "my-real-estate-03", name: "My Real Estate", description: "Documents" },
  { id: 12, slug: "my-real-estate-04", name: "My Real Estate", description: "Inspections" },
  
  // My YouTube (Row 4)
  { id: 13, slug: "my-youtube-01", name: "My YouTube", description: "Channel Dashboard" },
  { id: 14, slug: "my-youtube-02", name: "My YouTube", description: "Video Analytics" },
  { id: 15, slug: "my-youtube-03", name: "My YouTube", description: "Content Calendar" },
  { id: 16, slug: "my-youtube-04", name: "My YouTube", description: "Subscribers" },
  
  // Professionals (Row 5)
  { id: 17, slug: "professionals-01", name: "Professionals", description: "Network Directory" },
  { id: 18, slug: "professionals-02", name: "Professionals", description: "Contracts" },
  { id: 19, slug: "professionals-03", name: "Professionals", description: "Invoicing" },
  { id: 20, slug: "professionals-04", name: "Professionals", description: "Collaborations" },
  
  // Seasons (Row 6)
  { id: 21, slug: "seasons-01", name: "Seasons", description: "Spring Collection" },
  { id: 22, slug: "seasons-02", name: "Seasons", description: "Summer Collection" },
  { id: 23, slug: "seasons-03", name: "Seasons", description: "Fall Collection" },
  { id: 24, slug: "seasons-04", name: "Seasons", description: "Winter Collection" },
];

export type SectionModel = {
  id: string;
  sectionId: number;
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  price: number;
  stock: number;
};

// Generate 6 models for each of the 24 sections (144 total models)
export function getModelsForSection(sectionId: number): SectionModel[] {
  const kinds = ["Overland", "Coupe", "EV", "Spec"];
  const models: SectionModel[] = [];
  
  for (let i = 1; i <= 6; i++) {
    const globalId = (sectionId - 1) * 6 + i;
    models.push({
      id: `model-${globalId}`,
      sectionId,
      slug: `section-${String(sectionId).padStart(2, '0')}-model-${i}`,
      name: `Model ${String(globalId).padStart(3, '0')}`,
      kind: kinds[i % kinds.length],
      blurb: `Premium ${kinds[i % kinds.length]} component for Section ${String(sectionId).padStart(2, '0')}`,
      price: Math.floor(Math.random() * 150000) + 50000,
      stock: Math.floor(Math.random() * 20) + 1,
    });
  }
  
  return models;
}

export function getSectionBySlug(slug: string): Section | undefined {
  return sections.find(s => s.slug === slug);
}

export function getAllSectionModels(): SectionModel[] {
  const allModels: SectionModel[] = [];
  for (let i = 1; i <= 24; i++) {
    allModels.push(...getModelsForSection(i));
  }
  return allModels;
}
